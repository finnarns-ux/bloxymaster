// Bloxy Master - Online-Server (Dice + Coinflip, Spielgeld). Start: npm install && npm start
const http=require('http'),fs=require('fs'),path=require('path'),crypto=require('crypto');
const {WebSocketServer}=require('ws');
const PORT=process.env.PORT||3000,DATA=process.env.DATA_FILE||path.join(__dirname,'data.db');
const START_GEMS=10_000_000_000,MIN_BET=5_000_000,RAKE=0.05;           // 5% vom Pot
const COLORS=['Rot','Blau','Grün','Gelb','Orange','Violett'],SIDES=['Rot','Blau'];
// --- Speicher: SQLite (eingebaut in Node 22+, keine extra Installation) ---
const {DatabaseSync}=require('node:sqlite');
const DB=new DatabaseSync(DATA);
DB.exec('CREATE TABLE IF NOT EXISTS accounts(name TEXT PRIMARY KEY,token_hash TEXT NOT NULL,bal INTEGER NOT NULL);CREATE TABLE IF NOT EXISTS kv(k TEXT PRIMARY KEY,v INTEGER NOT NULL)');
const db={accounts:{},house:0};
for(const r of DB.prepare('SELECT name,token_hash,bal FROM accounts').all())db.accounts[r.name]={tokenHash:r.token_hash,bal:r.bal};
{const h=DB.prepare("SELECT v FROM kv WHERE k='house'").get();if(h)db.house=h.v}
let dirty=false;const save=()=>{dirty=true};
function flush(){if(!dirty)return;dirty=false;DB.exec('BEGIN');try{const up=DB.prepare('INSERT INTO accounts(name,token_hash,bal) VALUES(?,?,?) ON CONFLICT(name) DO UPDATE SET bal=excluded.bal');for(const [n,a] of Object.entries(db.accounts))up.run(n,a.tokenHash,a.bal);DB.prepare("INSERT INTO kv(k,v) VALUES('house',?) ON CONFLICT(k) DO UPDATE SET v=excluded.v").run(db.house);DB.exec('COMMIT')}catch(e){try{DB.exec('ROLLBACK')}catch{}dirty=true;console.error('save failed',e)}}
setInterval(flush,1000).unref();
for(const sg of ['SIGTERM','SIGINT'])process.on(sg,()=>{flush();process.exit(0)});
const sha=t=>crypto.createHash('sha256').update(t).digest('hex');
let rooms=[],nextId=1;const clients=new Set();
const send=(ws,o)=>ws.readyState===1&&ws.send(JSON.stringify(o));
const bcast=o=>clients.forEach(c=>c.user&&send(c,o));
const pubRooms=()=>rooms.map(r=>({id:r.id,game:r.game,bet:r.bet,owner:r.owner,side:r.side,colors:r.colors}));
const online=name=>[...clients].filter(c=>c.user===name);
const pushBal=name=>online(name).forEach(c=>send(c,{t:'bal',bal:db.accounts[name].bal}));
const pushRooms=()=>bcast({t:'rooms',rooms:pubRooms()});
const rnd=n=>crypto.randomInt(n);
const validBet=(a,b)=>Number.isSafeInteger(b)&&b>=MIN_BET&&b<=a.bal;

function resolve(r,joiner,jsel){
  const A=db.accounts[r.owner],B=db.accounts[joiner],pot=r.bet*2,fee=Math.round(pot*RAKE);
  let ownerWins,detail;
  if(r.game==='coin'){const res=SIDES[rnd(2)];ownerWins=res===r.side;detail={result:res}}
  else{let rounds=[],a=0,b=0;do{const draws=Array.from({length:4},()=>COLORS[rnd(6)]);a=draws.filter(d=>r.colors.includes(d)).length;b=draws.filter(d=>jsel.includes(d)).length;rounds.push(draws)}while(a===b);ownerWins=a>b;detail={rounds,ownerColors:r.colors,joinerColors:jsel}}
  const winner=ownerWins?r.owner:joiner,loser=ownerWins?joiner:r.owner;
  db.accounts[winner].bal+=pot-fee;db.house+=fee;save();
  [[r.owner,joiner,ownerWins],[joiner,r.owner,!ownerWins]].forEach(([me,opp,win])=>online(me).forEach(c=>send(c,{t:'result',game:r.game,opp,youOwner:me===r.owner,win,bet:r.bet,fee:win?fee:0,net:win?pot-fee-r.bet:-r.bet,detail,bal:db.accounts[me].bal})));
}
function handle(ws,m){
  if(m.t==='login'){
    const name=String(m.name||'').trim();if(!/^[A-Za-z0-9_]{3,16}$/.test(name))return send(ws,{t:'error',msg:'Name: 3-16 letters/numbers/_'});
    let a=db.accounts[name];
    if(!a){const token=crypto.randomBytes(24).toString('hex');a=db.accounts[name]={tokenHash:sha(token),bal:START_GEMS};save();ws.user=name;send(ws,{t:'hello',name,token,bal:a.bal})}
    else if(m.token&&sha(String(m.token))===a.tokenHash){ws.user=name;send(ws,{t:'hello',name,bal:a.bal})}
    else return send(ws,{t:'error',msg:'Name already taken (wrong token).'});
    return send(ws,{t:'rooms',rooms:pubRooms()});
  }
  if(!ws.user)return send(ws,{t:'error',msg:'Login first.'});
  const me=db.accounts[ws.user];
  if(m.t==='chat'){const text=String(m.text||'').trim().slice(0,120);if(!text)return;const now=Date.now();if(now-(ws.lastChat||0)<1000)return send(ws,{t:'error',msg:'Slow down.'});ws.lastChat=now;return bcast({t:'chat',name:ws.user,text,ts:now})}
  if(m.t==='create'){
    const bet=Number(m.bet);if(!['coin','dice'].includes(m.game))return;
    if(rooms.filter(r=>r.owner===ws.user).length>=3)return send(ws,{t:'error',msg:'Max 3 open rooms.'});
    if(!validBet(me,bet))return send(ws,{t:'error',msg:'Invalid bet (min 5M, enough Gems).'});
    let side=null,colors=null;
    if(m.game==='coin'){if(!SIDES.includes(m.side))return;side=m.side}
    else{colors=[...new Set(m.colors)].filter(c=>COLORS.includes(c));if(colors.length<1||colors.length>2)return send(ws,{t:'error',msg:'Pick 1-2 colors.'})}
    me.bal-=bet;save();rooms.push({id:nextId++,game:m.game,bet,owner:ws.user,side,colors});pushBal(ws.user);return pushRooms();
  }
  if(m.t==='cancel'){const i=rooms.findIndex(r=>r.id===m.id&&r.owner===ws.user);if(i<0)return;const [r]=rooms.splice(i,1);me.bal+=r.bet;save();pushBal(ws.user);return pushRooms()}
  if(m.t==='join'){
    const i=rooms.findIndex(r=>r.id===m.id);if(i<0)return send(ws,{t:'error',msg:'Room is gone.'});const r=rooms[i];
    if(r.owner===ws.user)return send(ws,{t:'error',msg:'Your own room.'});
    if(!validBet(me,r.bet))return send(ws,{t:'error',msg:'Not enough Gems.'});
    let jsel=null;if(r.game==='dice'){jsel=[...new Set(m.colors)].filter(c=>COLORS.includes(c)&&!r.colors.includes(c));if(jsel.length!==r.colors.length)return send(ws,{t:'error',msg:`Pick exactly ${r.colors.length} free color(s).`})}
    rooms.splice(i,1);me.bal-=r.bet;save();resolve(r,ws.user,jsel);pushBal(ws.user);return pushRooms();
  }
}
const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.png':'image/png','.svg':'image/svg+xml'};
const server=http.createServer((q,s)=>{if(q.url==='/health')return s.writeHead(200).end('ok');let p=path.normalize(decodeURIComponent(q.url.split('?')[0])).replace(/^(\.\.[\/\\])+/,'');if(p==='/'||p==='\\')p='/index.html';const f=path.join(__dirname,'public',p);if(!f.startsWith(path.join(__dirname,'public')))return s.writeHead(403).end();fs.readFile(f,(e,d)=>{if(e)return s.writeHead(404).end('Not found');s.writeHead(200,{'Content-Type':MIME[path.extname(f)]||'application/octet-stream'}).end(d)})});
const wss=new WebSocketServer({server,maxPayload:2048});
const perIp=new Map();
wss.on('connection',(ws,req)=>{const ip=String(req.headers['x-forwarded-for']||req.socket.remoteAddress||'').split(',')[0].trim(),n=(perIp.get(ip)||0)+1;if(n>10){ws.close();return}perIp.set(ip,n);clients.add(ws);
 ws.on('message',d=>{const now=Date.now();if(now-(ws.win||0)>1000){ws.win=now;ws.cnt=0}if(++ws.cnt>15)return;try{handle(ws,JSON.parse(d))}catch(e){send(ws,{t:'error',msg:'Bad request.'})}});
 ws.on('close',()=>{clients.delete(ws);perIp.set(ip,Math.max(0,(perIp.get(ip)||1)-1))})});
if(require.main===module)server.listen(PORT,()=>console.log('Bloxy online on http://localhost:'+PORT));
module.exports={server,db,flush,save,START_GEMS,RAKE};
