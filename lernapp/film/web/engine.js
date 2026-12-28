// Kleine 2D-Cartoon-Engine: alles ist eine reine Funktion der Zeit.
const W=1280,H=720,INK='#1c1838',PI=Math.PI,sin=Math.sin,cos=Math.cos;
const cv=document.getElementById('c');cv.width=W;cv.height=H;let g=cv.getContext('2d');
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,k)=>a+(b-a)*k;
const sm=x=>{x=clamp(x);return x*x*x*(x*(6*x-15)+10)},out=x=>1-(1-clamp(x))**3;
const back=x=>{x=clamp(x);return 1+2.4*(x-1)**3+1.4*(x-1)**2};
const rnd=n=>{const s=sin(n*127.1+3.7)*43758.5453;return s-Math.floor(s)};
const at=(x,y,s,r,f)=>{g.save();g.translate(x,y);if(r)g.rotate(r);if(typeof s==='number')g.scale(s,s);else g.scale(s[0],s[1]);f();g.restore()};
const path=f=>{g.beginPath();f()};
function ink(fill,w=7,col=INK){if(fill){g.fillStyle=fill;g.fill()}if(w){g.lineWidth=w;g.strokeStyle=col;g.lineJoin=g.lineCap='round';g.stroke()}}
const rr=(x,y,w,h,r,fill,lw=7,col)=>{g.beginPath();g.roundRect(x,y,w,h,r);ink(fill,lw,col)};
const el=(x,y,a,b,fill,lw=7,r=0,col)=>{g.beginPath();g.ellipse(x,y,a,b,r,0,2*PI);ink(fill,lw,col)};
const poly=(p,fill,lw=7,close=1,col)=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));if(close)g.closePath();ink(fill,lw,col)};
const clip=(f,d)=>{g.save();g.beginPath();f();g.clip();d();g.restore()};
function txt(s,x,y,size=48,o={}){g.font=`${o.w||800} ${size}px ${o.f||'Grand'}`;g.textAlign=o.a||'center';g.textBaseline='middle';
 if(o.s){g.lineWidth=o.sw||size*.22;g.strokeStyle=o.s;g.lineJoin='round';g.strokeText(s,x,y)}g.fillStyle=o.c||INK;g.fillText(s,x,y)}
const lines=(a,x,y,size,o={},lh=1.2)=>a.forEach((s,i)=>txt(s,x,y+(i-(a.length-1)/2)*size*lh,size,o));
const lin=(x0,y0,x1,y1,...c)=>{const l=g.createLinearGradient(x0,y0,x1,y1);c.forEach((k,i)=>l.addColorStop(i/(c.length-1),k));return l};
const shadow=(x,y,a,b=a*.22,al=.22)=>{g.fillStyle=`rgba(28,24,56,${al})`;g.beginPath();g.ellipse(x,y,a,b,0,0,2*PI);g.fill()};
// Zeitachse
let T;const mkT=(D,t)=>{const s=D.lines.map(l=>l.s),e=D.lines.map(l=>l.e);let cur=0;s.forEach((v,i)=>{if(t>=v-.12)cur=i});
 const on=t>=s[cur]&&t<=e[cur],amp=(D.env[Math.round(t*30)]||0);
 return{t,s,e,cur,dur:D.dur,who:D.lines[cur].w,amp:w=>on&&D.lines[cur].w===w?amp:0,at:(i,f=0)=>s[i]+(e[i]-s[i])*f,
  k:(i,f=0,d=.5)=>clamp((t-(s[i]+(e[i]-s[i])*f))/d),is:(a,b=a)=>cur>=a&&cur<=b}};
const REC=new Set();const pop=(i,f=0,d=.42)=>{REC.add('pop:'+i+':'+f);const k=T.k(i,f,d);return k<=0?0:back(k)};
const gone=(i,f=0,d=.3)=>1-out(T.k(i,f,d));
// Werte je Zeile mit weichem Übergang
function key(map,d=.4){const ks=Object.keys(map).map(Number).sort((a,b)=>a-b);let v=map[ks[0]];
 for(const k of ks){const i=Math.floor(k),q=sm(T.k(i,k-i,d));if(q<=0)break;v=Array.isArray(v)?v.map((a,j)=>lerp(a,map[k][j],q)):typeof v==='number'?lerp(v,map[k],q):q>.4?map[k]:v}return v}
function cam(map,d=1){const[x,y,z]=key(map,d);g.translate(W/2,H/2);const b=1+.012*sin(T.t*.5);g.scale(z*b,z*b);g.translate(-x+6*sin(T.t*.37),-y+4*sin(T.t*.51))}
// Gliedmaße
function limb(x0,y0,x1,y1,bend,w,col){const mx=(x0+x1)/2,my=(y0+y1)/2,dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1;
 for(const[c,q]of[[INK,w+11],[col,w]]){g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo(mx-dy/L*bend,my+dx/L*bend,x1,y1);g.lineWidth=q;g.strokeStyle=c;g.lineCap='round';g.stroke()}}
const POSE={down:[14,92],hip:[26,46],up:[46,-96],wave:[62,-84],point:[104,-26],pointup:[78,-80],think:[-18,-34],open:[80,22],hold:[52,34],fwd:[86,4],cheer:[52,-112],shrug:[72,-14]};
const blink=s=>{const p=(T.t+s*1.7)%3.7;return p<.13?1-Math.abs(p-.065)/.065:0};
function eyes(x,y,gap,r,o,seed){const b=blink(seed),mood=o.mood||'ok';const[lx,ly]=o.look||[0,0];
 for(const d of[-1,1]){const cx=x+d*gap;if(mood==='happy'){g.beginPath();g.arc(cx,y+r*.35,r*.72,PI*1.08,PI*1.92);ink(0,7);continue}
  const ry=r*1.12*(1-b*.94)*(mood==='wow'?1.14:1);el(cx,y,r,Math.max(2,ry),'#fff',6);
  if(b<.55){const pr=r*(mood==='wow'?.34:.5);clip(()=>g.ellipse(cx,y,r-2,Math.max(1,ry-2),0,0,2*PI),()=>{el(cx+lx*r*.42,y+ly*r*.42,pr,pr,INK,0);el(cx+lx*r*.42-pr*.3,y+ly*r*.42-pr*.35,pr*.32,pr*.32,'#fff',0);
   if(mood==='bored'||mood==='smug'){g.fillStyle=o.lid;g.fillRect(cx-r,y-r*1.3,r*2,r*1.15);g.fillStyle=INK;g.fillRect(cx-r,y-r*.2,r*2,6)}})}
  const by=y-r*1.5-(mood==='wow'?9:0),ti={mad:-.42,sad:.4,worry:.4,smug:d*.24}[mood]||0;
  at(cx,by,1,d*ti,()=>{g.beginPath();g.moveTo(-r*.7,3);g.quadraticCurveTo(0,mood==='mad'?4:-5,r*.7,3);ink(0,7)})}}
function mouth(x,y,w,amp,mood){const a=clamp(amp*1.5);if(a>.1){const h=8+a*w*.62;g.beginPath();g.moveTo(x-w*.5,y);g.quadraticCurveTo(x,y-5,x+w*.5,y);g.quadraticCurveTo(x+w*.42,y+h,x,y+h);g.quadraticCurveTo(x-w*.42,y+h,x-w*.5,y);ink('#6b1238',6);
  clip(()=>g.ellipse(x,y+h*.4,w*.42,h*.6,0,0,2*PI),()=>el(x,y+h,w*.32,h*.42,'#ff6b81',0));return}
 g.beginPath();if(mood==='sad'||mood==='worry'){g.arc(x,y+w*.45,w*.4,PI*1.2,PI*1.8)}else if(mood==='bored'||mood==='mad'){g.moveTo(x-w*.35,y+5);g.lineTo(x+w*.35,y+5)}
 else if(mood==='wow'){g.ellipse(x,y+9,w*.17,w*.22,0,0,2*PI);ink('#6b1238',6);return}else{g.arc(x,y-w*.3,w*.55,PI*.2,PI*.8)}ink(0,7)}
// Klecks: ein lebendiger Tintenklecks. Füße bei y=0, ca. 260 hoch
function klecks(x,y,s,o={}){const t=T.t,a=T.amp('K')*(o.mute?0:1),br=sin(t*3.1)*.016,hop=a*9;
 at(x,y,[s*(o.flip?-1:1),s],o.rot||0,()=>{if(!o.air)shadow(0,4,96);
  const B='#3f5bff',D='#2a3fd0',Lp=POSE[o.l||'down'],Rp=POSE[o.r||'down'],w1=sin(t*2.3)*3,wv=(o.r==='wave'||o.r==='cheer')?sin(t*11)*13:0;
  if(!o.noleg){const k=o.kick?sin(t*9)*16:0;limb(-34,-58,-40+k,-12,4,15,D);limb(34,-58,40-k,-12,-4,15,D);el(-48+k,-9,29,15,'#ff5a4d',6);el(48-k,-9,29,15,'#ff5a4d',6)}
  at(0,-52-hop*.4,[1-br-a*.03,1+br+a*.05],(o.lean||0)+a*.03*sin(t*13),()=>{
   limb(-70,-58,-70-Lp[0],-58+Lp[1]+w1,14,14,B);
   g.beginPath();const n=16,P=[];for(let i=0;i<n;i++){const q=i/n*2*PI-PI/2,bump=(i%2?1:.93)*(1+.018*sin(t*2.6+i*1.9)),top=i===0?1.42:1;P.push([cos(q)*96*bump,-88+sin(q)*93*bump*top])}
   for(let i=0;i<n;i++){const p=P[i],q=P[(i+1)%n],m=[(p[0]+q[0])/2,(p[1]+q[1])/2];i?g.quadraticCurveTo(p[0],p[1],m[0],m[1]):g.moveTo(m[0],m[1])}{const p=P[0],q=P[1];g.quadraticCurveTo(p[0],p[1],(p[0]+q[0])/2,(p[1]+q[1])/2)}g.closePath();
   ink(B,8);g.save();g.clip();el(26,-20,120,62,D,0);el(-10,-104,100,96,B,0);el(-50,-148,15,25,'#8fa3ff',0,.6);el(-66,-112,7,10,'#8fa3ff',0,.4);g.restore();
   el(-56,-62,14,8,'#ff8fb0',0);el(56,-62,14,8,'#ff8fb0',0);
   eyes(0,-104,32,25,{...o,lid:B},1);mouth(0,-62,50,a,o.mood);if(o.hat)o.hat();
   limb(70,-58,70+Rp[0]+wv,-58+Rp[1]-w1,-14,14,B);el(-70-Lp[0],-58+Lp[1]+w1,15,15,'#fff',6);el(70+Rp[0]+wv,-58+Rp[1]-w1,15,15,'#fff',6);
   if(o.item)at(70+Rp[0]+wv,-58+Rp[1]-w1,1,0,o.item)})})}
// Mika: Schülerin, Bohnenkopf, Brille, Hoodie. Füße bei y=0, ca. 390 hoch
function mika(x,y,s,o={}){const t=T.t,a=T.amp('M'),br=sin(t*2.4+1)*.008;
 at(x,y,[s*(o.flip?-1:1),s],0,()=>{shadow(0,4,84);const Sk='#c98a5e',Hd='#ffd02e',Hs='#eaa800',Hr='#34204a',Lp=POSE[o.l||'down'],Rp=POSE[o.r||'down'],wv=o.r==='wave'?sin(t*10)*14:0,b=a*10;
  limb(-24,-112,-26,-18,2,25,'#2d7f8c');limb(24,-112,26,-18,-2,25,'#2d7f8c');el(-34,-10,32,15,'#fff',6);el(34,-10,32,15,'#fff',6);
  at(0,-100,[1-br,1+br*2],(o.lean||0),()=>{limb(-50,-84,-50-Lp[0]*.92,-84+Lp[1]*.92,12,24,Hd);el(-50-Lp[0]*.92,-84+Lp[1]*.92,15,15,Sk,6);
   g.beginPath();g.moveTo(-50,8);g.quadraticCurveTo(-64,-60,-44,-104);g.quadraticCurveTo(0,-126,44,-104);g.quadraticCurveTo(64,-60,50,8);g.quadraticCurveTo(0,20,-50,8);ink(Hd,8);
   g.save();g.clip();el(52,-30,34,90,Hs,0);g.restore();rr(-27,-36,54,30,12,Hs,5);g.beginPath();g.moveTo(-13,-104);g.lineTo(-15,-74);g.moveTo(13,-104);g.lineTo(15,-78);ink(0,5,'#fff');
   at(0,-108-b*.35,1,(o.tilt||0)+a*.05*sin(t*9)+sin(t*1.3)*.015,()=>{
    el(0,-172,44,40,Hr,8);el(0,-84,90,84,Hr,8);el(0,-70,78,76,Sk,8);
    g.save();g.beginPath();g.ellipse(0,-70,74,72,0,0,2*PI);g.clip();el(46,-40,66,78,'#b87748',0);el(-10,-66,76,78,Sk,0);
    g.beginPath();g.moveTo(-90,-78);g.quadraticCurveTo(-62,-104,-10,-112);g.quadraticCurveTo(44,-112,90,-70);g.lineTo(90,-170);g.lineTo(-90,-170);ink(Hr,0);g.restore();
    el(-78,-62,10,15,Sk,6);el(78,-62,10,15,Sk,6);el(-48,-36,13,8,'#e8846a',0);el(48,-36,13,8,'#e8846a',0);
    eyes(0,-66,31,20,{...o,lid:Sk},2);for(const d of[-1,1])el(d*31,-66,28,28,0,6,0,'#e23c5a');g.beginPath();g.moveTo(-4,-68);g.lineTo(4,-68);ink(0,6,'#e23c5a');mouth(0,-27,36,a,o.mood)});
   limb(50,-84,50+Rp[0]*.92+wv,-84+Rp[1]*.92,-12,24,Hd);el(50+Rp[0]*.92+wv,-84+Rp[1]*.92,15,15,Sk,6);if(o.item)at(50+Rp[0]*.92+wv,-84+Rp[1]*.92,1,0,o.item)})})}
// Requisiten
function card(x,y,w,h,k,o={},f){if(k<=0)return;at(x,y,k,(o.rot||0)+sin(T.t*1.4+x)*.006,()=>{g.fillStyle='rgba(28,24,56,.25)';g.beginPath();g.roundRect(-w/2+9,-h/2+11,w,h,o.r??18);g.fill();rr(-w/2,-h/2,w,h,o.r??18,o.fill||'#fffdf4',7);f&&f()})}
const say=(a,x,y,size,k,o={})=>{g.font=`800 ${size}px Grand`;const w=Math.max(...a.map(s=>g.measureText(s).width))+size*1.3,h=a.length*size*1.22+size*.8;card(x,y,w,h,k,o,()=>{if(o.tail){poly([[o.tail*w*.2-20,h/2-4],[o.tail*w*.2+20,h/2-4],[o.tail*w*.3,h/2+36]],o.fill||'#fffdf4',7);g.fillStyle=o.fill||'#fffdf4';g.fillRect(o.tail*w*.2-17,h/2-12,34,9)}lines(a,0,3,size,{c:o.c},1.22)})};
function burst(i,f,x,y,cols,n=16,R=230){REC.add('burst:'+i+':'+f);const q=T.t-T.at(i,f);if(q<0||q>1.1)return;for(let j=0;j<n;j++){const an=j/n*2*PI+rnd(j)*.6,r=out(q/.7)*R*(.55+rnd(j+9)*.5);g.globalAlpha=clamp(1.5-q*1.5);at(x+cos(an)*r,y+sin(an)*r+q*q*190,1,q*7*(rnd(j)-.5),()=>rr(-9,-6,18,12,3,cols[j%cols.length],0))}g.globalAlpha=1}
const cross=(x,y,s,k,c='#ff4438')=>{if(k>0)at(x,y,s*k,-.08,()=>{for(const[q,w]of[[INK,46],[c,29]]){g.beginPath();g.moveTo(-50,-50);g.lineTo(50,50);g.moveTo(50,-50);g.lineTo(-50,50);ink(0,w,q)}})};
const tick=(x,y,s,k,c='#20c06a')=>{if(k>0)at(x,y,s*k,0,()=>{for(const[q,w]of[[INK,42],[c,25]]){g.beginPath();g.moveTo(-48,0);g.lineTo(-12,38);g.lineTo(54,-46);ink(0,w,q)}})};
const badge=(n,x,y,k,c='#ff5a4d')=>{if(k>0)at(x,y,k,-.1,()=>{el(5,7,46,46,'rgba(28,24,56,.3)',0);el(0,0,46,46,c,7);txt(n,0,4,56,{c:'#fff'})})};
function rays(x,y,c,al=.35,sp=.12){g.save();g.globalAlpha=al;g.fillStyle=c;for(let i=0;i<14;i++){const a=i/14*2*PI+T.t*sp;g.beginPath();g.moveTo(x,y);g.lineTo(x+cos(a)*1400,y+sin(a)*1400);g.lineTo(x+cos(a+.22)*1400,y+sin(a+.22)*1400);g.fill()}g.restore()}
const cloud=(x,y,s,c='#fff')=>at(x,y,s,0,()=>{g.fillStyle=c;for(const[a,b,r]of[[-70,8,38],[-26,-16,52],[34,-8,46],[78,12,32]]){g.beginPath();g.arc(a,b,r,0,2*PI);g.fill()}g.beginPath();g.roundRect(-106,4,214,42,21);g.fill()});
