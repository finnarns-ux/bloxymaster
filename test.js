const WebSocket=require('ws'),fs=require('fs'),os=require('os'),path=require('path');
process.env.DATA_FILE=path.join(os.tmpdir(),'bloxy-test-'+Date.now()+'.db');
const {server,db}=require('./server');const ok=(c,m)=>{console.log(c?'PASS':'FAIL',m);if(!c)process.exitCode=1};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
function client(port){return new Promise(res=>{const ws=new WebSocket('ws://localhost:'+port),log=[];ws.on('message',d=>log.push(JSON.parse(d)));ws.on('open',()=>res({ws,log,send:o=>ws.send(JSON.stringify(o)),last:t=>[...log].reverse().find(x=>x.t===t)}))})}
server.listen(0,async()=>{const port=server.address().port,A=await client(port),B=await client(port);
A.send({t:'login',name:'Alice'});B.send({t:'login',name:'Bob'});await wait(100);
ok(A.last('hello')?.bal===10e9,'login gives 10B start gems');
B.send({t:'login',name:'Alice',token:'x'});await wait(50);ok(B.last('error')?.msg.includes('taken'),'cannot steal a name');
A.send({t:'create',game:'coin',bet:1e6,side:'Rot'});await wait(50);ok(A.last('error')?.msg.includes('Invalid bet'),'bet under 5M rejected');
A.send({t:'create',game:'coin',bet:100e6,side:'Rot'});await wait(50);ok(A.last('bal').bal===10e9-100e6,'bet is deducted on create');
const room=B.last('rooms').rooms[0];ok(room&&room.bet===100e6,'Bob sees the room');
B.send({t:'join',id:room.id});await wait(100);
const ra=A.last('result'),rb=B.last('result');ok(ra&&rb&&ra.win!==rb.win,'exactly one winner');
const w=ra.win?ra:rb,l=ra.win?rb:ra;ok(w.bal===10e9+90e6&&l.bal===10e9-100e6,'winner +90M (190M payout), loser -100M');
ok(db.house===10e6,'house gets 5% of 200M pot = 10M');
ok(db.accounts.Alice.bal+db.accounts.Bob.bal+db.house===20e9,'no gems created or lost');
A.send({t:'create',game:'dice',bet:50e6,colors:['Rot','Blau']});await wait(50);const dr=B.last('rooms').rooms[0];
B.send({t:'join',id:dr.id,colors:['Rot','Grün']});await wait(50);ok(B.last('error')?.msg.includes('free color'),'dice: cannot take taken colors');
B.send({t:'join',id:dr.id,colors:['Grün','Gelb']});await wait(100);ok(A.last('result')?.game==='dice'&&A.last('result').detail.rounds.length>=1,'dice duel resolves server-side');
A.send({t:'create',game:'coin',bet:20e6,side:'Blau'});await wait(50);const before=A.last('bal').bal;const rid=A.last('rooms').rooms[0].id;
A.send({t:'cancel',id:rid});await wait(50);ok(A.last('bal').bal===before+20e6,'cancel refunds the bet');
B.send({t:'chat',text:'hello'});await wait(50);ok(A.last('chat')?.text==='hello','chat is broadcast');
A.ws.close();B.ws.close();server.close();setTimeout(()=>process.exit(),300)})
