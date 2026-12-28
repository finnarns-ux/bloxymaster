const SCENES={};
// ---------- 1 Dein Text ist ein Video ----------
const CLIPS=[['Titel','Überschrift','#ff5a4d','#fff'],['Intro','Einleitung','#ffa64d',INK],['Kapitel 1','Schwerpunkt 1','#7ed957',INK],['Kapitel 2','Schwerpunkt 2','#ffd02e',INK],['Kapitel 3','Schwerpunkt 3','#7fd0ff',INK],['Outro','Schluss','#3f5bff','#fff']];
function clipzeile(i,x,y,k){const[a,b,f,c]=CLIPS[i];at(x,y,k,0,()=>{rr(-245,-28,490,56,13,f,7);g.save();g.beginPath();g.roundRect(-241,-24,482,48,10);g.clip();g.fillStyle=INK;g.fillRect(-250,-40,166,80);g.restore();txt(a,-165,2,30,{c:'#fff'});txt(b,82,2,38,{c})})}
function bildschirm(){rr(-44,205,88,84,8,'#8d86b5',8);rr(-120,268,240,24,12,'#b9b3d8',8);rr(-326,-262,652,486,26,'#2b2550',9);rr(-300,-206,600,408,12,'#efeaff',6);for(let i=0;i<3;i++)el(-288+i*30,-234,9,9,['#ff5a4d','#ffd02e','#7ed957'][i],0);txt('Text-Studio',20,-232,32,{c:'#fff'})}
SCENES.aufbau=()=>{const t=T.t,X=640,Y=296,ry=i=>Y-167+i*66;
 cam({0:[640,360,1],1:[600,366,1.05],2.05:[640,360,1.02],5:[650,345,1.05],7:[640,360,1.05],9:[610,366,1.05],10:[640,372,1.03],11:[640,362,1.05],12:[610,362,1.04],14:[640,360,1.04],15:[600,370,1.07]});
 g.fillStyle='#ff8a5c';g.fillRect(-300,-300,1900,1400);for(let i=-3;i<16;i++)for(let j=-3;j<8;j++){g.fillStyle=(i+j)%2?'#ff9c70':'#fb8152';g.beginPath();g.moveTo(i*100,j*100);g.lineTo(i*100+100,j*100);g.lineTo(i*100+((i+j)%2?100:0),j*100+100);g.fill()}
 for(const d of[-1,1])at(640+d*470,96,1,d*.16+sin(t*.8+d)*.012,()=>{g.beginPath();g.moveTo(0,-40);g.lineTo(0,-400);ink(0,9);poly([[-104,-62],[104,-62],[82,58],[-82,58]],'#2b2550',8);poly([[-84,-44],[84,-44],[68,42],[-68,42]],'#fff6d0',5)});
 g.fillStyle='#8c3a2b';g.fillRect(-300,596,1900,500);g.fillStyle='#ffe9c9';g.fillRect(-300,580,1900,44);g.fillStyle=INK;g.fillRect(-300,576,1900,8);g.fillRect(-300,622,1900,8);
 at(X,Y,1,0,bildschirm);
 // leere Spuren
 const leer=sm(T.k(4,.35,.5));if(leer>0){g.globalAlpha=leer;for(let i=0;i<6;i++){g.setLineDash([14,12]);rr(X-265,ry(i)-28,490,56,13,'#dcd5f5',5,'#9b92c9');g.setLineDash([])}g.globalAlpha=1}
 // Clip-Chaos
 const W0=['Schluss','M2','Zahlen','Einleitung','Meinung','M3','Hä?','Zitat','M1'],weg=T.k(4,.05,.7);
 if(weg<1)W0.forEach((s,i)=>{const k=pop(1,.05+i*.06);if(k<=0)return;const a=rnd(i+3)*6.3,x=X+(i%3-1)*178+rnd(i)*30-15,y=Y-128+Math.floor(i/3)*120+rnd(i+20)*36,q=sm(weg);at(x+cos(a)*q*1000,y+sin(a)*q*800,k*1.02,(rnd(i+40)-.5)*1.1+sin(t*3+i)*.03+q*3,()=>{rr(-104,-32,208,64,14,CLIPS[i%6][2],7);txt(s,0,3,38,{c:CLIPS[i%6][3]})})});
 // Spuren füllen sich
 const mk=(j)=>T.is(14)?1+.07*sin(PI*clamp((t-T.at(14,j))/.55)):1;
 const zeig=(i,l,f)=>{const k=pop(l,f);if(k>0)clipzeile(i,X-20,ry(i)-(1-Math.min(1,k))*50,k*mk([.3,.47,.65,.65,.65,.85][i]))};
 zeig(0,5,.12);zeig(1,6,.12);
 if(T.is(7)&&T.k(7,.45)>0){const k=pop(7,.45);at(X-20,ry(3),k,0,()=>{rr(-245,-94,490,188,18,'#7ed957',8);txt('Hauptteil',0,4,76)})}
 zeig(2,8,.12);zeig(3,8,.4);zeig(4,8,.62);zeig(5,11,.12);
 // Klick auf den Titel
 const c=T.k(5,.45,.7);if(c>0&&T.is(5)){const x=lerp(1000,X+168,sm(c)),y=lerp(560,ry(0)+14,sm(c)),z=T.k(5,.78,.5);if(z>0&&z<1){g.globalAlpha=1-z;el(X+168,ry(0)+14,20+z*70,20+z*70,0,10,0,'#fff');g.globalAlpha=1}at(x,y,z>0&&z<.4?.85:1,-.1,()=>poly([[0,0],[0,62],[16,48],[28,76],[42,69],[30,42],[52,40]],'#fff',7))}
 // Übergänge
 for(let i=0;i<2;i++){const q=out(T.k(10,.1+i*.12,.5));if(q>0){const x=X+232,y=ry(2+i),z=66*q;g.beginPath();for(let j=0;j<=16;j++){const a=j/16;g[j?'lineTo':'moveTo'](x+Math.sin(a*PI)*40,y+z*a)}ink(0,20);ink(0,10,'#ff3f4f');if(q>.9)poly([[x+20,y+46],[x-10,y+68],[x+26,y+78]],'#ff3f4f',6)}}
 klecks(key({0:[165,612],12:[205,612],15:[190,612]})[0],612,1,{mood:key({0:'ok',1:'happy',2.1:'worry',3:'smug',4:'ok',5:'wow',7:'happy',9:'ok',12:'smug',13:'sad',14:'ok',15:'happy'}),r:key({0:'wave',1:'cheer',2:'down',3:'shrug',4:'down',5:'point',6:'down',9:'think',10:'down',12:'pointup',13:'down',15:'cheer'}),l:key({0:'down',1:'cheer',2:'down',9:'hip',15:'cheer'}),look:[.8,-.2],hat:()=>{g.beginPath();g.moveTo(-98,-118);g.bezierCurveTo(-96,-276,96,-276,98,-118);ink(0,26);g.beginPath();g.moveTo(-98,-118);g.bezierCurveTo(-96,-276,96,-276,98,-118);ink(0,13,'#ff5a4d');for(const d of[-1,1])rr(d*98-19,-146,38,66,17,'#ffd02e',7)}});
 mika(1108,618,1,{flip:1,mood:key({0:'ok',1.5:'worry',2:'mad',3:'bored',4:'happy',5:'ok',12:'ok',13:'mad',14:'happy',15:'happy'}),r:key({0:'point',2:'hip',4:'open',5:'pointup',7:'point',9:'down',10:'point',13:'pointup',14:'open'}),l:key({0:'down',2:'hip',4:'down',13:'hip',14:'down'}),look:[.7,0]});
 say(['„Ein weiterer wichtiger Aspekt ist …“'],640,640,42,pop(10,.55)*gone(11),{fill:'#fffdf4'});
 // Meinung wird rausgeschnitten
 {const k=pop(12,.3),f=T.k(13,.06,.9);if(k>0&&f<1)for(const h of[0,1])at(330+(h?1:-1)*f*46,300+f*f*560,k,(h?1:-1)*f*.7-.05,()=>clip(()=>g.rect(h?0:-200,-70,200,140),()=>{rr(-138,-42,276,84,16,'#ff9ac2',8);txt('Meinung',0,4,54)}));
  const z=T.k(13,0,.35);if(z>0&&z<1)at(330,300,1,PI/2,()=>{g.setLineDash([16,12]);g.beginPath();g.moveTo(-90,0);g.lineTo(-90+180*z,0);ink(0,8,'#fff');g.setLineDash([])})}
 say(['Informieren, nicht argumentieren!'],640,640,46,pop(13,.2)*gone(14),{fill:'#fffdf4'});
 if(T.is(14)&&T.k(14,.62)>0){g.lineWidth=11;g.strokeStyle=INK;g.beginPath();g.roundRect(X-275,ry(2)-37,510,206,20);g.stroke();say(['3 Schwerpunkte = Hauptteil'],640,640,46,pop(14,.62),{fill:'#7ed957'})}
 {const k=pop(15,.12);if(k>0)at(640,300,k*1.15,-.08+sin(t*5)*.05,()=>{el(8,10,128,128,'rgba(28,24,56,.3)',0);el(0,0,128,128,'#ffd02e',10);rr(-72,-12,38,84,9,'#3f5bff',8);g.beginPath();g.moveTo(-26,-8);g.quadraticCurveTo(2,-30,2,-72);g.quadraticCurveTo(38,-84,38,-44);g.lineTo(32,-14);g.lineTo(66,-14);g.quadraticCurveTo(82,-8,76,12);g.lineTo(62,58);g.quadraticCurveTo(56,72,40,72);g.lineTo(-26,68);g.closePath();ink('#fff',9)})}
 burst(14,.85,640,300,['#ffd02e','#fff','#7ed957','#3f5bff']);burst(15,.12,640,300,['#ffd02e','#7ed957','#ff5a4d'],20,280);
};

// ---------- 2 Angel-Trick ----------
const fish=(x,y,s,c,o={})=>at(x,y,[s*(o.flip?-1:1),s],o.rot||0,()=>{const w=sin(T.t*8+x)*.2;at(78,0,[1,1],w,()=>poly([[0,0],[56,-42],[44,0],[56,42]],c,7));g.beginPath();g.moveTo(-96,0);g.bezierCurveTo(-60,-76,60,-66,90,0);g.bezierCurveTo(60,66,-60,76,-96,0);ink(c,7);poly([[0,-8],[34,-24],[30,20]],'rgba(255,255,255,.35)',5);
 if(o.sleep){g.beginPath();g.arc(-46,-12,15,.1*PI,.9*PI);ink(0,7);g.beginPath();g.arc(-78,18,6,0,2*PI);ink('#6b1238',5)}else{el(-46,-14,20,21,'#fff',6);el(-51+3*sin(T.t),-12,9,10,INK,0);el(-54,-16,3,3,'#fff',0);if(o.open){el(-84,14,13,14+5*sin(T.t*9),'#6b1238',6)}else{g.beginPath();g.arc(-74,8,18,.2*PI,.7*PI);ink(0,6)}}});
SCENES.einleitung=()=>{const t=T.t,WL=348;
 cam({0:[610,340,1.05],1:[790,410,1.13],2:[560,335,1.09],3:[640,360,1],6:[660,375,1.04],7:[640,360,1.01],11:[690,390,1.07],12:[650,360,1.01],14:[640,360,1.02]});
 g.fillStyle=lin(0,-60,0,WL,'#ff7f8e','#ffc27a');g.fillRect(-300,-300,1900,800);el(930,WL-20,104,104,'#fff0a8',0);
 for(let i=0;i<4;i++)cloud(((i*430+t*9)%1900)-200,60+i%3*46,.8+.2*(i%2),'rgba(255,255,255,.55)');
 g.fillStyle='#b9577f';g.beginPath();g.moveTo(-300,WL);for(let i=0;i<=12;i++)g.lineTo(-300+i*160,WL-60-70*rnd(i+3));g.lineTo(1700,WL);g.fill();
 g.fillStyle=lin(0,WL,0,760,'#1fa7b8','#0c4f7a');g.fillRect(-300,WL,1900,800);
 g.beginPath();g.moveTo(-300,WL);for(let x=-300;x<1700;x+=40)g.quadraticCurveTo(x+20,WL-10+8*sin(t*2+x),x+40,WL);g.lineTo(1700,WL+12);g.lineTo(-300,WL+12);ink('#bff1ee',0);
 for(let i=0;i<5;i++){g.fillStyle='rgba(255,255,255,.07)';poly([[200+i*240,WL],[290+i*240,WL],[200+i*240,800],[60+i*240,800]],'rgba(255,255,255,.07)',0)}
 g.fillStyle='#e6c17a';g.beginPath();g.moveTo(-300,800);g.lineTo(-300,690);for(let x=-300;x<1700;x+=200)g.quadraticCurveTo(x+100,650+20*sin(x),x+200,690);g.lineTo(1700,800);g.fill();
 for(let i=0;i<9;i++){const x=80+i*150+30*rnd(i);for(let j=0;j<3;j++){g.beginPath();g.moveTo(x+j*20,705);g.quadraticCurveTo(x+j*20+18*sin(t*1.5+i),660,x+j*20+24*sin(t*1.5+i+j),620-rnd(i*3+j)*50);ink(0,13,'#17724f')}}
 for(let i=0;i<16;i++){const y=700-((t*46+i*90)%360);el(120+i*77+8*sin(t*2+i),y,5+i%3*3,5+i%3*3,'rgba(255,255,255,.25)',0)}
 // Steg
 for(const x of[60,250,440]){rr(x,300,30,330,4,'#8a5230',7)}rr(-60,288,580,36,6,'#b9733f',8);for(let i=0;i<6;i++){g.beginPath();g.moveTo(30+i*85,292);g.lineTo(30+i*85,320);ink(0,5)}
 const tipX=660,tipY=120+6*sin(t*1.6)+(T.is(11)?18*sin(t*14):0),hy=key({0:470,3:480}),hx=760,last=T.k(14,.05,.5);
 // Fische
 const slp=T.cur<4,near=sm(T.k(11,0,1.2));const FS=[[980,470,1,'#ff8f3f'],[1130,580,.8,'#ffd02e'],[620,600,.75,'#ff8fb0'],[1060,650,.62,'#b9a3ff'],[880,560,.7,'#7fe0c4']];
 FS.forEach(([x,y,s,c],i)=>{const tx=[900,930,640,840,960][i],ty=[470,560,560,600,420][i],X=lerp(x+(slp?0:24*sin(t*.8+i*2)),tx,near),Y=lerp(y+(slp?6*sin(t+i):12*sin(t*1.3+i)),ty+5*sin(t*6+i),near);if(last>0&&i<4)return;const fl=X<hx;fish(X,Y,s,c,{sleep:slp,open:near>.4,flip:fl,rot:slp?.12:0});if(slp&&T.cur>=0)for(let j=0;j<3;j++){const q=(t*.5+j/3+i*.2)%1;g.globalAlpha=1-q;txt('Z',X-60-q*30,Y-60-q*80,30+q*26,{c:'#fff',s:INK,sw:9});g.globalAlpha=1}});
 // Angel
 if(last<=0){g.beginPath();g.moveTo(438,206);g.quadraticCurveTo(560,150,tipX,tipY);ink(0,17);g.beginPath();g.moveTo(438,206);g.quadraticCurveTo(560,150,tipX,tipY);ink(0,7,'#ffd02e');
 const gl=T.is(7,8);g.beginPath();g.moveTo(tipX,tipY);g.quadraticCurveTo(tipX+(hx-tipX)*.9,tipY+80,hx,hy-34);if(gl)ink(0,18,'#fff27a');ink(0,6,gl?'#ff4438':'#fff');
 at(hx,hy,T.is(9,10)?1.25+.08*sin(t*8):1,sin(t*1.7)*.08,()=>{for(const[c,w]of[[INK,20],[T.is(9,10)?'#ff4438':'#e4e8f2',9]]){g.beginPath();g.moveTo(0,-36);g.lineTo(0,16);g.arc(-22,16,22,0,PI*.95);ink(0,w,c)}
  if(T.cur>=3&&T.cur!==6){at(-24,44,T.is(4,5)?1.3+.08*sin(t*8):1,0,()=>{for(const[c,w]of[[INK,32],['#ff7ab0',19]]){g.beginPath();g.moveTo(-22,22);g.quadraticCurveTo(-34,-10,0,-4);g.quadraticCurveTo(26,2,20+6*sin(t*6),-30);ink(0,w,c)}el(18+6*sin(t*6),-34,4,5,INK,0)})}
  if(T.is(6))card(-10,60,150,84,pop(6,.3),{fill:'#ffd02e'},()=>txt('70 %',0,3,54))})}
 mika(120,294,.6,{mood:key({0:'ok',1:'bored',2:'ok',4:'happy',6:'happy',7:'ok',11:'wow',12:'ok',13:'happy',14:'wow'}),r:key({0:'down',1:'hip',3:'open',4:'pointup',7:'point',9:'pointup',11:'cheer',12:'open',13:'cheer',14:'up'}),l:key({0:'down',1:'hip',3:'down',14:'up'}),look:[.7,.2]});
 const kx=lerp(370,640,sm(last)),ky=lerp(292,352+16*sin(t*7),sm(last));
 if(last>0){g.beginPath();g.moveTo(640,36);g.lineTo(kx+4,ky-168);ink(0,6,'#fff');at(960,520,1,-.05,()=>fish(0,40,2.5,'#ff8f3f',{open:1}));g.beginPath();g.moveTo(800,470);g.quadraticCurveTo(740,60,640,36);ink(0,17);g.beginPath();g.moveTo(800,470);g.quadraticCurveTo(740,60,640,36);ink(0,7,'#ffd02e')}
 klecks(kx,ky,.68,{air:last>0,kick:last>0,rot:last>0?.18*sin(t*5):0,mood:key({0:'bored',1:'worry',2:'sad',3:'ok',5:'wow',6:'happy',8:'ok',10:'happy',11:'wow',13:'happy',14:'wow'}),r:last>0?'up':'open',l:last>0?'up':key({0:'down',2:'shrug',3:'down'}),look:last>0?[.6,1]:[.8,.4]});
 say(['„In diesem Text geht es','um Lesen. Ende.“'],760,120,44,pop(0,.05)*gone(1,.6),{tail:-1});
 const lab=(s,x,y,i,f,c)=>card(x,y,250,76,pop(i,f)*gone(4),{fill:c},()=>txt(s,0,3,46,{c:c==='#ffd02e'?INK:'#fff'}));lab('Schnur',860,250,3,.62,'#3f5bff');lab('Köder',560,560,3,.42,'#ff4f8a');lab('Haken',930,470,3,.8,'#ff4438');
 const st=(n,a,i,j,c)=>{const k=pop(i,.05)*gone(j);if(k>0){card(920,190,520,170,k,{},()=>{lines(a,30,0,48)});badge(n,680,130,k,c)}};
 st('1',['Köder:','Interesse wecken'],4,5,'#ff4f8a');st('2',['Schnur:','Thema nennen'],7,8,'#3f5bff');st('3',['Haken:','Vorschau geben'],9,10,'#ff4438');
 const kb=(a,i)=>say(a,850,130,42,pop(i,.03)*gone(i+1),{tail:-1});kb(['„Habt ihr euch schon einmal','gefragt, ob das Buch','bald ausstirbt?“'],5);kb(['„Über das Lesen am','Bildschirm wird gerade','viel diskutiert.“'],8);kb(['„Im folgenden Text erfahrt','ihr, was Papier und Bild-','schirm unterscheidet.“'],10);
 say(['Adressaten = deine Leser'],880,170,46,pop(11,.6)*gone(12),{fill:'#ffd02e'});
 const zw=(a,b,x,i,f,c)=>card(x,190,330,210,pop(i,f)*gone(13),{fill:c},()=>{txt(a,0,-58,36);txt(b,0,34,92,{c:'#ff4438'})});zw('Schülerzeitung','ihr',760,12,.06,'#fffdf4');zw('Elternbroschüre','Sie',1110,12,.55,'#fffdf4');
 ['Köder','Schnur','Haken'].forEach((s,i)=>{const k=pop(13,.02+i*.14)*gone(14);card(660+i*220,170,200,92,k,{fill:['#ff4f8a','#3f5bff','#ff4438'][i]},()=>txt(s,0,3,46,{c:'#fff'}));tick(660+i*220+62,112,.42,k)});
 burst(13,.75,880,170,['#ffd02e','#fff','#ff4f8a']);
};
// ---------- 3 Fall Hauptteil ----------
const doc=(x,y,w,h,n,o={},k=1)=>card(x,y,w,h,k,{r:8,rot:o.rot||0,fill:o.fill},()=>{rr(-w/2+14,-h/2+14,74,42,8,'#1c1838',0);txt(n,-w/2+51,-h/2+37,30,{c:'#fff'});for(let i=0;i<4;i++){const yy=-h/2+80+i*((h-96)/4);const m=o.mk&&o.mk[i];if(m){g.fillStyle=m[0];g.fillRect(-w/2+14,yy-13,(w-28)*m[1]*clamp(m[2]),26)}g.fillStyle='#8f8aa8';g.beginPath();g.roundRect(-w/2+18,yy-4,(w-40)*(.75+.25*rnd(i+x)),8,4);g.fill()}el(0,-h/2+2,11,11,'#ff4438',5)});
const SC=['#ffd02e','#7fd0ff','#ff9ac2'];
SCENES.hauptteil=()=>{const t=T.t;
 cam({0:[520,370,1.1],1:[640,356,1.02],5:[650,350,1.03],6:[600,360,1.05],7:[650,356,1.02],9:[570,360,1.08],10:[640,356,1.02],11:[640,360,1],12:[640,350,1.05],13:[580,360,1.07]});
 g.fillStyle='#4a2a6b';g.fillRect(-300,-300,1900,1400);for(let i=0;i<14;i++){g.fillStyle=i%2?'#54327a':'#4a2a6b';g.fillRect(-300+i*140,-300,140,1000)}
 g.fillStyle='rgba(255,226,130,.16)';poly([[600,-80],[680,-80],[1080,700],[200,700]],'rgba(255,226,130,.16)',0);
 g.fillStyle='#8a4a2f';g.fillRect(-300,640,1900,400);g.fillStyle=INK;g.fillRect(-300,636,1900,8);for(let i=0;i<9;i++){g.beginPath();g.moveTo(-200+i*220,644);g.lineTo(-300+i*250,900);ink(0,5,'#6e3822')}
 rr(300,40,680,540,18,'#8a5230',9);rr(322,62,636,496,8,'#d99a5b',7);for(let i=0;i<70;i++){g.fillStyle='rgba(122,70,30,.35)';g.fillRect(330+rnd(i)*610,70+rnd(i+80)*476,5,5)}
 const bridge=T.cur===11,quote=T.is(6,7),src=T.is(8,10),fin=T.cur>=12;
 if(!bridge&&!quote&&!src&&!fin){const c=T.cur;
  if(c<2){[0,1,2].forEach(i=>doc(640,150+i*160,460,140,'M'+(i+1),{rot:(i-1)*.02},pop(0,.45+i*.17)*gone(2,0)));cross(640,310,2,pop(1,.02)*gone(2,0))}
  else{const p5=sm(T.k(5,.1,.6)),mk=(i,f)=>T.k(3,.1+f,.5);
   [0,1,2].forEach(i=>{card(430+i*210,112,186,72,pop(2,.4+i*.13),{fill:SC[i],r:10},()=>txt('S'+(i+1)+(i?i>1?'':'':''),0,3,46))});
   if(p5<1)[[430,300,-.04],[640,330,.03],[850,300,-.02]].forEach(([x,y,r],i)=>{const m={};m[i]=[SC[0],1,mk(i,0)];m[(i+1)%4]=[SC[1],.8,mk(i,.25)];m[(i+2)%4]=[SC[2],.9,mk(i,.5)];at(x,y,1-p5,0,()=>doc(0,0,186,220,'M'+(i+1),{rot:r,mk:m},pop(2,.05+i*.08)))});
   if(T.is(3)){[0,1,2].forEach(i=>say(['S'+(i+1)],430+i*210+70,430,36,pop(3,.5+i*.12),{fill:SC[i]}))}
   const th=T.k(4,.05,1);if(th>0&&p5<1){g.globalAlpha=1-p5;[[430,150,430,270],[430,270,640,331],[640,331,850,332]].forEach(([a,b,c,d],i)=>{const q=clamp(th*3-i);if(q>0){g.beginPath();g.moveTo(a,b);g.lineTo(lerp(a,c,q),lerp(b,d,q));ink(0,14);g.beginPath();g.moveTo(a,b);g.lineTo(lerp(a,c,q),lerp(b,d,q));ink(0,7,'#ff4438');el(a,b,13,13,'#ff4438',6)}});g.globalAlpha=1;say(['M1 + M2 + M3 → S1'],640,500,50,pop(4,.45)*gone(5,0),{fill:SC[0]})}
   if(p5>0)[0,1,2].forEach(i=>card(640,215+i*122,560,108,pop(5,.1+i*.15),{fill:SC[i],r:10},()=>{txt('Absatz '+(i+1),-250,-24,34,{a:'left'});txt('(vgl. '+['M1, M2','M2, M3','M1, M3'][i]+')',250,-24,30,{a:'right',c:'#c22436'});g.fillStyle='rgba(28,24,56,.45)';for(let j=0;j<2;j++){g.beginPath();g.roundRect(-250,8+j*20,j?380:500,9,4);g.fill()}}))}}
 if(quote){const k=pop(6,.12);card(640,190,580,170,k,{fill:'#ffd9d9'},()=>lines(['„Im Material steht, dass','70 % das machen.“'],-20,0,42));cross(942,104,.66,pop(7,.02));card(640,420,600,220,pop(7,.2),{fill:'#e9fbe0'},()=>lines(['„Laut der Umfrage in M2','tun dies etwa 70 %','der Befragten.“'],-20,0,44));tick(942,326,.8,pop(7,.9))}
 if(src){if(T.is(8)){doc(560,310,330,400,'M2',{rot:-.03},1);['Wer?','Wann?','Belege?'].forEach((s,i)=>say([s],820,170+i*130,54,pop(8,.3+i*.23),{fill:SC[i],rot:.03*(i-1)}))}
  else{card(640,T.is(10)?200:300,470,T.is(10)?210:380,1,{rot:-.03,fill:'#fff27a',r:8},()=>{const a=T.is(10);txt('SUPER-BOOK 3000!',0,a?-50:-110,a?40:46,{c:'#e2263f'});txt('Das beste Buch der Welt',0,a?0:-46,30);a||rr(-200,50,180,80,12,'#3f5bff',7);a||txt('ab 99 €',-110,92,38,{c:'#fff'});a&&txt('Werbung',0,56,38)});const q=pop(9,.55)*gone(10);if(q)at(770,420,q,-.14+sin(t*9)*.02,()=>{rr(-130,-40,260,80,10,'#fff',10,'#e2263f');txt('WERBUNG',0,3,46,{c:'#e2263f'})});
   say(['„Da es sich um einen Werbetext','handelt, ist die Aussage mit','Vorsicht zu betrachten.“'],640,440,38,pop(10,.35),{fill:'#e9fbe0'})}}
 if(bridge){for(const[x,s,c]of[[390,'Absatz 1',SC[0]],[890,'Absatz 2',SC[1]]])rr(x-110,330,220,250,8,c,8),txt(s,x,390,44);const q=sm(T.k(11,.25,.9));g.beginPath();for(let i=0;i<=20*q;i++){const x=500+i*14;i?g.lineTo(x,332-70*sin(i/20*PI)):g.moveTo(x,332)}ink(0,34);g.beginPath();for(let i=0;i<=20*q;i++){const x=500+i*14;i?g.lineTo(x,332-70*sin(i/20*PI)):g.moveTo(x,332)}ink(0,20,'#ff4438');say(['„Damit eng','verbunden ist …“'],600,130,46,pop(11,.6),{fill:'#fffdf4'})}
 if(fin){['Sortieren','Verbinden','Belegen'].forEach((s,i)=>{const k=pop(12,.02+i*.17)*(T.cur===13?gone(13,0):1);card(640,150+i*140,440,108,k,{fill:SC[i],r:12},()=>txt(s,-20,3,56));tick(830,140+i*140,.7,k)});
  const z=T.k(12,.68,.22);if(z>0&&T.cur===12)at(640,300,lerp(3,1,out(z)),-.2,()=>{rr(-250,-70,500,140,16,'rgba(255,255,255,.85)',14,'#e2263f');txt('FALL GELÖST',0,5,76,{c:'#e2263f'})});
  if(T.cur===13)card(640,310,380,460,pop(13,.02),{r:8,fill:'#ffe9c9'},()=>{txt('TÄTER',0,-180,54,{c:'#e2263f'});rr(-110,-130,220,190,6,'#bfe3ff',6);at(0,-10,1,0,()=>{poly([[-70,-60],[70,-60],[70,54],[-70,54]],'#fff',7);el(-26,-14,12,14,INK,0);el(26,-14,12,14,INK,0);g.beginPath();g.arc(0,42,22,PI*1.15,PI*1.85);ink(0,7)});for(let i=0;i<5;i++){g.beginPath();g.moveTo(-88+i*44,-128);g.lineTo(-88+i*44,58);ink(0,9)}txt('Abschreiben',0,130,56)})}
 const wk=bridge?sm(T.k(11,.45,2.2)):0,bx=lerp(170,925,wk),by=bridge&&wk>0?lerp(676,328,clamp(wk*5))-(wk>.35&&wk<.9?70*sin(clamp((wk-.32)/.5)*PI):0)+Math.abs(sin(t*12))*-10*(wk<1):676;
 klecks(bx,by,bridge?lerp(1.05,.62,clamp(wk*5)):1.05,{mood:key({0:'smug',1.1:'worry',2:'ok',4:'wow',6:'happy',7:'ok',9:'wow',10:'ok',11:'happy',12:'happy',13:'smug'}),r:key({0:'open',1:'down',2:'think',4:'point',6:'pointup',7:'down',8:'open',9:'point',10:'down',12:'cheer',13:'point'}),l:key({0:'hip',2:'down',9:'hip',12:'cheer',13:'hip'}),look:[.8,-.2],lean:key({0:0,8:.1,10:0}),
  hat:()=>{g.beginPath();g.moveTo(-92,-168);g.quadraticCurveTo(0,-150,92,-168);g.quadraticCurveTo(104,-186,78,-186);g.quadraticCurveTo(66,-262,0,-262);g.quadraticCurveTo(-66,-262,-78,-186);g.quadraticCurveTo(-104,-186,-92,-168);ink('#b9733f',8);g.beginPath();g.moveTo(-77,-190);g.quadraticCurveTo(0,-172,77,-190);ink(0,18,'#7d1f3f')},item:T.is(0)||T.is(8,9)?()=>{g.beginPath();g.moveTo(4,4);g.lineTo(28,34);ink(0,18);el(-26,-30,42,42,'rgba(190,235,255,.6)',9)}:0});
 mika(1120,684,1,{flip:1,mood:key({0:'ok',1:'mad',2:'ok',6:'worry',7:'happy',8:'ok',9:'wow',10:'happy',12:'happy'}),r:key({0:'down',1:'up',2:'point',3:'pointup',4:'point',5:'open',6:'think',7:'point',8:'pointup',10:'cheer',11:'point',12:'cheer',13:'hip'}),l:key({0:'hip',1:'hip',2:'down',12:'cheer',13:'hip'}),look:[.8,-.1]});
 burst(12,.72,640,300,['#ffd02e','#fff','#ff9ac2']);
};
// ---------- 4 Sicher landen ----------
SCENES.schluss=()=>{const t=T.t,land=sm(T.k(12,.1,2.6)),dn=T.cur===13;
 cam({0:[500,350,1.14],1:[640,360,1],9:[600,356,1.05],10:[640,360,1],13:[600,385,1.07]});
 g.fillStyle=lin(0,-50,0,720,'#2f7de0','#9fe0ff','#ffe6bd');g.fillRect(-300,-300,1900,1400);el(1040,470,70,70,'#fff3b0',0);const sp=dn?0:1-land*.9;
 const off=t*120-(land*200);for(let i=0;i<8;i++)cloud(1500-((off*(.5+i%3*.3)+i*310)%2100),110+(i*137)%470,.7+.35*(i%3),i%2?'rgba(255,255,255,.75)':'#fff');
 const gy=lerp(980,560,land);g.fillStyle='#e8a35c';g.beginPath();g.moveTo(-300,gy);for(let i=0;i<10;i++)g.quadraticCurveTo(-200+i*200,gy-46-30*rnd(i),-100+i*200,gy);g.lineTo(1700,1300);g.lineTo(-300,1300);g.fill();g.fillStyle='#5b5470';g.fillRect(-300,gy+38,1900,400);g.fillStyle=INK;g.fillRect(-300,gy+34,1900,8);g.fillStyle='#fff';for(let i=-2;i<14;i++)g.fillRect(((i*170-t*300*(1-land)*(land>0?1:0))%2380)-100,gy+92,96,16);
 // Flugzeug
 const px=key({0:440,3:430,8:430}),py=lerp(key({0:330,1:300,2:340,4:360,6:385,8:390,9:430,10:390}),555,land)+(dn||land>=1?0:8*sin(t*2.1)),tl=lerp(key({0:0,2:.07,4:.03,9:.2,10:.04,12:.05})+.012*sin(t*3),0,land),sc=1;
 at(px,py,sc,tl,()=>{
  g.fillStyle='rgba(28,24,56,.12)';poly([[-236,-28],[-300,-128],[-236,-128],[-160,-40]],'#ff5a4d',8);
  if(T.is(9,10)&&T.k(9,.3)>0){const fl=sm(T.k(10,.3,.7));at(-120+(-500)*fl,-128-fl*200,pop(9,.3)*(1-fl*.4),-fl*3,()=>{rr(-104,-66,208,134,14,'#b9733f',8);rr(-30,-90,60,26,10,0,8);lines(['NEUE','INFO'],0,2,46,{c:'#fff'})})}
  at(70,-76,.72,0,()=>klecks(0,64,1,{noleg:1,air:1,mood:key({0:'smug',1:'wow',2:'worry',3:'ok',4:'ok',5:'happy',7:'happy',9:'wow',10.2:'sad',11:'ok',12:'happy'}),r:key({0:'wave',1:'up',2:'down',3:'open',4:'think',5:'point',7:'cheer',9:'cheer',10:'down',12:'cheer',13:'wave'}),l:key({0:'down',9:'up',10:'down',12:'cheer',13:'cheer'}),look:[.6,0],hat:()=>{g.beginPath();g.moveTo(-88,-166);g.quadraticCurveTo(-96,-236,0,-240);g.quadraticCurveTo(96,-236,88,-166);g.quadraticCurveTo(0,-186,-88,-166);ink('#fff',8);g.beginPath();g.moveTo(-84,-164);g.quadraticCurveTo(0,-186,84,-164);g.quadraticCurveTo(60,-138,0,-146);g.quadraticCurveTo(-60,-138,-84,-164);ink('#1c1838',6);el(0,-206,17,17,'#ffd02e',6)}}));
  g.beginPath();g.moveTo(-250,-36);g.quadraticCurveTo(-120,-62,10,-58);g.lineTo(130,-58);g.quadraticCurveTo(250,-50,262,-4);g.quadraticCurveTo(250,54,120,56);g.lineTo(-60,52);g.quadraticCurveTo(-200,30,-250,-36);ink('#ffd02e',9);clip(()=>{g.moveTo(-250,-36);g.quadraticCurveTo(-120,-62,10,-58);g.lineTo(130,-58);g.quadraticCurveTo(250,-50,262,-4);g.quadraticCurveTo(250,54,120,56);g.lineTo(-60,52);g.quadraticCurveTo(-200,30,-250,-36)},()=>{g.fillStyle='#eaa800';g.fillRect(-260,26,540,40);g.fillStyle='#ff5a4d';g.fillRect(-260,4,540,14)});
  txt('MEIN TEXT',20,-24,42);poly([[-40,22],[80,22],[20,108],[-70,108]],'#ff5a4d',8);
  if(land>.2||dn){for(const x of[-30,130])el(x,86,20,20,INK,0),el(x,86,8,8,'#fff',0)}
  const q=t*26*(dn?0:1);g.globalAlpha=dn?1:.45;at(278,-2,[1,1],0,()=>{const h=dn?84:96;el(0,0,dn?9:14,h*(dn?1:.9+.1*sin(q)),dn?'#8a5230':'#fff',dn?6:0)});g.globalAlpha=1;el(272,-2,17,20,'#ff5a4d',7)});
 // Tower-Fenster mit Mika
 const mk=1;at(1110,215,mk,0,()=>{el(6,9,158,158,'rgba(28,24,56,.25)',0);el(0,0,156,156,'#7ed0c0',10);clip(()=>g.arc(0,0,151,0,2*PI),()=>{g.fillStyle='#5cb8a8';for(let i=0;i<5;i++)g.fillRect(-150+i*70,-160,34,330);mika(0,268,1.06,{flip:1,mood:key({0:'ok',.5:'wow',1:'mad',2:'ok',4:'happy',5:'ok',6:'happy',8:'happy',9:'worry',10:'mad',11:'ok',12:'happy'}),r:key({0:'down',1:'up',2:'down',4:'pointup',6:'down',10:'up',11:'pointup',12:'up'}),l:'down',look:[.6,.2]})});g.beginPath();g.arc(0,0,156,0,2*PI);ink(0,10);rr(-84,118,168,56,14,'#ff5a4d',7);txt('TOWER',0,148,40,{c:'#fff'})});
 // Karten
 const st=(n,a,i,j,c)=>{const k=pop(i,.1)*gone(j,0);if(k>0){card(860,530,520,160,k,{},()=>lines(a,24,0,46));badge(n,612,466,k,c)}};
 say(['STOPP! Erst landen.'],850,540,58,pop(1,.02)*gone(2),{fill:'#ffd9d9'});
 st('1',['Das Wichtigste','zusammenfassen'],2,3,'#ff5a4d');st('2',['Ausblick:','nach vorn schauen'],4,5,'#3f5bff');st('2',['Oder: ein Tipp','für die Leser'],6,7,'#3f5bff');
 const kb=(a,i)=>say(a,850,520,42,pop(i,.03)*gone(i+1,0),{});kb(['„Insgesamt zeigt sich, dass','Papier und Bildschirm','beide Vorteile haben.“'],3);kb(['„Wie sich das Lesen in Zu-','kunft entwickelt, lässt sich','nicht sicher sagen.“'],5);kb(['„Probiert doch einmal aus,','womit ihr besser lernt!“'],7);
 say(['Ausblick'],730,540,54,pop(8,.2)*gone(9,0),{fill:'#7fd0ff'});say(['Tipp'],1050,540,54,pop(8,.42)*gone(9,0),{fill:'#ff9ac2'});if(T.is(8))txt('oder',917,540,46,{s:'#fff'});
 cross(300,230,1.2,pop(10,.02)*gone(10,.4));say(['Neues gehört in','den Hauptteil!'],870,540,54,pop(10,.35)*gone(11,0),{fill:'#ffd9d9'});
 say(['Meinung nur, wenn','die Aufgabe danach fragt'],850,560,46,pop(11,.15)*gone(12,0),{fill:'#ffd02e'});
 ['Zusammenfassen','Nach vorn schauen','Landen'].forEach((s,i)=>{const k=pop(12,.02+i*.22)*gone(13,0);card(640,70+i*88,480,76,k,{fill:[SC[0],SC[1],SC[2]][i]},()=>txt(s,-26,3,40));tick(858,66+i*88,.45,k)});
 burst(13,.05,300,200,['#ffd02e','#ff5a4d','#fff','#3f5bff'],22,300);burst(13,.5,760,260,['#ffd02e','#ff5a4d','#fff','#3f5bff'],22,300);
};
// ---------- 5 Konjunktiv ----------
const owl=(x,y,s,amp)=>at(x,y,s,0,()=>{poly([[-60,-120],[-40,-168],[-10,-134]],'#c77b4a',7);poly([[60,-120],[40,-168],[10,-134]],'#c77b4a',7);el(0,-70,78,88,'#c77b4a',8);el(0,-40,48,54,'#ffe3bd',0);poly([[-74,-20],[0,-6],[74,-20],[84,60],[-84,60]],'#fff',8);g.beginPath();g.moveTo(0,-6);g.lineTo(0,60);ink(0,6);for(const d of[-1,1]){el(d*32,-92,30,30,'#fff',7);el(d*32+4*sin(T.t),-92,12,12,INK,0);el(d*32,-92,34,34,0,5,0,'#3f5bff')}poly([[-12,-68],[12,-68],[0,-44+amp*14]],'#ffb02e',6)});
SCENES.konjunktiv=()=>{const t=T.t;
 cam({0:[580,360,1.05],1:[690,360,1.05],2:[580,360,1.06],3:[640,360,1],4:[640,358,1.02],7:[620,358,1.03],8:[650,360,1.04],9:[640,358,1.02],10:[590,360,1.06],11:[640,358,1.03],12:[590,370,1.08],13:[640,360,1.01]});
 g.fillStyle='#12807c';g.fillRect(-300,-300,1900,1400);g.fillStyle='#0f736f';for(let i=0;i<12;i++)g.fillRect(-300+i*180,-300,90,1000);
 for(let i=0;i<5;i++){rr(-60+i*330,-40,46,120+i%2*60,8,'#ff8f3f',7);el(-37+i*330,96+i%2*60,34,20,'#ffd02e',7)}
 g.fillStyle='#f3d7a6';g.fillRect(-300,640,1900,400);g.fillStyle=INK;g.fillRect(-300,636,1900,8);for(let i=0;i<14;i++)if(i%2){g.fillStyle='#e6c288';g.fillRect(-200+i*130,644,130,200)}
 const m=T.is(4,9)&&T.cur!==8;
 // Fernseher mit Expertin
 const tv=T.cur<4?1:gone(4,0);if(tv>0)at(640,300,tv,0,()=>{g.beginPath();g.moveTo(-50,-150);g.lineTo(-100,-236);g.moveTo(50,-150);g.lineTo(100,-236);ink(0,9);rr(-230,-160,460,330,34,'#e2263f',9);rr(-200,-132,400,270,24,'#bfe3ff',8);clip(()=>g.roundRect(-196,-128,392,262,20),()=>{rays(0,0,'#fff',.4);owl(0,72,1.05,T.is(0)?Math.abs(sin(t*11)):0);rr(-200,84,400,54,0,'#1c1838',0);txt('EXPERTIN',0,112,36,{c:'#fff'})});poly([[-120,170],[-150,336],[-120,336],[-90,170]],'#1c1838',0);poly([[120,170],[150,336],[120,336],[90,170]],'#1c1838',0)});
 say(['„Das Problem IST lösbar!“'],400,84,44,pop(0,.25)*gone(1,.5),{fill:'#ffd9d9',tail:-1});
 say(['Stimmt das?'],900,90,54,pop(1,.1)*gone(2),{fill:'#fffdf4',tail:1});say(['Hat SIE gesagt!'],430,90,54,pop(2,.4)*gone(3),{fill:'#ffd02e',tail:-1});
 card(640,86,640,140,pop(3,.1)*gone(4,0),{},()=>{txt('Konjunktiv I',0,-30,60,{c:'#e2263f'});txt('= nicht meine Worte',0,34,44)});
 // Maschine
 const Mx=640,My=330;if(m||T.is(4,9)){const sh=(T.is(4)&&T.k(4,.12,.8)>0&&T.k(4,.12,.8)<1)||(T.is(6)&&Math.floor(T.k(6,0,99)*0)===0&&((t*1.2)%1<.35))?sin(t*60)*5:0;
  const show=T.cur<8;if(show)at(Mx+sh,My,pop(4,0),0,()=>{poly([[-150,-150],[-110,-210],[110,-210],[150,-150]],'#ff8f3f',9);rr(-190,-150,380,330,30,'#ffd02e',9);rr(-160,-118,320,74,14,'#1c1838',0);txt('KONJUNKTOR',0,-78,44,{c:'#7ff0d4'});el(-90,0,36,36,'#fff',8);el(90,0,36,36,'#fff',8);for(const d of[-90,90]){g.beginPath();g.moveTo(d,0);g.lineTo(d+24*cos(t*6*(d>0?1:-1)),24*sin(t*6*(d>0?1:-1)));ink(0,8,'#e2263f')}for(let i=0;i<5;i++)el(-80+i*40,74,12,12,Math.floor(t*5+i)%3?'#ff5a4d':'#fff',5);rr(-190,112,380,66,[0,0,30,30],'#eaa800',9);g.beginPath();g.moveTo(190,40);g.lineTo(244,40-50*cos(t*3));ink(0,14);el(244,40-50*cos(t*3),18,18,'#e2263f',7);poly([[-130,180],[-150,310],[-110,310],[-90,180]],'#1c1838',0);poly([[130,180],[150,310],[110,310],[90,180]],'#1c1838',0);for(let j=0;j<3;j++){const q=(t*.7+j/3)%1;g.globalAlpha=1-q;el(-60+j*60,-220-q*90,14+q*18,14+q*18,'#fff',0);g.globalAlpha=1}});
  const conv=(a,b,i,f0,f1,x0=300)=>{const p=T.k(i,f0,.55),q=T.k(i,f1,.45);if(p>0&&q<=0&&T.cur===i){const x=lerp(120,Mx,sm(p));at(x,My+60-60*sin(p*PI),1-.5*sm(p*1.6-.6),0,()=>card(0,0,230,96,1,{fill:'#fff'},()=>txt(a,0,3,58)))}if(q>0&&T.cur===i)card(lerp(Mx,930,out(q)),My-60,220,110,back(q),{fill:'#7ff0d4'},()=>txt(b,0,3,72))};
  conv('ist','sei',4,.02,.18);say(['„Sie betont, das Problem','SEI lösbar.“'],640,110,50,pop(4,.45)*gone(5,0),{fill:'#fffdf4'});
  if(T.is(5)){const c=T.k(5,.7,.4);card(640,110,440,140,pop(5,.05),{},()=>{txt('habe',-26,4,92);at(118+c*60,c*c*140,1,c*1.4,()=>txt('n',0,4,92,{c:'#e2263f'}))});const z=T.k(5,.5,.5);if(z>0)at(745,lerp(-30,46,sm(z)),1,0,()=>{const o=c<.5?.45*(1-c*2):0;for(const d of[-1,1])at(0,0,1,d*(.12+o),()=>{poly([[-7,0],[7,0],[2,70],[-2,70]],'#dfe5f2',6);el(d*-12,-26,18,22,0,9,0,'#e2263f')})})}
  if(T.is(6)){[['haben','habe',.0],['können','könne',.36],['werden','werde',.68]].forEach(([a,b,f],i)=>{const k=pop(6,f),q=T.k(6,f+.14,.3);card(300+i*340,110,310,130,k,{fill:q>0?'#7ff0d4':'#fff'},()=>txt(q>0?b:a,0,4,q>0?72:62))})}
  if(T.is(7)){card(640,110,620,150,pop(7,.05),{fill:'#fff'},()=>{txt('sein',-170,4,80);txt('→',0,2,70,{c:'#e2263f'});if(T.k(7,.5)>0)at(170,4,pop(7,.5),0,()=>txt('sei!',0,0,96,{c:'#e2263f'}))});at(965,226,pop(7,.72),.16,()=>{g.beginPath();for(let i=0;i<20;i++){const r=i%2?64:92,a=i/20*2*PI;g.lineTo(cos(a)*r*1.5,sin(a)*r*.8)}g.closePath();ink('#ff5a4d',7);txt('Ausnahme',0,3,36,{c:'#fff'})})}}
 if(T.is(8)){at(640,300,pop(8,.1),sin(t*4)*.05,()=>{poly([[0,-170],[190,150],[-190,150]],'#ffd02e',12);txt('!',0,40,230)})}
 if(T.is(9)){card(640,120,620,120,pop(9,0),{},()=>txt('sie haben',0,3,72));at(640,218,pop(9,.3),0,()=>txt('= klingt ganz normal',0,0,44,{c:'#fff'}));cross(900,110,.8,pop(9,.42));card(640,350,680,190,pop(9,.6),{fill:'#7ff0d4'},()=>{txt('sie hätten',0,-26,96,{c:'#c0142f'});txt('Konjunktiv II',0,56,44)});tick(940,300,.9,pop(9,.85))}
 if(T.is(10)){at(640,330,pop(10,.1),sin(t*3)*.06,()=>txt('?',0,0,380,{c:'#ffd02e',s:INK,sw:30}))}
 if(T.is(11)){card(640,290,700,330,pop(11,.02),{},()=>{lines(['„Das Problem','ist lösbar.“'],0,-50,82,{c:'#2a3fd0'});const k=pop(11,.55);at(0,100,k,0,()=>{rr(-150,-36,300,72,16,'#ffd02e',7);txt('(M3, Z. 12)',0,3,46)})})}
 if(T.cur>=12){rays(330,360,'#ffd02e',.35,.2);rr(180,560,300,120,10,'#8f6bff',9);txt('GENIE?',330,622,60,{c:'#fff'});say(['„Klecks sagt,','er SEI ein Genie!“'],820,190,58,pop(12,.08),{fill:'#fffdf4'});say(['Ob es stimmt?','Bleibt offen!'],720,400,50,pop(13,.45),{fill:'#ffd02e',rot:.04})}
 const up=sm(T.k(12,0,.35)),cr=T.k(13,.5,.6);
 klecks(lerp(200,330,up),lerp(676,556,up)-60*sin(up*PI),1.02-.12*up,{mood:key({0:'happy',1:'ok',2:'worry',3:'ok',4:'wow',5:'ok',6:'wow',7:'happy',8:'worry',9:'ok',10:'ok',11:'happy',12:'smug',13.5:'worry'}),r:key({0:'point',1:'down',2:'shrug',3:'down',4:'point',6:'cheer',7:'pointup',8:'down',10:'shrug',11:'down',12:'hip',13.5:'think'}),l:key({0:'hip',2:'shrug',3:'down',6:'cheer',7:'down',10:'shrug',12:'hip'}),look:T.cur>12?[.8,.3]:[.8,-.2],hat:T.cur>=12?()=>at(cr*70,-190+cr*cr*300,1,cr*2,()=>{poly([[-56,10],[-62,-56],[-28,-22],[0,-70],[28,-22],[62,-56],[56,10]],'#ffd02e',8);el(0,-6,8,8,'#e2263f',4)}):0});
 mika(1110,684,1,{flip:1,mood:key({0:'ok',1:'worry',2:'bored',3:'ok',4:'happy',7:'happy',8:'worry',9:'ok',11:'happy',12:'bored',13:'happy'}),r:key({0:'down',1:'hip',3:'pointup',4:'point',5:'pointup',7:'down',8:'up',9:'point',11:'pointup',12:'down',13:'open'}),l:key({0:'down',1:'hip',3:'down',12:'hip',13:'down'}),look:[.8,-.1]});
};
// ---------- 6 Diagramm ----------
SCENES.diagramm=()=>{const t=T.t;
 cam({0:[540,372,1.08],1:[650,360,1.02],2:[640,360,1],4:[640,360,1.02],7:[600,360,1.03],8:[640,360,1.01],9:[590,360,1.04],10:[650,360,1.02],12:[560,366,1.07]});
 g.fillStyle='#ff9ac2';g.fillRect(-300,-300,1900,1400);rays(640,420,'#ffb5d3',.8,.05);
 for(const s of[-1,1])for(let i=0;i<4;i++){const x=640+s*(690-i*62);g.beginPath();g.moveTo(x,-300);g.quadraticCurveTo(x-s*(26+6*sin(t+i)),300,x+s*14,660);g.lineTo(x+s*110,660);g.lineTo(x+s*110,-300);ink(i%2?'#b3164a':'#d11f58',7)}
 for(let i=0;i<9;i++){g.beginPath();g.arc(-100+i*185,-40,100,0,PI);ink(i%2?'#b3164a':'#d11f58',8)}
 g.fillStyle='#f2b15e';g.fillRect(-300,640,1900,400);g.fillStyle=INK;g.fillRect(-300,636,1900,8);for(let i=0;i<8;i++){g.beginPath();g.moveTo(-200+i*260,644);g.lineTo(-300+i*290,900);ink(0,5,'#d8923f')}
 // Balken mit Gesichtern
 const big=T.is(6)||T.is(10,11)?0:1,sh=lerp(1,0,sm(T.k(6,0,.4)))+lerp(0,1,sm(T.k(7,0,.4)))-sm(T.k(10,0,.4))+sm(T.k(12,0,.4));
 const B=[[490,220,'#7fd0ff','40 %','früher'],[660,330,'#ffd02e','60 %','heute'],[830,55,'#b9a3ff','10 %','nie']];
 if(sh>0)at(660,620,[1,sh],0,()=>{g.translate(-660,-620);const gr=out(T.k(0,-.1,.7));
  g.beginPath();g.moveTo(395,250);g.lineTo(395,622);g.lineTo(925,622);ink(0,9);
  B.forEach(([x,h,c,p,l],i)=>{const kk=T.k(0,i*.16,.5),hi=(T.is(4)&&((i===1&&T.k(4,.42)>0&&T.k(4,.62)<=0)||(i===2&&T.k(4,.62)>0&&T.k(4,.8)<=0)))||(T.is(5)&&((i===0&&T.k(5,.42)>0)||(i===1&&T.k(5,.72)>0)));const hh=h*back(kk)*(1+.02*sin(t*3+i))*(hi?1.05:1);if(kk<=0)return;
   const talk=T.cur===11?Math.abs(sin(t*10+i)):0;rr(x-62,620-hh,124,hh,[14,14,0,0],c,hi?12:8);if(h>100){eyes(x,620-hh+74,24,17,{mood:T.is(0,1)?'bored':T.cur===11?'happy':'ok',lid:c,look:[sin(t*.7+i)*.6,0]},i+4);mouth(x,620-hh+108,34,talk,T.is(0,1)?'bored':'ok')}else{eyes(x,620-hh+30,20,12,{mood:'ok',lid:c},i+4)}
   txt(p,x,620-hh-34,50,{s:'#fff'});txt(l,x,658,32,{c:INK,s:'#ffe9c9',sw:7})});
  if(T.is(5)&&T.k(5,.7)>0){const q=out(T.k(5,.7,.6));g.beginPath();g.moveTo(490,330);g.quadraticCurveTo(530,200,490+110*q,330-(330-222)*q-30*q);ink(0,20);g.beginPath();g.moveTo(490,330);g.quadraticCurveTo(530,200,490+110*q,330-(330-222)*q-30*q);ink(0,10,'#e2263f');if(q>.95)poly([[592,170],[622,192],[590,214]],'#e2263f',6)}
  if(T.is(7,9)){const q=out(T.k(7,.4,.5));if(q>0){g.setLineDash([16,12]);g.beginPath();g.moveTo(552,400);g.lineTo(552+180*q,400);ink(0,7);g.beginPath();g.moveTo(600,290);g.lineTo(600+150*q,290);ink(0,7);g.setLineDash([]);if(q>.9){g.beginPath();g.moveTo(752,296);g.lineTo(752,394);ink(0,12,'#e2263f');txt('+20',812,346,58,{c:'#e2263f',s:'#fff'})}}}});
 if(sh>0)at(650,214,1,0,()=>{g.globalAlpha=T.is(0)?1:0;txt('Jugendliche lesen digital',0,-50,38,{s:'#fff'});txt('(Beispielzahlen)',0,-10,28,{s:'#fff',sw:7});g.globalAlpha=1});
 const st=(n,a,i,j,c)=>{const k=pop(i,.03)*gone(j,0);if(k>0){card(660,100,560,130,k,{},()=>lines(a,30,0,46));badge(n,390,60,k,c)}};
 st('1',['Was zeigt die Grafik?'],2,3,'#e2263f');st('2',['Was fällt auf?'],4,5,'#3f5bff');st('3',['Vergleichen!'],5,5.99>T.cur?6:6,'#12807c');
 say(['Nur Zahlen … und?'],700,130,56,pop(1,.1)*gone(2,0),{tail:1});
 say(['„Die Grafik stellt dar, wie viele','Jugendliche digital lesen.“'],650,120,44,pop(3,.02)*gone(4,0),{tail:-1});
 if(T.is(6)){[['50 %','die Hälfte',.5,'#ffd02e'],['10 %','jeder Zehnte',.1,'#b9a3ff']].forEach(([a,b,f,c],i)=>{const k=pop(6,.28+i*.36);at(450+i*340,300,k,0,()=>{el(8,10,130,130,'rgba(28,24,56,.25)',0);el(0,0,130,130,'#fff',9);g.beginPath();g.moveTo(0,0);g.arc(0,0,130,-PI/2,-PI/2+2*PI*f*out(T.k(6,.3+i*.36,.8)));g.closePath();ink(c,9);txt(a,0,f<.2?40:0,58,{s:'#fff'});txt('= '+b,0,186,44,{s:'#fff'})})})}
 say(['„20 Prozent mehr!“'],640,130,60,pop(7,.45)*gone(8,.05),{fill:'#ffd9d9',tail:-1});cross(900,130,.9,pop(8,.05)*gone(8,.3));
 card(660,130,680,150,pop(8,.3)*gone(10,0),{fill:'#e9fbe0'},()=>{txt('20 Prozentpunkte',0,-22,64);txt('Abstand zwischen zwei Prozentwerten',0,42,32)});tick(960,80,.7,pop(8,.55)*gone(10,0));
 if(T.is(10))card(640,300,560,400,pop(10,.02),{},()=>{txt('Quelle',0,-140,64,{c:'#e2263f'});['Wer hat gefragt?','Wann?','Wie viele Leute?'].forEach((s,i)=>{const k=pop(10,.48+i*.15);txt(s,-200,-56+i*84,48,{a:'left'});tick(-236,-58+i*84,.36,k)})});
 if(T.is(11))['Zeigen','Auffallen','Vergleichen','Belegen'].forEach((s,i)=>card(640,130+i*122,430,100,pop(11,i*.12),{fill:['#ffd02e','#7fd0ff','#b9a3ff','#ff8f3f'][i]},()=>txt(s,0,3,56)));
 say(['100 %!'],350,190,76,pop(12,.45),{fill:'#ffd02e',tail:-1});
 klecks(200,676,1.02,{mood:key({0:'smug',1:'worry',2:'ok',3:'happy',4:'ok',6:'wow',7:'happy',8:'wow',9:'smug',10:'ok',12:'happy'}),r:key({0:'point',1:'down',3:'point',4:'think',6:'down',7:'cheer',8:'down',9:'pointup',10:'down',12:'cheer'}),l:key({0:'hip',1:'down',7:'cheer',8:'down',9:'hip',12:'cheer'}),look:[.8,-.2]});
 mika(1110,684,1,{flip:1,mood:key({0:'ok',1:'bored',2:'ok',3:'happy',4:'ok',8:'mad',8.5:'happy',9:'bored',10:'happy'}),r:key({0:'down',1:'hip',2:'pointup',4:'point',6:'open',7:'down',8:'up',8.5:'point',9:'down',10:'pointup',11:'cheer',12:'down'}),l:key({0:'down',1:'hip',2:'down',11:'cheer',12:'hip'}),look:[.8,-.1]});
 burst(9,.4,200,300,['#ffd02e','#fff'],14,180);burst(12,.6,640,200,['#ffd02e','#fff','#3f5bff','#7fd0ff'],24,330);
};
