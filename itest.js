process.env.DATA_FILE=require('os').tmpdir()+'/itest-'+Date.now()+'.db';
const {JSDOM,VirtualConsole}=require('jsdom'),fs=require('fs');const {server,db}=require('./server');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));const ok=(c,m)=>{console.log(c?'PASS':'FAIL',m);if(!c)process.exitCode=1};
const errs=[];
server.listen(0,async()=>{const port=server.address().port;
 const mk=async()=>{const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.detail||e.message).slice(0,140)));
  const d=await JSDOM.fromURL('http://localhost:'+port+'/',{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc});await sleep(500);return d.window};
 const A=await mk(),B=await mk();const q=(w,s)=>w.document.querySelector(s);
 ok(!!q(A,'#lname'),'login screen shows up');
 for(const [w,n] of [[A,'Alice'],[B,'Bob']]){q(w,'#lname').value=n;w.doLogin();await sleep(200)}
 ok(A.eval('ME')==='Alice'&&B.eval('ME')==='Bob','both logged in');ok(A.eval('S.bal')===10e9,'balance comes from server (10B)');
 A.eval("game='coin';render();create()");q(A,'#bet').value='100m';A.eval("publishCoin()");await sleep(250);
 ok(B.eval('R.coin.length')===1&&B.eval('R.coin[0].n')==='Alice','Bob sees Alice\'s room in his lobby');
 ok(A.eval('S.bal')===10e9-100e6,'Alice stake deducted by server');
 B.eval("game='coin';render();room(R.coin[0].id)");B.eval("joinCoin(R.coin[0].id)");await sleep(300);
 ok(A.eval('S.games')===1&&B.eval('S.games')===1,'both got the result');
 const sum=A.eval('S.bal')+B.eval('S.bal')+db.house;ok(sum===20e9&&db.house===10e6,'balances + fee add up (house 10M)');
 ok(/coin landed/.test(q(A,'#modal').textContent),'result modal shown to the owner');
 B.eval("game='dice';render();create()");B.eval("picks=['Rot'];");q(B,'#bet').value='5m';B.eval("publishDice()");await sleep(250);
 A.eval("game='dice';render();room(R.dice[0].id)");A.eval("picks=['Blau'];joinDice(R.dice[0].id)");await sleep(300);
 ok(A.eval('S.games')===2&&/Round 1/.test(q(B,'#modal').textContent),'dice duel works online');
 B.eval("document.getElementById('chatMsg').value='hi bob';chatSend()");await sleep(200);
 ok([...A.document.querySelectorAll('.cm')].some(e=>e.textContent.includes('hi bob')),'real chat reaches the other player');
 A.eval("game='coin';document.querySelector('[data-game=mines]').click()");ok(A.eval("game")!=='mines','Mines locked in online mode');
 console.log('js errors:',[...new Set(errs)]);A.close();B.close();server.close();setTimeout(()=>process.exit(),300)})
