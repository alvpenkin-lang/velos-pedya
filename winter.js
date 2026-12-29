(()=>{
const C=$('winter23'),D=$('festival'),U=$('iceUI'),K='vp-winter-23';
let ctx=C.getContext('2d',{alpha:false}),state='off',time=0,last=0,clock=0,audio,bus,R,skin=false;
let save={ranks:{},stock:{},cash:0,stage:1,own:[],equip:[],day:'',pack:false,wear:false,seen:false};
try{Object.assign(save,JSON.parse(localStorage.getItem(K)))}catch{}
const timedIds=[0,1,2,5,6,8],timed=i=>timedIds.includes(i);
save.seconds259??={};
const remaining=i=>save.seconds259[i]??120;
const expired=i=>timed(i)&&remaining(i)<=0;
const duration=i=>!timed(i)?'Навсегда':expired(i)?'Срок истёк':Math.ceil(remaining(i))+' с игры';
let dirty259=0;
function flush259(){if(!dirty259)return;try{localStorage.setItem(K,JSON.stringify(save));dirty259=0}catch{}}
window.addEventListener('pagehide',flush259);
document.addEventListener('visibilitychange',flush259);
function tick259(a,dt){
 let changed=false;
 for(const i of timedIds){
  if(!a.timed259?.includes(i)||expired(i))continue;
  changed=true;
  save.seconds259[i]=Math.max(0,remaining(i)-dt);
  if(remaining(i)<1e-7){
   save.seconds259[i]=0;save.equip=save.equip.filter(k=>k!==i);
   if(i===1)a.shield=Math.max(0,a.shield-(a.snow259||0));
   if(i===2)a.fly=0;if(i===0)a.fast=0;if(i===6)a.twice=0;
   dirty259=10
  }
 }
 if(changed&&(dirty259+=dt)>=1)flush259()
}
function init259(a,list){
 a.timed259=save.equip.filter(i=>timed(i)&&list.includes(i));
 a.snow259=a.timed259.includes(1)?Math.max(0,a.shield-shieldStart(list.filter((_,j)=>j!==list.indexOf(1)))):0
}
function absorb259(a){if(a.snow259>0)a.snow259--;a.shield--}
save.log240??={flakes:0,rises:0,packs:0,wins:Array.from({length:Math.max(0,save.stage-1)},(_,i)=>i+1)};
// Both the balance and the paid achievement IDs live in the same saved record.
const collectionPrize242=10000000;
const rewards242=[100,2500,150,300,5000,15000,500,150,250,500,750,1000,1500,2500,5000,10000,25000,30000];
save.paid242??={};
// The 18 original goals keep their collection prize. Roof medals are a separate series.
const roofMedals246=[
 {id:'roof1',name:'Невидимка',wins:1,reward:1000,metal:'#66e7da',edge:'#147784',ribbon:'#27c2be'},
 {id:'roof3',name:'Трижды хитрец',wins:3,reward:3000,metal:'#d7b7ff',edge:'#7546cf',ribbon:'#ae87fa'},
 {id:'roof5',name:'Легенда крыш',wins:5,reward:5000,metal:'#ffda59',edge:'#c86a13',ribbon:'#ffa546'}
];
if(!Number.isSafeInteger(save.roofWins246)||save.roofWins246<0)save.roofWins246=0;
const roofPrize246=10000;
function creditRoof246(){
 const n=++save.roofWins246;
 save.cash+=roofPrize246;
 const medal=roofMedals246.find(m=>m.wins===n);
 if(!medal||save.paid242[medal.id])return null;
 save.paid242[medal.id]=medal.reward;
 save.cash+=medal.reward;
 return medal
}
let news242='';
function credit242(){
 let total=0,first='',count=0;
 const entries=medals240();
 entries.forEach(([name,,n,target],i)=>{
  const id=i<7?['first','storm','rise','upgrade','max','all','pack'][i]:'boss'+(i-6);
  if(n<target||save.paid242[id])return;
  save.paid242[id]=rewards242[i];total+=rewards242[i];first=name;count++
 });
 if(!save.complete242 && entries.length===18 && entries.every(([, ,n,target])=>n>=target)){
  save.complete242=true;total+=collectionPrize242;count=1;first='Все 18!'
 }
 for(const [id,name,,v,t,bonus] of goals247(catalogue247())){
  if(v<t||save.paid242[id])continue;
  save.paid242[id]=bonus;total+=bonus;first=name;count++
 }
 if(total){save.cash+=total;news242=(count===1?first:'За достижения')+'  +'+num(total)+' ❄'}
 return total
}
function persist(){
 const extra=credit242();
 try{localStorage.setItem(K,JSON.stringify(save))}catch{alert('Не удалось сохранить прогресс в браузере');return extra}
 if(syncWinter247())news242=[news242,'Хозяин зимы! +1 000 000 очков в обычной игре'].filter(Boolean).join(' · ')
 return extra
}
function rewardText242(){const note=news242;news242='';return note}
const gold='#ffdc78',white='#faffff',navy='#09224c',red='#ee324c',mint='#72ffd7',ice='#9deaff',sin=Math.sin,cos=Math.cos,cl=x=>Math.min(1,Math.max(0,x)),smooth=x=>cl(x)**2*(3-2*cl(x));
function rect(x,y,w,h,c,r=0){ctx.fillStyle=c;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill()}
function dot(x,y,r,c){ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()}
function tri(c,...p){ctx.fillStyle=c;ctx.beginPath();for(let i=0;i<p.length;i+=2)ctx.lineTo(p[i],p[i+1]);ctx.closePath();ctx.fill()}
function txt(s,x,y,n,c=white){ctx.textAlign='center';ctx.fillStyle=c;ctx.font='900 '+n+'px sans-serif';ctx.fillText(s,x,y,374)}
function at(x,y,z,f){ctx.save();ctx.translate(x,y);ctx.scale(z,z);f();ctx.restore()}
function grad(y,h,...cols){let g=ctx.createLinearGradient(0,y,0,y+h);cols.forEach((c,i)=>g.addColorStop(i/(cols.length-1),c));return g}
function star(x,y,r,c){at(x,y,r,()=>{ctx.beginPath();for(let i=0;i<10;i++){let a=i*Math.PI/5,b=i%2?.44:1;ctx.lineTo(sin(a)*b,-cos(a)*b)}ctx.fillStyle=c;ctx.fill()})}
function tree(x,y,z,lit=false){at(x,y,z,()=>{
rect(-7,-30,14,30,'#53364b');for(let i=0;i<4;i++){
let w=65-i*11,b=-15-i*35;
tri(i%2?'#046064':'#094959',-w,b,0,b-82,w,b);
tri('#d4faff',-w,b,0,b-82,w,b,w*.45,b-16,0,b-10,-w*.5,b-21);
if(lit)for(let j=-3;j<=3;j++){let c=[gold,red,mint,'#ff93dc'][i+j+4&3];ctx.shadowColor=c;ctx.shadowBlur=4+3*sin(clock*4+j);dot(j*w/5,b-24-j*j*1.5,4+sin(clock*4+i+j),c);ctx.shadowBlur=0}
}if(lit){ctx.shadowColor=gold;ctx.shadowBlur=22;star(0,-200,18,gold);ctx.shadowBlur=0;for(let i=-1;i<2;i++){rect(i*34-15,-23,30,27,[red,'#8858cb','#00aa98'][i+1],4);rect(i*34-3,-23,6,27,gold)}}
})}
function garland(x,y,w,n,drop){
 for(let i=0;i<=n;i++){
 const a=x+w*i/n,b=y+drop*Math.abs(sin(i*Math.PI*2/n)),c=[gold,'#ff7279',mint,'#ffe9aa'][i%4];
 dot(a,b,4,'#15423b');if(i%2===0){dot(a,b+4,3,c);dot(a-1,b+3,1,white)}
 }}
function lodge(s){
 const ink='#35192d',wood='#80322a',honey='#ffa947',cream='#ffebad';
 function oval(x,y,a,b,c){
  ctx.beginPath();ctx.ellipse(x,y,a,b,0,0,Math.PI*2);ctx.fillStyle=c;ctx.fill()
 }
 // Cache the carved wood, distant moonlit village, slate hearth and woven rug.
 if(!lodge.art){
  const old=ctx,canvas=document.createElement('canvas');
  canvas.width=780;canvas.height=1360;
  try{
   ctx=canvas.getContext('2d');ctx.scale(2,2);ctx.lineCap=ctx.lineJoin='round';
   const {path,line,box}=trafficPen(ctx);
   rect(0,0,390,462,grad(0,460,'#371b31','#9d462c','#e48944','#7e3332'));
   for(let i=0;i<15;i++){
    let y=i*31;
    rect(0,y,390,31,grad(y,31,'#3d182893','#ffe69440','#a4433309','#1a0b2491'),5);
    line(0,y+3,390,y+3,'#ffca8355',1.2);
    for(let j=0;j<3;j++){
     let x=(i*53+j*137)%460-80;
     path([[x,y+13],[x+25,y+8,x+28,y+21,x+87,y+12]],null,'#5218294d',1.2);
     if(j===1){oval(x+44,y+16,9,3,'#42112643');oval(x+43,y+15,6,1,'#f7b66c47')}
    }
   }
   for(let x of [-4,181,375]){
    box(x,0,18,459,4,'#5e2326',ink,2);rect(x+3,0,4,458,'#ff9e4b55')
   }
   for(let y of [5,153,438]){
    box(-4,y,400,20,3,grad(y,20,'#de7536','#96452b','#3b1829'),ink,2);
    for(let x=7;x<390;x+=47){dot(x,y+10,2.8,ink);dot(x-.4,y+9.5,1.8,honey)}
   }
   // Front step and the view beyond the open door.
   rect(0,193,91,265,grad(193,265,'#17264d','#2b72aa','#86daf7','#dbf5ff'));
   cityPine(ctx,8,452,1.54);cityPine(ctx,65,459,1.38);
   for(let i=0;i<28;i++)dot(4+i*23%83,210+i*41%225,1.2,'#edfbff');
   // Wide casement with a cold-blue alpine village and a leaded star.
   box(86,179,102,137,7,'#6d2f2c',ink,2.4);
   box(90,182,94,130,4,'#f6ab54','#421a2c',1.6);
   rect(94,186,86,118,grad(186,118,'#151e52','#456ac1','#c6ddf9'),3);
   ctx.save();ctx.beginPath();ctx.roundRect(94,186,86,118,3);ctx.clip();
   cityGlow(ctx,155,212,37,'#fff4b4');dot(155,212,12,'#fff3bb');dot(153,209,8,'#fff9d7');
   dot(160,216,2.5,'#ffe7a9');dot(150,209,1.6,'#ffebaa');
   for(let i=0;i<4;i++){
    let x=93+i*27,y=[233,222,246,230][i];
    tri('#2b438e',x-40,286,x,y,x+42,286);
    tri('#8bb5ee',x,y,x+8,y+26,x+19,y+36,x+42,286);
    tri('#daefff',x-15,y+20,x,y,x+16,y+21,x+4,y+11,x,y+16,x-3,y+9)
   }
   path([[90,279],[109,260,128,273],[151,261,185,255],[187,313],[90,313]],'#a2c9ee');
   for(let j=0;j<3;j++){
    const x=107+j*24,y=272-j*4;
    box(x-8,y,17,12,1,'#593654',ink,1);
    ribbon('#384178',5,x-11,y+1,x,y-7,x+11,y+1);ribbon('#e6faff',3.5,x-11,y-1,x,y-9,x+11,y-1);
    for(let u of [-4,4]){cityGlow(ctx,x+u,y+4,6,'#ffbf52');rect(x+u-1.6,y+2,3,4,'#fffac7')}
   }
   cityPine(ctx,101,303,.5);cityPine(ctx,178,304,.61);
   path([[92,298],[114,277,136,293],[153,284,190,287],[186,312],[91,312]],'#e9ffff');
   tri('#b5ecff28',95,229,125,186,136,186,95,251);
   tri('#c7efff24',143,260,178,205,178,225,143,280);
   ctx.restore();
   for(const [x,y,w,h] of [[134,184,6,123],[93,238,90,6]]){
    box(x,y,w,h,1,'#89372a',ink,1.4);line(x+1,y+1,x+w-1,y+1,honey,1.1)
   }
   for(let sign of [-1,1])at(137+43*sign,184,1,()=>{
    ctx.scale(-sign,1);
    path([[-4,1],[22,-1],[18,32,4,62],[12,82,13,116],[9,122,-4,119]],grad(0,120,'#ff7255','#990e34','#ca1837','#ff6441'),ink,1.6);
    path([[14,3],[11,37,2,61],[9,96,6,117]],null,'#ffd79180',2.2);
    ribbon(gold,4,-3,64,4,63,7,62);dot(6,67,2.8,gold)
   });
   // Mortared stones and mantel. The fire itself is animated on top.
   box(89,315,98,143,4,'#512936',ink,2);
   for(let row=0;row<8;row++){
    let y=318+row*17;
    for(let j=0;j<5;j++){
     let start=91+j*25-(row%2?13:0),x=Math.max(91,start),w=Math.min(start+24,185)-x;
     if(w<4)continue;
     let c=['#965240','#b36f49','#996061','#b17055'][(j*7+row*3)%4];
     box(x,y,w,15,3,grad(y,15,'#eaa363',c,'#673344'),'#492039',.9);
     line(x+2,y+2,x+w-3,y+2,'#ffd19c6e',1)
    }
   }
   const arch=[[103,448],[103,389],[103,348,137,348],[172,348,172,389],[172,448]];
   path(arch,grad(350,98,'#180f28','#421527','#961f17'),ink,4.4);
   for(let i=0;i<9;i++){
    const a=Math.PI+(i+.5)*Math.PI/9;
    at(137.5+37*cos(a),385+37*sin(a),1,()=>{
     ctx.rotate(a+Math.PI*.5);
     path([[-7,-5],[7,-5],[5,6],[-5,6]],grad(-5,11,'#d6946a','#a45949','#ffad5d'),ink,1.25)
    })
   }
   box(82,305,108,15,4,grad(305,15,'#ffd78f','#b94d29','#512230'),ink,2.1);
   rect(86,308,100,2,'#fff3af',1);box(94,446,88,12,3,wood,ink,2);rect(96,448,84,3,honey,1);
   for(let x of [99,168])at(x,319,.85,()=>{
    ctx.rotate(x>120?.1:-.08);
    path([[-7,0],[8,0],[8,16],[17,16,17,23],[16,30,3,30],[-9,30,-7,14]],grad(0,31,'#ff6348','#d61037','#9b1838'),ink,2.3);
    box(-10,-1,21,8,3,'#fffce1',ink,1.3);star(0,15,4.3,cream);line(12,19,12,26,cream,2)
   });
   box(109,291,24,13,2,'#48192a','#401825',1);
   for(let [x,w,c] of [[108,26,'#166252'],[109,21,'#ae142f']]){
    let y=x===108?298:291;
    rect(x,y,w,6,c,1);rect(x+3,y+1,w-4,3.5,cream,1)
   }
   for(let [x,h] of [[151,13],[162,19]]){
    box(x-3.5,304-h,7,h,2,'#f8c57a','#752a21',1.25);
    rect(x-3,305-h,2.1,h-2,cream);line(x,304-h,x,301-h,ink,1.3)
   }
   // Honey-oak planks and a broad oval rug with a woven diamond border.
   rect(0,459,390,221,grad(459,221,'#d37c42','#965034','#592839','#321b36'));
   for(let i=0;i<8;i++){
    const y=458+i*15+i*i*2.3;
    line(0,y,390,y,'#371529b0',2);line(0,y+2,390,y+2,'#ffc47559',1.3);
    for(let j=0;j<5;j++){
     let x=(i*151+j*101)%430-54;
     path([[x,y+10],[x+27,y+4,x+51,y+17,x+68,y+9]],null,'#e69f7744',1)
    }
   }
   for(let i=-5;i<=5;i++)line(195+i*49,459,195+i*107,680,'#351329ad',1.75);
   oval(195,549,187,68,'#270e279c');
   for(const [a,b,c] of [[186,68,ink],[184,66,'#d28a43'],[181,64,'#ffe3a1'],[175,61,'#8e2037'],[166,55,'#d9944b'],[162,53,'#ac253a'],[154,49,'#f7c675'],[151,47,'#8c213e'],[144,44,'#ab2940']])oval(195,542,a,b,c);
   for(let i=0;i<44;i++){
    const a=i*Math.PI/22,x=195+170*cos(a),y=542+58*sin(a);
    tri('#ffd681',x-5*sin(a),y+2*cos(a),x-4*cos(a),y-2*sin(a),x+5*sin(a),y-2*cos(a),x+4*cos(a),y+2*sin(a))
   }
   for(let j=-4;j<=4;j++){
    const x=195+j*26;
    star(x,568-j*j*.53,4.6,'#ffd482')
   }
   oval(195,539,72,20,'#852037');oval(195,539,68,18,'#c33a3e');
   for(let j=-2;j<3;j++){let x=195+22*j;tri('#efac59',x-8,539,x,530,x+8,539,x,548);dot(x,539,3.3,'#8b2937')}
  }finally{ctx=old}
  lodge.art=canvas
 }
 ctx.save();ctx.lineJoin=ctx.lineCap='round';
 ctx.drawImage(lodge.art,0,0,390,680);
 const {path,line,box}=trafficPen(ctx);
 const a=smooth(s/.85)*(1-smooth((s-1.45)/.9));
 // Drifting snow is clipped to the panes and sits behind both curtains.
 ctx.save();ctx.beginPath();
 for(let x of [102,141])for(let y of [187,245])ctx.rect(x,y,31,y===187?50:45);
 ctx.clip();
 for(let j=0;j<49;j++){
  let z=1+j%3*.35;
  dot(95+(j*57.21+9*sin(s+j)+11*s)%84,186+(j*41.7+s*14*z)%118,.78*z,'#f5ffffe0')
 }
 ctx.restore();
 const flicker=.51+.22*sin(8*s)+.16*sin(s*17+.5)+.11*cos(23*s);
 for(let [x,y] of [[151,290],[162,284]]){
  cityGlow(ctx,x,y-3,14+flicker*4,'#ffb023');
  path([[x,y+1],[x-3,y,x-4,y-4,x+2*sin(s*8+x),y-8],[x+3,y-4,x+4,y,x,y+1]],'#fff495');
  dot(x,y-1.6,1.45,white)
 }
 // The light spills down the boards behind the edge of the rug.
 cityGlow(ctx,137,423,73+14*flicker,'#fd6922');
 at(141,468,1,()=>{ctx.scale(1,.36);cityGlow(ctx,0,0,83+16*flicker,'#ffb043')});
 for(let i=0;i<5;i++){
  let x=135+sin(s*3+i)*3,w=15+11*sin(i*7+s*3);
  line(x-w,462+i*3.4,x+w,462+i*3.4,'#ffe79761',1.7)
 }
 for(let j=0;j<7;j++){
  const u=s*(8+j*.24)+j*2.3,x=113+8*j,h=28+17*sin(u)+5*cos(1.8*u)+18*sin(j*.55),dx=7*sin(u*.74);
  path([[x-10,437],[x-13,415,x+dx,423-h*.49,x+dx*.57,435-h],[x+dx+1,439-h*.75,x+13,414,x+9,437]],grad(435-h,h,'#f9311b','#ff8314','#ffdd35'));
  path([[x-7,438],[x-7,426,x+6*sin(u),440-h*.62],[x+8,427,x+7,438]],grad(414,24,'#ffd037','#fff995','#fffdeb'))
 }
 for(let i=0;i<11;i++){
  let u=(s*(.72+.068*i)+i*.247)%1;
  dot(113+i*4.3+4*sin(6*u+i),432-u*(42+17*sin(i)),1.55*(1-u)+.12,i%2?'#ffffa4':'#ff9829')
 }
 for(let [x,y,r] of [[125,437,-.23],[147,438,.21],[139,442,-.04]])at(x,y,1,()=>{
  ctx.rotate(r);box(-18,-4,36,8,4,grad(-4,8,'#d4591b','#61232a','#341431'),ink,1.25);
  dot(14,0,3.1,'#ff9542');dot(14,0,1.7,'#86321a');
  for(let i=0;i<4;i++)line(i*6-14,-2,i*6-12,.7,'#ff7c2e',.9)
 });
 ribbon(ink,3,104,440,108,446,165,446,171,439);
 for(let x=110;x<=167;x+=11)line(x,441,x+1,448,ink,2);
 // Carved door slides open on Pedya's existing cue.
 at(-98*a,193,1,()=>{
  box(-3,0,94,266,5,grad(0,265,'#dc783a','#8b3226','#582133'),ink,3.2);
  for(let j=0;j<5;j++)line(7+j*17,6,7+j*17,256,'#5f202994',1.4);
  for(let y of [15,233])box(1,y,83,10,2,'#753227',ink,1.6);
  dot(46,50,22,ink);dot(46,50,20,honey);dot(46,50,17,grad(33,34,'#052248','#497acf','#d4faff'));
  line(46,33,46,67,wood,3);line(29,50,63,50,wood,3);
  for(let x of [36,54])dot(x,x-2,1.6,white);
  box(74,117,10,24,4,'#381d29',ink,1.4);dot(77,123,5,honey);dot(76,121,2,cream)
 });
 if(a>.01){
  ctx.save();ctx.globalAlpha=a*.56;
  tri(grad(456,200,'#cdf3ff','#82c4ff61','#aefbff00'),0,458,87,458,256,655,0,655);
  for(let i=0;i<23;i++)dot((i*37+s*110)%121,250+(i*23+s*37)%196,1.2,white);
  ctx.restore()
 }
 spruce243(53,466,.79,s);
 // Satin ornaments, a loose pine rope and warm fairy lights.
 for(let i=0;i<=8;i++){
  const x=13+i*46,h=37+17*sin(i*4.2);
  at(x,0,1,()=>{
   ctx.rotate(.05*sin(2*s+i));line(0,0,0,h,gold,1);
   box(-3.5,h-7,7,7,1,honey,ink,1);
   dot(0,h+7,10.3,ink);dot(0,h+7,9.2,grad(h-2,19,...(i%2?['#ff998d','#e51332','#821330']:['#fff294','#ffad25','#bf4216'])));
   dot(-3,h+3,2.1,cream);star(2,h+9,3.7,'#ffedb0')
  })
 }
 for(let j=0;j<4;j++){
  let x=j*98;
  for(let [c,w] of [['#191c27',9],['#106044',6],['#489564',2]])path([[x,152],[x+49,187,x+98,152]],null,c,w);
  for(let i=0;i<8;i++){
   const u=i/8,X=x+u*98,Y=152+70*u*(1-u),z=.5+.5*sin(4*s+j+i);
   dot(X,Y,3.9,'#184534');line(X,Y,X,Y+5,honey,1);
   if(z>.58)cityGlow(ctx,X,Y+6,10,'#ffbe33');
   oval(X,Y+6,2.25+z*.66,3.1+z*.77,[gold,'#ff6060','#9ffff1',cream][i%4]);dot(X-.5,Y+5,1,white)
  }
 }
 ctx.restore()
}

function scarf(big,fit){
 const [x,y,chin,r,w]=fit;
 at(x,chin,r/50,()=>{
 if(big){rect(4,6,9,28,white,4);for(let i=0;i<5;i++)dot(-16+i*10,9,5,white)}
 else{for(let i=0;i<3;i++)star(1+i*10,23+2*sin(i),4,white)}
 const c=big?'#fff6de':'#d6203d',t=clock;
 const {path,line}=trafficPen(ctx);
 const end=sin(t*7+(big?1.1:0))*7+sin(t*12)*1.8,mid=sin(t*7+1.8)*4;
 const h=big?'#d4e8ff':'#931639',accent=big?'#f24c4a':gold;
 path([[-11,5],[-32,-2+mid,-46,4+end,-64,9+end],[-62,22+end],[-39,16+end,-32,12+mid,-13,15]],c,h,1.8);
 for(let j=0;j<5;j++)line(-62,10+end+j*2.6,-68+sin(j+t*9)*2,10+end+j*2.6+mid,accent,1.6);
 for(let j of [0,6])line(-57+j,8+end-j*.2,-54+j,20+end-j*.2,accent,2.4);
 rect(-21,0,52,10,c,5);rect(-15,3,13,24,c,5);
 if(big){for(let j=0;j<6;j++)dot(-16+j*8,6,5,white);for(let j=0;j<2;j++)dot(11,14+j*8,2.7,gold)}
 else{for(let i=0;i<3;i++)rect(-15,7+i*7,13,2.5,gold);star(13,16,5,white)}
 })
}
function hat(x,y,z,big=false,motion=0){
 at(x,y,z,()=>{
 ctx.rotate(big?-.095:-.155);
 const sway=(2+motion*4)*sin(clock*(motion?12:4)+(big?1:0)),ink='#35172a';
 function shape(c,points,w=2.6){
 ctx.beginPath();ctx.moveTo(...points[0]);
 for(let p of points.slice(1))if(p.length===4)ctx.quadraticCurveTo(...p);else ctx.lineTo(...p);
 ctx.closePath();ctx.fillStyle=c;ctx.fill();if(w){ctx.lineWidth=w;ctx.lineJoin='round';ctx.strokeStyle=ink;ctx.stroke()}}
 shape('#561a3344',[[-41,24],[-31,37,1,34],[36,31,41,19],[14,9,-41,24]],0);
 shape(grad(-33,56,'#ff5f55','#ea1837','#9d1033'),[[-43,18],[-42,-5,-30,-13],[-20,-26,-6,-28],[-41,-30,-61+sway,-2],[-68+sway,1,-67+sway,-9],[-56+sway,-46,-19,-46],[22,-46,34,-14],[41,-4,42,18]]);
 shape('#a50c2d',[[-39,9],[-36,-17,-6,-28],[-27,-14,-22,6],[2,-3,15,1],[-20,2,-39,9]],0);
 shape('#ff9380',[[1,-37],[20,-33,28,-11],[16,-24,1,-28]],0);
 shape(grad(4,26,'#fff','#fff5df','#c4c6dd'),[[-45,18],[-48,9,-40,7],[-37,3,-28,4],[-12,-2,4,1],[17,-1,28,4],[43,4,44,11],[51,19,43,25],[40,31,32,27],[22,27,13,24],[2,26,-9,24],[-25,28,-34,28],[-48,33,-45,18]]);
 for(let i=-3;i<4;i++)dot(i*11,9+i*i*.57,4.5,white);
 at(-64+sway,1+sway*.8,1,()=>{
 dot(0,0,14,ink);dot(0,0,12,'#c5cbe2');for(let j=0;j<8;j++)dot(7*cos(j*.785),7*sin(j*.785)-2,5.4,'#fff5e4');dot(-2,-3,8,white)
 })
 })
}
CITY_OUTFITS.holiday={tops:[[8,176,99],[244,38,58]]};
function trim(big,fit){
let [x,y,chin,r,w]=fit;
scarf(big,fit);hat(x+(big?4:1),y+(big?1:0),r/(big?56:52),big,1);
if(big){rect(x-r*.76,w-r*.13,r*1.53,r*.18,'#211933',3);rect(x+r*.2,w-r*.15,r*.3,r*.21,gold,2);rect(x+r*.25,w-r*.11,r*.2,r*.13,navy);rect(x-r*.44,chin-4,r*.98,8,white,4)}
else{star(x+9,w-7,6,white)}
}
window.winterWear=()=>save.transfer!==false&&save.wear&&save.pack;
window.winterTrim=(g,b,f)=>{
 const old=ctx,stamp=clock;
 try{ctx=g;clock=(globalThis.performance?.now?.()||0)/1000;trim(b,f)}
 finally{clock=stamp;ctx=old}
};

CITY_OUTFITS.cub243={tops:[[228,239,251],CITY_OUTFITS.holiday.tops[1]]};
CITY_OUTFITS.flake243={tops:[[40,141,218],CITY_OUTFITS.holiday.tops[1]]};
function pedyaKit243(fit,look,moving){
 const [cx,top,chin,r]=fit,cub=look===1,ink=cub?'#3e2c37':'#10265a';
 const swing=sin(clock*(moving?10.5:3.7)),wind=sin(clock*6.3+.8)*4+swing*2;
 // Knitted scarf. Anchor the trailing end to the same neck as the original scarf.
 at(cx,chin,r/50,()=>{
  const dark=cub?'#06475a':'#71265c',cloth=cub?'#0eaa9a':'#ee4969',edge=cub?'#acf7dc':'#ffde87';
  for(const [col,w] of [[dark,14],[cloth,10]])ribbon(col,w,-13,9,-34,5+swing*3,-57,14+wind);
  for(let i=0;i<4;i++)ribbon(edge,1.8,-60,9+i*3+wind,-68,12+i*3+wind+2*swing);
  for(let i of [0,6])ribbon(edge,2.5,-56+i,8+wind-i*.3,-52+i,17+wind-i*.3);
  rect(-19,2,16,26,dark,5);rect(-17,4,12,22,cloth,4);
  for(let i of [16,21])rect(-17,i,12,2,edge);
  rect(-23,-2,55,14,dark,6);rect(-21,-1,51,10,cloth,5);
  rect(-16,1,38,2,edge,1);dot(20,6,5,dark);star(20,6,4.4,gold)
 });
 at(cx+2,top+2,r/52,()=>{
  ctx.rotate(-.11);
  function shape(c,pts,w=2.5){
   ctx.beginPath();ctx.moveTo(...pts[0]);
   for(const p of pts.slice(1))p.length===4?ctx.quadraticCurveTo(...p):ctx.lineTo(...p);
   ctx.closePath();ctx.fillStyle=c;ctx.fill();ctx.lineWidth=w;ctx.lineJoin='round';ctx.strokeStyle=ink;ctx.stroke()
  }
  if(cub){
   for(const j of [-1,1])at(j*33,-24+j*swing*1.8,1,()=>{
    dot(0,0,15.5,ink);dot(0,0,13,'#fff6e8');dot(0,0,8.7,'#e58482');dot(0,-2,6,'#ffb2aa')
   })
  }else{
   at(-8+6*swing,-47+1.5*cos(clock*6),1,()=>{
    dot(0,0,15,ink);dot(0,0,13,'#8cc8ff');
    for(let i=0;i<10;i++)dot(cos(i*.628)*8,sin(i*.628)*8-1,5.2,'#edffff');
    dot(0,-3,8,white);star(-3,-3,6,'#fff4be')
   })
  }
  const yarn=cub?grad(-32,54,'#fffdee','#fff7e5','#b1cce2'):grad(-36,54,'#64e7fc','#1497e3','#303691');
  shape(yarn,[[-44,16],[-45,-34,-7,-38],[37,-43,44,16],[17,22,-44,16]]);
  if(cub){
   for(const side of [-1,1]){
    dot(2+side*18,-13,4,ink);dot(1+side*18,-14.2,1.3,white);
    dot(2+side*26,-6,3.9,'#ffb3ab')
   }
   dot(2,-5,11,'#f2dab4');rect(-4,-12,12,7,ink,3.5);dot(-1,-10,1.2,white);
   ribbon(ink,1.9,-5,-3,-2,-1,2,-4,6,-1,9,-3)
  }else{
   for(const j of [-1,1])for(let k=0;k<3;k++){
    let x=j*(21+7*k);ribbon('#78e7f6',2.7,x*.44,-29+k*3,x*.89,-17+k*3,x,3)
   }
   at(0,-13,1,()=>{for(let i=0;i<6;i++){
    ctx.rotate(Math.PI/3);ribbon(white,3,0,0,0,-16);ribbon(white,2.3,-4,-13,0,-9,4,-13)
   }dot(0,0,3,gold)})
  }
  shape(cub?grad(6,20,'#fffcf2','#d7e5ed','#a2bad6'):grad(6,20,'#b4efff','#70d4fe','#4494ee'),
    [[-45,16],[-46,7,-38,7],[0,1,38,7],[48,7,46,18],[46,28,38,27],[3,20,-38,28],[-48,28,-45,16]]);
  for(let j=-6;j<=6;j++){
   const y=9+j*j*.085;
   if(cub)dot(j*6.6,y+4,4.5,'#fff9e9');
   else ribbon('#f6ffff',2.2,j*6.7-2,y,j*6.7,y+8,j*6.7+2,y)
  }
 })
}
// Each little hat and scarf follows the original pose's hairline and chin.
const extraLooks244=[
 {name:'Оленёнок',color:[172,86,38],accent:'#ffc071'},
 {name:'Снеговик',color:[220,243,255],accent:'#8dedff'},
 {name:'Пряник',color:[204,104,40],accent:'#ff9675'},
 {name:'Ёлочка',color:[9,143,98],accent:'#79ffd0'}
];
function extraKit244(fit,look,moving){
 const [cx,top,chin,r]=fit,i=look-3,ink='#321d36',cream='#fff6d9',scarlet='#ed2447',s=clock;
 const wave=sin(s*(moving?12:4)),flap=(moving?6:3)*wave,blink=cos(s*2.5)>.987;
 function disk(x,y,z,c,w=2){dot(x,y,z,ink);dot(x,y,z-w,c)}
 function patch(c,pts,w=2.5){
  ctx.beginPath();ctx.moveTo(...pts[0]);for(const p of pts.slice(1))p.length===4?ctx.quadraticCurveTo(...p):ctx.lineTo(...p);
  ctx.closePath();ctx.fillStyle=c;ctx.fill();ctx.lineJoin='round';ctx.strokeStyle=ink;ctx.lineWidth=w;ctx.stroke()
 }
 function eyes(y,d){
  for(const j of [-1,1]){
   if(blink)ribbon(ink,3,j*d-2,y,j*d+2,y);
   else{dot(j*d,y,3.7,ink);dot(j*d-1.1,y-1,1.18,white)}
   dot(j*(d+5),y+6,2.85,'#ff9389')
  }
 }
 function bell(x,y,z){
  at(x,y,z,()=>{
   ctx.rotate(wave*.36);
   disk(0,0,9,grad(-8,16,'#fff790','#ffb012','#f16a19'));
   dot(-3,-3,2.4,cream);dot(0,3,2.25,ink);ribbon(ink,1.9,0,3,0,8)
  })
 }
 // Wind pulls at the loose end. The brooch stays attached to the collar.
 at(cx,chin,r/50,()=>{
  const fabric=[scarlet,'#6453dd','#00a58c',scarlet][i],edge=[gold,'#70f7ff',white,gold][i];
  if(i===2){
   for(const j of [-1,1])at(j*4,8,1,()=>{
    ctx.scale(j,1);ctx.rotate(j*wave*.12);
    patch(fabric,[[0,0],[27,-21,23,2],[26,21,0,5]]);
    ribbon('#6cf9cb',2,7,1,18,-3)
   });
   disk(0,8,7,scarlet);dot(-2,6,1.8,white);
   for(let j=0;j<2;j++)disk(0,21+j*10,4.8,j?scarlet:gold,1.5)
  }else{
   for(const [c,w] of [[ink,15],[fabric,11]])ribbon(c,w,-15,5,-40,5+flap,-59,12+flap*1.45);
   for(const j of [0,6,12])ribbon(edge,2.6,-59+j,7+flap*1.45-j*.3,-55+j,16+flap*1.45-j*.3);
   for(let j=0;j<4;j++)ribbon(edge,2,-62,8+flap*1.45+j*3,-69,9+flap*1.55+j*3+sin(s*9+j)*2);
   rect(-21,-2,51,14,ink,6);rect(-19,0,47,10,fabric,5);rect(-16,1,39,2,edge,1);
   if(i===1){
    rect(-16,5,13,23,ink,4);rect(-14,6,9,20,fabric,3);
    for(let j=0;j<3;j++)rect(-14,10+j*6,9,2,edge);
    for(let j=0;j<2;j++){dot(9,17+j*10,4,ink);dot(8,16+j*10,1,white)}
   }else if(i===0)bell(5,14,1.12);
   else{for(let j=-1;j<=1;j++){disk(j*15+5,13+4*cos(j*2),6,[gold,'#89edff',scarlet][j+1],1.8);dot(j*15+3,11+4*cos(j*2),1.5,white)}}
  }
 });
 at(cx+2,top+2,r/52,()=>{
  ctx.rotate(-.09);
  if(i===0){
   for(const j of [-1,1])at(j*23,-18,1,()=>{
    ctx.scale(j,1);ctx.rotate(.08*wave*j);
    // Antlers and little floppy ears.
    for(const [c,w] of [[ink,11],['#ffcf80',6]]){
     ribbon(c,w,0,0,5,-17,16,-25,17,-39);ribbon(c,w,5,-17,2,-30);ribbon(c,w,14,-23,27,-27,29,-34)
    }
    at(11,10,1,()=>{
     ctx.rotate(.15*wave);
     patch('#bc632e',[[0,0],[6,-17,27,-9],[24,10,4,9]]);
     tri('#ffb3a3',4,4,20,-5,11,5)
    });
    if(j<0)bell(29,-21,.76)
   });
   patch(grad(-37,56,'#ffbd69','#c96d30','#7f392a'),[[-44,16],[-42,-38,-2,-33],[39,-39,45,17],[0,24,-44,16]]);
   for(let j=-1;j<=1;j++)dot(j*10,-27+j*j*2,2.8,cream);
   eyes(-15,15);dot(0,-4,11,cream);disk(0,-5,9+sin(5*s),scarlet);dot(-3,-8,2.5,white)
  }else if(i===1){
   patch(grad(-34,54,'#fffef0','#fff','#91ccf4'),[[-43,19],[-43,-34,-1,-34],[40,-34,44,19],[0,25,-43,19]]);
   at(-7,-28,1,()=>{
    ctx.rotate(-.15+.11*wave);
    patch(grad(-32,32,'#4e5982','#1e2752'),[[-18,0],[-22,-28],[-24,-34,19,-32],[23,-32,21,-24],[17,0]]);
    rect(-20,-14,40,10,scarlet,2);rect(-29,-6,58,9,ink,4);rect(-26,-5,51,3,'#717db1',2);
    ribbon('#80a6dc',3,-15,-27,-14,-18);star(12,-11,8,gold)
   });
   eyes(-13,14);
   at(0,-4,1,()=>{ctx.rotate(.1*wave);patch('#ff8d24',[[-3,-5],[24,0],[-2,5],[-8,1,-3,-5]],2);ribbon('#c3461b',2,4,-2,3,0)});
   for(let j=-2;j<=2;j++)dot(j*4.6,5-j*j*.5,1.55,ink)
  }else if(i===2){
   for(const j of [-1,1])at(j*32,-14+j*flap*.55,1,()=>{
    disk(0,0,15,'#ca682c',2.5);dot(0,0,10,cream);dot(0,0,7,scarlet);
    ctx.rotate(wave*.5*j);for(let k=0;k<5;k++){ctx.rotate(1.257);tri(white,0,0,0,-8,4,-6)}
   });
   patch(grad(-41,60,'#ffbf6a','#cd6629','#9c451b'),[[-44,16],[-39,-30,-25,-29],[-9,-48,13,-35],[40,-28,44,16]]);
   for(let j=-3;j<=3;j++)dot(j*8,-27+1.2*j*j,3,cream);
   at(1,-33+flap*.45,1,()=>{ctx.rotate(.15*wave);disk(0,0,9,scarlet);dot(-3,-3,2.5,white);patch('#51b46b',[[1,-6],[0,-20,16,-19],[16,-9,1,-6]],1.8)});
   eyes(-12,14);ribbon(cream,3.8,-9,-4,-5,0,1,1,7,-1,10,-4)
  }else{
   for(let j=0;j<3;j++){
    const y=12-j*14,w=46-j*8,lean=j*flap*.5;
    patch(grad(y-26,32,'#4deb9d','#0da677','#026458'),[[-w+lean,y],[lean-9,y-18,lean,y-34],[lean+10,y-15,w+lean,y],[lean+w*.7,y+7,lean+w*.35,y+2],[lean,y+11,lean-w*.3,y+2],[lean-w*.7,y+7,-w+lean,y]]);
    ribbon('#fff1a5',2.4,lean-w*.76,y-7,lean-w*.2,y-2,lean+w*.32,y-4,lean+w*.72,y-9);
    for(let k=-1;k<=1;k++){const x=lean+k*w*.55,h=y-4-Math.abs(k)*4;disk(x,h,5,[scarlet,'#77f2ff',gold][(k+j+1)%3],1.4);dot(x-1,h-1,1.5,white)}
   }
   at(flap,-48,1,()=>{
    ctx.rotate(.2*wave);star(0,0,19,ink);star(0,0,15,gold);star(-1,-1,8,cream)
   })
  }
  patch(grad(6,21,'#fffdf3','#ffeabf','#e9b484'),[[-45,17],[-46,7,-38,7],[0,3,38,7],[49,8,45,20],[45,29,35,26],[0,20,-38,27],[-48,28,-45,17]]);
  for(let j=-6;j<=6;j++){
   const y=14+j*j*.09,x=j*6.4;
   if(i===2)ribbon(j%2?scarlet:'#02978a',3.5,x-2,y+5,x+2,y-5);
   else dot(x,y-1,4.5,cream)
  }
 })
}

// The costume chooser renders the same sprites and hats as the race.
const looks244=[
 {name:'Эльф',accent:'#23d297',palette:'holiday'},
 {name:'Белый мишка',accent:'#9deafa',palette:'cub243'},
 {name:'Снежинка',accent:'#4bb6ff',palette:'flake243'},...extraLooks244
];
extraLooks244.forEach((v,i)=>{
 v.palette='gala244-'+i;CITY_OUTFITS[v.palette]={tops:[v.color,CITY_OUTFITS.holiday.tops[1]]}
});
const pedyaChoice243=()=>Number.isInteger(save.pedya243)&&looks244[save.pedya243]?save.pedya243:0;
function wear244(fit,look,moving){
 if(look<3)pedyaKit243(fit,look,moving);else extraKit244(fit,look,moving)
}
// Keep catalog slots stable across the two wardrobes and across saved games.
const velosNames245=['Дед Мороз','Медведь','Полярник','Олень','Снеговик','Пряник','Ёлка'];
const velosColors245=[[215,25,63],[223,242,254],[45,91,198],[158,74,34],[209,242,255],[186,86,32],[9,136,97]];
const velosChoice245=()=>Number.isInteger(save.velos245)&&looks244[save.velos245]?save.velos245:0;
let trying244=0,changed244=0,big245=false,drafts245=[0,0];
const lookName245=(big,n)=>big?velosNames245[n]:looks244[n].name;
function palette245(p,v){
 // The sprite engine clears its animation cache when the palette changes.
 // Use one combined key for the two characters in a scene.
 const key='duo245-'+p+'-'+v;
 CITY_OUTFITS[key]??={tops:[CITY_OUTFITS[looks244[p].palette].tops[0],velosColors245[v]]};
 return key
}
function velosKit245(fit,look,moving){
 const [x,y,chin,r,waist]=fit;
 const ink='#311c35',cream='#fff5db',spark='#ffdc6b',wave=sin(clock*(moving?11:4));
 // Widen the band for the curls and move the scarf out from the chin.
 const cap=[x+r*.052,y+r*.01,chin+r*.04,r*.987,waist];
 if(look)wear244(cap,look,moving);else trim(true,fit);
 if(look===0)return;
 at(x,waist,r/50,()=>{
  const stripe=['','#246a85','#172454','#503128','#333151','#6f3728','#952c48'][look];
  ribbon(ink,10,-35,-4,0,-2,32,-4);ribbon(stripe,7,-35,-4,0,-2,32,-4);
  for(let i=-4;i<4;i++)dot(i*7,-2.9-i*i*.055,1,cream);
  rect(7,-10,17,15,ink,4);rect(8.5,-9,14,12,spark,3);
  rect(11,-6.5,9,7,stripe,1.7);star(15.5,-3,4,cream);
  if(cos(clock*4)>.82)star(22,-9,3.4*wave*wave,white)
 });
 at(x-r*.57,y+r*.14,r/50,()=>{
  ctx.rotate(-.13+wave*.1);
  for(const h of [-1,1]){
   ribbon('#094435',7,0,1,h*8,-8,h*14,-9);ribbon('#37b77a',3,0,1,h*9,-7,h*13,-9);
   ribbon('#085137',3,h*7,-5,h*8,-12)
  }
  for(let i=0;i<3;i++){
   const a=i*4-4,b=i===1?4:0;
   dot(a,b,4,ink);dot(a,b,3.3,'#ef274a');dot(a-1,b-1,1,cream)
  }
 })
}
// In the regular game, use the same original poses and accessories on the
// destination context. Nothing here toggles the shop pack or modifies inventory.
window.snowLooks245={
 get shared(){return save.shared245===true},
 list:looks244.map((v,i)=>({id:'snow-'+i,names:[v.name,velosNames245[i]],
  colors:[CITY_OUTFITS[v.palette].tops[0],velosColors245[i]],index:i})),
 draw(k,big,fit,index,moving,seconds){
  const old=ctx,t=clock;
  try{
   ctx=k;clock=seconds||0;
   if(big)velosKit245(fit,index,moving);
   else if(index)wear244(fit,index,moving);
   else trim(false,fit)
  }finally{ctx=old;clock=t}
 }
};
function share245(){
 if(save.shared245)return;
 save.shared245=true;
 const copy=JSON.stringify(save);
 try{localStorage.setItem(K,copy)}catch{
  delete save.shared245;
  if(U.querySelector)U.querySelector('[data-id="share245"]').textContent='Сбой записи · Повторить';
  return
 }
 const b=U.querySelector?.('[data-id="share245"]');
 if(b){b.textContent='✓ В обычной игре · «Костюмы» → «Зимние»';b.disabled=true}
}
function icon244(id){
 const paths={
 exit:'<path d="M40 10 18 32l22 22" fill="none" stroke="currentColor" stroke-width="8"/>',
 run:'<path d="M15 11Q15 4 22 8L55 28Q61 32 55 36L22 56Q15 60 15 53Z" stroke="#6f3216" fill="#77360f"/>',
 film:'<rect x="5" y="10" width="54" height="44" rx="8" fill="none" stroke="currentColor" stroke-width="4"/><path d="M25 21v22l18-11Z" fill="currentColor" stroke="none"/><path d="M13 16v32m38-32v32" stroke="currentColor" stroke-width="4" stroke-dasharray="4 7"/>',
 looks:'<path fill="#ffc856" d="M31 16c-2-4-7-2-6-7 1-9 15-7 14 1-.2 4-5 4-5 7L55 29l-4 4H12l-3-4Z"/><path fill="#ef4866" d="m21 16-10 6L2 41l10 6 6-11-3 18q16 8 34 0l-3-18 6 11 10-6-9-19-11-6-10 9Z"/><path fill="#fff3dc" d="m21 14 11 8 10-8 4 6-11 9v22h14l1 6q-19 6-36 0l1-6h14V29L17 20Z"/><path d="M17 39h30v7H17Z" fill="#5f2b4a"/><rect x="26" y="37" width="12" height="11" rx="2" fill="#ffd049"/><path d="M5 39l8 4m38 0 8-4" stroke="#fff9de" stroke-width="5"/>',
 store:'<path fill="#ffdc80" d="M9 25h46v32H9z"/><path fill="#186986" d="M16 33h14v13H16zm20 0h12v24H36z"/><path stroke="#a9fffc" d="m19 40 5-4m0 6 3-2"/><path fill="#ef4558" d="M4 22 12 9h40l8 13v5q-6 10-14 1-7 9-14 0-7 9-14 0-8 9-14-1Z"/><path fill="#fff5de" stroke="none" d="m18 22 5-12h6l-1 13v5q-5 6-10 0Zm28 0-5-12h-6l1 13v5q5 6 10 0Z"/><path d="M4 23h56M5 57h54"/><circle cx="45" cy="45" r="1" fill="#ffcd49" stroke="#ffcd49"/>',
 awards:'<path fill="#ffa622" d="M19 13H4q0 21 19 24l3-6Q12 28 11 19h8zm26 0h15q0 21-19 24l-3-6q14-3 15-12h-8z"/><path fill="#ffcd39" d="M15 8h34q0 25-13 31v9l10 4v5H18v-5l10-4v-9Q15 33 15 8Z"/><path fill="#fff6a3" stroke="none" d="M19 13h5q0 16 6 20-10-5-11-20"/><path fill="#ed7223" stroke-width="1.4" d="m32 15 3 6 7 1-5 5 1 6-6-3-6 3 1-6-5-5 7-1z"/><rect fill="#fff094" x="13" y="6" width="38" height="6" rx="3"/><rect fill="#ee734e" x="17" y="52" width="30" height="7" rx="2"/>',
 gift:'<path fill="#ffbc29" fill-rule="evenodd" d="M32 20C12-18-9 25 32 25 72 25 52-18 32 20ZM25 18Q6 17 16 11q5-1 9 7zm14 0q19-1 9-7-5-1-9 7z"/><rect fill="#f25369" x="10" y="26" width="44" height="32" rx="4"/><rect fill="#ff8280" x="5" y="20" width="54" height="12" rx="3"/><rect fill="#ffd548" x="26" y="20" width="12" height="38"/><path stroke="#fff7aa" stroke-width="3" d="M29 23v31"/><path fill="#ffffbe" stroke="none" d="m45 37 2 5 5 2-5 2-2 5-2-5-5-2 5-2Z"/>'
 };
 return '<svg viewBox="0 0 64 64" aria-hidden="true" stroke="#321e3c" stroke-width="2.9" stroke-linecap="round" stroke-linejoin="round">'+paths[id]+'</svg>'
}
// December advent: each door opens only on or after its Moscow calendar date.
const adventDays2026=[
 {d:26,f:10,b:3,p:0,min:0,reward:250000,stock:[3,0,0]},
 {d:27,f:15,b:4,p:0,min:0,reward:500000,stock:[0,3,0]},
 {d:28,f:20,b:5,p:0,min:0,reward:750000,stock:[0,0,2]},
 {d:29,f:25,b:6,p:1,min:5,reward:1000000,stock:[5,5,0]},
 {d:30,f:35,b:8,p:2,min:8,reward:1500000,stock:[0,0,5]},
 {d:31,f:50,b:10,p:3,min:10,reward:3000000,stock:[10,10,10]}
];
function adventDate2026(date=new Date()){
 const p=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Moscow',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(date);
 const v=k=>p.find(a=>a.type===k)?.value;
 return v('year')+'-'+v('month')+'-'+v('day');
}
function adventUnlocked2026(q,date=adventDate2026()){return date==='2026-12-'+q.d}
function adventState2026(){
 if(!save.advent2026||typeof save.advent2026!=='object'||Array.isArray(save.advent2026))save.advent2026={active:0,days:{}};
 const a=save.advent2026;if(!a.days||typeof a.days!=='object'||Array.isArray(a.days))a.days={};
 return a
}
function adventDay2026(d){const a=adventState2026();return a.days[d]??={flakes:0,bosses:0,perfect:0,claimed:false}}
function adventDone2026(q,p){return (p.flakes||0)>=q.f&&(p.bosses||0)>=q.b&&(p.perfect||0)>=q.p}
function adventTick2026(kind,stage=0){
 const a=adventState2026(),q=adventDays2026.find(x=>x.d===a.active);
 if(!q||!adventUnlocked2026(q))return;
 const p=adventDay2026(q.d);if(p.claimed||adventDone2026(q,p))return;
 const limit=kind==='flakes'?q.f:kind==='bosses'?q.b:kind==='perfect'&&stage>=q.min?q.p:0;if(!limit)return;
 p[kind]=Math.min(limit,(Number(p[kind])||0)+1);if(adventDone2026(q,p)){
  p.completedOn='2026-12-'+q.d;
  const streak=adventDays2026.map(x=>earned248(x,a.days[x.d])?'1':'0').join('');
  if(!a.bonus248&&streak.includes('111')){a.bonus248=true;save.cash+=100000}
  if(!a.crown248&&adventCrown2026()){a.crown248=true;save.stock[2]=(save.stock[2]||0)+10}
 }
}
function earned248(q,p,date=adventDate2026()){
 const day='2026-12-'+q.d;
 return !!p&&day<=date&&adventDone2026(q,p)&&(!p.completedOn||p.completedOn===day)
}
function adventReady2026(){const a=adventState2026();return adventDays2026.filter(q=>earned248(q,a.days[q.d])&&!a.days[q.d].claimed).length}
function adventCrown2026(){const a=adventState2026();return !!a.crown248||adventDays2026.every(q=>{const p=a.days[q.d];return earned248(q,p)})}
function adventQuestText2026(q){return [q.f?'Собери снежинки: '+q.f:'',q.b?'Победи боссов: '+q.b:'',q.p?'Без попаданий: '+q.p+' (этап '+q.min+'+)':''].filter(Boolean).join(' · ')}
function adventRewardText2026(q){return '+'+num(q.reward)+' ❄'+q.stock.map((n,i)=>n?' · '+['☕','❄️','🍪'][i]+' ×'+n:'').join('')}
let timer248;
function updateClock248(date){
 clearTimeout(timer248);
 const node=U.querySelector('#tick248');
 if(!node)return;
 if(adventDate2026()!==date){adventPage2026();return}
 const left=86400-(Math.floor(Date.now()/1000)+10800)%86400;
 node.textContent='До полуночи по Москве '+[Math.floor(left/3600),Math.floor(left/60)%60,left%60].map(v=>String(v).padStart(2,'0')).join(':');
 timer248=setTimeout(()=>updateClock248(date),1000)
}
function adventPage2026(msg=''){
 const a=adventState2026(),date=adventDate2026();
 const cards=adventDays2026.map(q=>{
  const p=a.days[q.d]||{flakes:0,bosses:0,claimed:false},done=earned248(q,p,date),open=adventUnlocked2026(q,date)||done,active=a.active===q.d;
  const status=p.claimed?'✓ Открыто':!open?(date<'2026-12-'+q.d?'🔒 До '+q.d+' декабря':'⌛ День пропущен'):done?'🎁 Награда готова':active?'Квест активен':'Квест не начат';
  const progress=[q.f?'Снежинки '+Math.min(q.f,p.flakes||0)+'/'+q.f:'',q.b?'Боссы '+Math.min(q.b,p.bosses||0)+'/'+q.b:'',q.p?'Без попаданий '+Math.min(q.p,p.perfect||0)+'/'+q.p:''].filter(Boolean).join(' · ');
  const action=p.claimed?'<span style="color:#a3ffd5;font-weight:800">Получено</span>':!open?'<span style="color:#b3c4d8">'+(date<'2026-12-'+q.d?'Откроется '+q.d+'.12':'Задание закрыто')+'</span>':done?button('Открыть подарок','advent-claim-'+q.d,'hot'):active?button('В меню забега','home'):button('Начать квест','advent-start-'+q.d);
  return '<article style="min-width:0;background:'+(p.claimed?'#1c554d':done?'#573f23':!open?'#263751':'#244e6b')+';border:1px solid '+(done&&!p.claimed?'#f8d980':'#7796b5')+';border-radius:14px;padding:12px;display:flex;flex-direction:column;gap:6px"><div style="display:flex;justify-content:space-between;align-items:center;gap:5px"><strong style="font-size:30px;color:#ffe2a0">'+q.d+'</strong><span style="font-size:24px" class="'+(done&&!p.claimed?'gift248':'')+'">'+(p.claimed?'✨':!open?'🔒':'🎁')+'</span></div><small style="font-weight:750;color:#d6e9fc">'+status+'</small><p style="margin:2px 0;color:#fff">'+adventQuestText2026(q)+'</p><small style="color:#c3ecff">'+(p.claimed?'Задание уже выполнено':progress)+'</small><b style="color:#ffdf85"> '+adventRewardText2026(q)+'</b><div style="margin-top:auto">'+action+'</div></article>'
 }).join('');
 ui('store','<div class="map247" style="padding:13px"><header class="panel-top">'+button('‹ Назад','home','panel-back')+'<h2 style="font-size:19px;color:#ffe5a0">Педный календарь</h2></header><p style="text-align:center;color:#ffe2a0;font-weight:800;font-size:17px;margin:4px 0 12px">От самого Педи · '+adventDays2026.filter(q=>earned248(q,a.days[q.d],date)).length+'/6</p><p><span id="tick248"></span> · 3 дня подряд +100 000 ❄ · все 6 дней +10 пряников и корона.</p><p>26–31 декабря · Выполни квест, чтобы открыть подарок. Пропущенные незавершённые задания закрываются. Завершённые вовремя награды можно забрать позже. Тренировки не считаются. Победа без попаданий: ни одного удара за весь забег, даже в щит.</p>'+'<p style="color:#ffe5a0;font-weight:800">👑 Корона Педи — лимитированная награда навсегда за все шесть заданий, выполненных строго в свои дни. '+(adventCrown2026()?'Получена! Смотри «Вещи».':'Пока не получена.')+'</p>'+(msg?'<p role="status" style="color:#a3ffd5;font-weight:800">'+msg+'</p>':'')+'<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px">'+cards+'</div></div>')
 updateClock248(date)
}
function adventStart2026(d){
 const q=adventDays2026.find(x=>x.d===d);if(!q||!adventUnlocked2026(q)){adventPage2026();return}
 const p=adventDay2026(d);if(p.claimed||adventDone2026(q,p))return;
 adventState2026().active=d;persist();adventPage2026('Квест '+d+' декабря начат! Играй в обычном зимнем забеге.')
}
function adventClaim2026(d){
 const q=adventDays2026.find(x=>x.d===d);if(!q)return;
 const a=adventState2026(),p=adventDay2026(d);if(p.claimed||!earned248(q,p))return;
 let stored;try{stored=JSON.parse(localStorage.getItem(K)||'null')}catch{adventPage2026('Не удалось прочитать сохранение.');return}
 if(stored?.advent2026?.days?.[d]?.claimed){adventPage2026('Эта награда уже получена в другой вкладке. Обнови игру.');return}
 if(stored&&stored.cash!==save.cash){adventPage2026('Сохранение изменилось в другой вкладке. Обнови игру перед получением.');return}
 const beforeCash=save.cash,beforeStock={...save.stock},beforeActive=a.active;
 save.cash+=q.reward;q.stock.forEach((n,i)=>{if(n)save.stock[i]=(save.stock[i]||0)+n});p.claimed=true;if(a.active===d)a.active=0;
 try{localStorage.setItem(K,JSON.stringify(save));const check=JSON.parse(localStorage.getItem(K));if(!check?.advent2026?.days?.[d]?.claimed||check.cash!==save.cash)throw Error('save')}
 catch{save.cash=beforeCash;save.stock=beforeStock;p.claimed=false;a.active=beforeActive;adventPage2026('Не удалось сохранить награду. Попробуй ещё раз.');return}
 adventPage2026('Подарок получен! '+adventRewardText2026(q))
}
const lanes248=[['Лёгкая',3,10000,'#087358'],['Средняя',5,50000,'#995006'],['Сложная',10,250000,'#b62949']];
const atlas252=new Image();
atlas252.src='data:image/webp;base64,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';
const atlas255=new Image();
atlas255.src='data:image/webp;base64,UklGRo6zAABXRUJQVlA4WAoAAAAQAAAAfwEAfwEAQUxQSGcxAAABHAVt20gxf9i7l0FETEC3DCoLWlQWjj6yoC2dLqRChyp//P+vlpJt33ft6RmGmIGhW4EDTMBCFFE5FMVDsBWxA7sVW4+wT+PAbrFQPOxED0VBBEFFJZVuGGCGYWLvvd7vz/ePlXut79rXdd0ZERPgibZt07atbbu2bdu2zZhtxWzbtm3btm37Ps+1796rlHHR1XobY8QjYgLU/89gK2X977uC7qMuuvORxx+587yDqq3/DVe6/32/N2SptZZs7czb9i7632wlI17aQC0EQFI0Vj/S73+r9Xx0ixD0LfLzySX/26zNGbNBIAAp2x/pmdeUtO83bPRJp59x4pFDe7crzusKR7y3S+AMABCzhucrVtsDr39zzsptjS3pdHPD5mUzX5v01+5F+Vqnu9cL3B0A3AhALzw4Lyne64avNkNrIVwpWrN+wdPHd7DysOKjv8wQAAlP+obM2SP/KNrvyVW2pjtAEk6K3jnj6v4FeZa1+8Ob4eqDAYEv+uQZqYH3ryQBD0+4UjKL/9Hfyqcqz1lgw4sAPeHLfqN9XtHmqiU2AAaFkyQhWHhjTytfsga/sUsAknSjJ/wh88/iPKLvlGYBwIBw0luyP51fmR+1nviHEKAPTwD0x82j8wbr4G9JAAxG/5BdL/XPg1IHvNUoAOjhdAFAn3DKp1V5QsG4ZQKnF0IigLljCvOdNlesFACgP4SFxvH5QcnEjQJ3L4REgBtvqMxvurzURACgXxB0BYOQ+qvqfKD8lnoBSQD0ogeCEGDji/3ymbInQATKqTSekQdU3N0odPfhCU8/JMgfDsxjRtYSkaJ82Drx2t7XyNDh0xdJPX//vMV6SEgyStgyIunaPtJChEYfCADOPzBf6fRj1AD800q2qn+3EMxhaJB5Q/KUsQ0AiUhxZodEa/t4mmBwOF1IhkJCZu+Tl/R8V+AZHWwZnmRl97QQocGDZBikntE3/2h77twMQEYtPTHBUhPrCTAm5Mtt8oxjXOOtf1tEdQ70EZBHU8l10I8EM0b9/R5HzieOeLan/XYR65MY0e+XJ1blVMFRMvmLq+cRp73X1xFsY6aZ7RLr5DrGgAiiWD7dL184wW0+e3gBzFmDlvzUOanafSZjxBCmvlCRFxz54q//+79N3KL1e4+kOmI7wH7y1Y/PB874kB+au2YNju5JdRcC0cMYMcicnol33Jt9/hAwC+hgTP/YIaFafaqDULUEeqwQIrN3ppLtqJd7zZ84ACcDBvZ8VJFMZRdtJbCXqiUjzpCV+yVa10f8UgAnA8Y7HkslUrt76glYQo9BM8HnS5PLOmLGYQGc55zsZSqJ+7zUQrgRRZrNhxku1bZHvz2GHHjwIYcePuqoo44efcwxxxxz9OC2jsFLNIArB7cdlkRDZsDJakOptkgCPlVkMqvfXd8s+nPV+s1ba2u31+3cubPBuXP9Z8cXqYJHBIDRVFPInI7JYx06T1xQGQRppgDAlXsZrNUFv9lahCT8k7Llxoo9/nAYS7sH4maef/rovWsKk6T0vBVCOhgKaCrg7yljDXhxl9AJ/yQJNtzzkA3YXFIQRGbTLTvXz3n21I4JUNCqpt+BY86ZXC/MZR5oyIJehio97RcSLqQHAboAjTsRHiFiOABSpPG7izqZK1XWYdBhp147+aM5f2xpSFOY28KCOfQ2nWmm3pN3CEBvD094N0Z7gFY4fErzzNPLjdR+9PWT35mzantTVkSEUe0hiG55qdhAxUfPAuGLoG8vM5AHkPqHqs3T5rTpdVmQJAAwwi0gwaI+5unz8GYBAMY0F32Bmdd7Gqb8uA8ahPBmhEmFxhNNUzJuLgiAJIH4kYEeAD/b3Sh9n9ouBF0BMGQgSpUoBuUByyyd798mcJJwxkBQO4A5BEgv8OPu5mhzzjwbgEcOazBghWoC/WUbkxQc9kWWiFu1DybQhV7AS20MUTji3V1EVIgoSSMr/2KQmklrCZAASBjEmQDgr+X6lBG6/2ODwD0S5QTmsWGMMQpGfpkR0KeD8W0YClQQqqwdboDKs+bYgqjBmA0CHIB9gynaXr1W0z8Axs50pP6gXdxS+07ZKSTpBUSETNonTxUYwdr3rSYadQYzSLLp3JiVT1wGwEEHidwwxZrDMPZBhQmKzv2DQNSAGRYGtxiMTpnVMVat72ugL5IE42UEI5xZbYIxWwXJRp9oOitOxXc1wekF5nqSMRQMLOhqgNKpGn4AgCSAnDl3gkDF1UG/gHxeFaOTtxEA3R3IVdkw0/DSvgbo/IuDIcALxqGDwbBjdHy6zSYAusI9Ck4QYIRI/rGbAXos0fTrCx7BwShOcIj+AXkwFZtLWgDQFUlA0mVhDwN0Xxyea2SAPgGC7GMwPbM6LlXfSDBGiB5IYemQOR0M0GNJIOYs5CEA//6Pw8DYIOCPlM1D43JMHQD6YzzoEAyz571yA/Rc6s9nJkAFGPjnO25wvTcfAHNCzJwbk8JnJSYWdlI2Qgzn4ZQBei0LyVwMAb99xCmOcPSXWQHy6PtjMuBPBjIvVkFpJiGAzEQVeysHJcA0ursOPeHYRzzyJb9DO9FbRfG4NA0/ZLTa9E6i7x1HmM4E9NoLBx868zke8I3DB2CFBjBrRmUsKj+iA17ENfYQAwAMqhf3jp+KF4Ndwj/f+7XDHoBaIc3PHWNxxBb4NIATGBR6apnxJtM0lmURmx3EAPCCLO0Zh6Jn6Md9XUkBIHupMmFPUw0WtAgBvJb3icNf/jSDDfJw3b5G6LFUEDNXBQShrOgbh8sziAjlGGshoD9sZYTuiwWAPwA9zDBRCXH0pf/oFYPKTxgRYlgNgPTFyohdfnPAF/1QbkV1zBOg16+dY3DkVgAgQJAe1OihOWQEWWReTzO0+kgH88kk1iA4Wc9oE73i5wQAvT1AoYe43o56zth0kTLkhDrmihlmgBaYUL9RHL2uCwRgGBQ0WANyRHmv2hTlVy9sDM1J1QlQAahAkr+r6PdeJvTvpfa4BuZYlgxVprSKB5wxpdEFQPTiGSJL8wkxaPeNDuBcB4lASv1ZyhxW2aFvtIAknAFcHw3q8/TSPjFQ59YREdCaVYBpzCEA4uFScxQMeXoj4QMkDKFKaaonC+NQckcjEB4dFpZUZzgdkE+6KGPW3LRSCF/OLaink7q/qlhWPtIMBLCHFTgRHjJ/b2XK8uOnpwWg3wCAKy9IpD9tGw/V7pl0IHtoCXYxQttguLvIqqOUZYbUkJe3EwCD0cMGWAYBAaRunLKiV33SbTceNWo9w7Ewch0k4SSldkKBZYbq61YQAOgX7tapr8oRFOggSADwyN5foqI/8IMG2HV/NCOQlfjCZK4usuvaImUpE+7/YYsgCALQXpU1BjvoBhd5r4OKfscPAICCEOKhYmAKOtL3lSkzHrlI4EqfCMBGSGg4eu4gFf3CO1tsuEfHwhAbzMq+UKXMOOQ3gStDQel1UwwTzjpAxXDketgAw6AgaGYGSvOULsqMbd4RAAzqp9+VU2pDomTbk7upGLb7gADA4KCgmUjDAIrWmplt311WpQx54k6AIZqI0uoM2f6fY8pUHM9vBMAwgWWDTBaMAdy68Ls3H7vl3MM6WMqQFe8IaCgYs01nkM2vHV2pYtn3ZwFzOocywoIBAPLLMd3aFVvKpAdvogfCIAfIBVBABXCWbHx+ZLmKZ8E9NnLkDAKAwhCZP0yZtuBBgK5wICBdVyOAlCplCDyEG186tFTFdf9VBHMeRbMLsGU/IPP3U8bt8xs9XAPQc1V1qY8pAEhIdslDB5Wp2JY8DQQCgpmncwiQX4Yp817QjNDos8PsHZ2tzgKSWXBzvwIV4yM3A4xAMKB2AD1iN8Dv91fmbfWeBCLdaAKNAhoAsPH7q3qnVJxbvSVgiIjIcBc4CHy1pzLwfusJ+gSdbnBjMI4JxtgGafzqrE6Wivcx2xgO4sAUftFfmfgWG34AkHCSYREFRJX+QBKCTVuyWouI6PrpZ7dXcT/O6yVknQXURsGv+ykTV38joD9PB8JhdaCkf//ngcOufGP+mq2bF782rkrF/YjHvdHv2A4tGAPAlQcpI4+poycCkgSdqGuLmJxu0jTzyr4FSqmSjoP2G9KrVMU81WnUIz7wG8BoyKchBGRxbyMVPac94J8+4W65Otem/57dyVKmTHUe/eDcOv8tGM06gsGdxxqp5yIPJIRsvaKDMmbRsPvm1lGoc9wO8CHLRMftois86QYfpC2qrls2DVXGLLl2PQVOcQ8BPbfGQNYDEohu7m5uCdMTzHFyLeE9hArbw63DDNR5jnYjvUg/8HI7Ws4wRvuvCE+Dtyh9loHG7GRAIAhcOtcH+WOAMY6vh6e7CNebjGOlHiQCIQewPgD3pkxR8hKThQTAO01jqQ4zJQjBIPABKMB6AMiSvyhT7rXKjcnpuM08B29m1HRFAGDfbhnj+iwAGgsCACB7mXmuzyIQEdzL2mrh5LxeypQdZwmcJAkbATQoRwCADWNMo0peEQ9EYuUujRcpY564ix7ARlBW6B1aO8g4rT8XACSREPJNjTGKX9QwDC0GR9aN71lqmFYfeZBwhsNIL8sSR4LN5ypj7rZUvHIOrEUrUCEB2PULp10/tMwkhS8KQPcAFC8aQrTW2n6tnTkmtMBEVgeqbgQAir1uyogCc6g7bNAbIEkAoL39jwaAcQxrWrVo3ncfXNtRGbPkNW0cwc7CQAcAcu0FBeY4rdGPK0Bp/P72w29toEllx1sndmxTZilzDlwh0XESxAiGAgQAm6sPNMf+GwNprH/7zC7qL78SJiGyy84qUiadmIZ33JKDJOF8MGWMLvPFl+hdM28ZWqFU5Su2bQpqkK0XFxikbBqj1AkorAoe8ks3Y5S8JPDSXPfy2BpLKdXmhgZzVAGAG67umTLGnisRl+raCICNJxpDXdgMV7L+25v2KVFKqYq/fdwAgIYF0Lzglh6muDJtx0JrQACQAG5O/WyhMfr+rAEw/eczx7a3lHOPKTsEYcDKCIDpH04pNkKrDwQxscUq4G9xb2Oo435NY9f31w4qVu4H/yQAQPMCgM3aiSkT9PsTPhn1MMDp8MemU8xh9R1/1diOlrIsl96zBQCjTJkGNv4YYoLhtT5oCmeBRBB5vMAYQQv+ZSNi1DOQBGDbL5Ub4KCtcXKdgBv9/NrTUPutEpORsO1txxtg9+WMzzgkIRmELeeYqeRZImKkg83pHeJX+bl2kAYgizOQfr3EQMUdT9pIMOIgpgKab+hQHDf1dwHAeLIiBlrc2zTle018Zd4WG4wpWVzr5r922aCieI2qY1yAAVfEhgllRik+5u1VLQTik1u0zq6YvK8Vp07zdFzEVdE/Nrx/RmtzHOPev/23AO6myJ+npmJU8LimuSEKgUjd9GYfY9z8TwuFOwpZOSJG6txMMiEAQP1mW0Oc82sL7i3ALzvHp+hJMVg8AIbYeKYZjvEs2B8CmZus2Axew0RiiJAvqoxwnd+KeyRLB8UldT8BIGkYCtlwWvws1eVDC+70I0UxGbBMHEDChKw/aRO/1DWHcKdl3QExud5GnIBNkR1Hx071mL/sFvlMSSyqv5Y4UW4J5enC2F3Swo5tGRmLUdvgM3qUbsuy/nHrPEv2TL9aHoOiJ+nHGa0tzlwVt/ObYTDsgWw/KgZ/WSFBwDbASiDf1cSr1fs6B+wA9eMF0Ts7Q5IB2ATXAQA7jopXn6XiB7p2Un/bLnr36RDcazht+/qYLfNBuT+zq6N3jwPJB2/bnhSviv/oZJPniqI3bhcReI/gd9uoeKmxddwz2XCoin6babQDUYM55IEE8MtXKmJW/kwiwYMPFMVADfmdti+yh/2hrByq4r7bDwu7Aw/9cz8VR2vcBgZoA8zISZHVI32jFTs15jfW17csSxbvHWdYViwKL9pGU6X2+KSDin+XLy1QcyoJ0oOrBqlYKFV8Q6MPJrZb0+nKgMP/D8D5mwMATaeouPZfKR5MupazTXDt4YMcm+vgP2JzcC3dmOQufCgVu9SI+QDuJwA46Fj4t6KYnNIMwwHz4Kq/rYpb0dmrCbhHBMCtk8pj0XMaABo9BV2484qieJVdtUUA7iDgQR8kwMZbS2Kw55c2aHZyuMv2K4vjVHhtPcGtpwAAj6BSd54VuW5fagaHbRHMKzsusGI0cj1A80GSAEMGl+wVuUlgcIAg2D7IH/vEp/gZ2uHApsyGnb0tah1m63AMYx2pAdxlxab9bCIs9oTvlUds6GaGGcY+yCeVsem7lGCIlLsyq0PERjXkH/M7xmbvdQx1d7CgW8TGNYcSScOEQBIgHEIW9YjNAbU5qO7Fkj4ROzMTCai4LaGDq/eIzYi6XCEZ7OUDInZhNgrwYhKQ24bH5qiGUOA/GVbvFbGrgdzBTyQN0HBUbP62KxRPAExE2NiwX8RuF0YwYoxf84mxObkpF8kJbBkesX9oFwC5CBXIQfzT58Tm9BYzAVHbfnjEHogL/YAETILsFbE501SMGOuPilbqUTfmCAAC+YXTKLgxNhPSZoo6uHN0tAqe8GBOEAEahbfG5rTmvABbD4lWarJXTh3MDc2CG2IzbCsRBzHOL92jpW6RAADCYaI2jIlNmw90PpC9KxWxQ7ZKvqG/6RgbdcifEofII1fyTS8V8dJHEQghEEgOyKbjVHytv/0hCYDcyHf7qMh3edP2xdCQFJCN5xfGSFkj5gqBxAKz7/VXMez0WIPAF0OEZ3gADAHopX8rUPEe8EazAGZj+OC6u2pULCsmrhLAH5xhIBdwAeIFcu6hKvbtLl8ChgyYIYe68b0RRSqmBSOnp8XD1QUe8JsTgETcZONjuysDpvaYvFWHAU9j6ey889qqGHe6bhG0G0i40h1+mSOAoDsQA9F1r44oUWYs+eu0bSKJIjo9/9oelop1qv/dS6GFhCv9+qFvIBzviAGglu0fHV+hlGUGpSpGPr4sq0NCjkCQcEYHFG5576yulop9qt+N3+/SbvTvxRzQA3EAAOrmufceVqnMWtR/0o+NWvyQEYD/yIhumHfP8FbKjFbN2BeWZwR2ELowaI4ARhYQbW/65JxOKWXeVJcTn/69WWvxYq4QNBKipXHJ82O7FCiDFu9x5fsrmkRLzKIrWqdXvXfdgW2UqQt7jp+ycIettcSAORetseXre8f1KVbKsgyilGo18MwXlzSK1pKboNEA4EtEa3vjzMkT9qhQZi/uftjVr83fnBathS4IjREAHKK1ZtPaWS9edVA7SyllWaZRShX3Ou6u95fshNZavICcOMEcw9UhWmvsXD17yuVDqgqUUsoymrO445BTb3997pq6NLUWgXsI3g6GCCc107U/vfv4dccNqipUZrfKeh4+8YH/LNjaTK21kACQo5wDoGgt9q4NCz594opRA6qKVLIWdxh4+ITbn/945tKMFgJAeGRIFK23v37jGcM6l6ZUUlolXfY74ZpHpn23ZPPOtE2tJRQAURCNlvqNi2dMvf+SY/ftUlGgEruwoqrvTTNXbtmVtkU7RSQEAHAT0a7MNm1aNus/D4+pUEmcKq3qNWTUKZfe+tDLC6GdEhkR7cpM3czrThk1uEe7Ekslu2UppVJV/fYbPeHq+1784Ielq9bXNrRkIaIDihB2NtNUt2n10nlfvP7IjecfN7RvVVlKKcuyksayLEt5Fu5+5XPvfrto9daG5jR07pltrF23fMF/pz12w1kjOip3y0o2/1ZhWXXP/nvuf8QJZ19yzY23333P/zzx1OOTJ0+e/OiD/7r9pmsuu+jc08YM33dArw6tii2V9JblZilVUNq224ChR54w4bI7H31uytT3P/vvdz/M++nnn39Z8OuCn+bN/eH7mTOmfzTt1Rcev2/SZWcde+Ceu3WuLE2pfNlKpVKWZVkqX7YKCotKyivbVNd06tSxU+fOnTvWtK9u17Z1RWlRYYGl/n///z9aWlVDxp09/ug9Wv/vuj6Tvt3UlEnvWvf5xR2V9b8kVkFRSWl5q8o2bdu1r+nctWt1YV5RdMK8rBAAqVs+H57KuwpaV7fvUNOpa88+u/UftM9+Bw479Ii/Hn3cuFPOOOeiSy69/MrrJt121z3/8/TLr09958PPvvzvt3PmL/h94Q//HphHFF+9ReCTS8ZY+VXZEY98/u2sH3786bely1esWrth46bNW7fvqG9oaklnstlMJpu1bVC0T3HVX3fPG6zztxN+bS47KK/q92QtSYonSQKwESZd4Z0+JzmswvLKNu3atakotsIZtoI2ADoBwOaHVflTx0t/ARE+/TEoMCkRijoOHnvlQ69+OP2bmbO++fSNR2847ZCexUFavU0bXiQANJ6dL1WOn5nWdLrR6UafDobadKoRUsXl7Wo6daqpalVSEMxqvc/5z83b2GiL9ha0bF/48rmDyv1YR9XCSV+cN+mc0YO7VaTyHGvgS7s0vQEwuiKkXtw3biWdBp9602NvfPLdnHnz5s6a/taTd5535MDqQq/yA+74cn1ahABI+KTo9Kpp5+9WqJQqrNlvwiO/2gDoCXcys3PTb589ev5BNQX5S4fLfqdvgBHXzxbHquKA6974cX0TRGsREe2UdP3Kmc9efGBNkVLVY9/YQE240p+TOr3ksWF9T3xi7qYWEYDe8EuKsGXT7EfHdbbyktJjpzcTvhi5hnEqvoW7XfCfDbYQPknCSZH05h9fvOyar3dqugMAXf0AENn4xy7RhDMI3eEq0jDnxn4FeUfBXk/WCsBw4Z4zmd0pNqnB/16W0YQn/cKVWtvQQm8fTgedADVD9EcSdIq95M6eESvr2a3EbF1u/pPCsOEzR7hFxbXmhuUiAEkHgzoABgyQ+yDugGS/H1sUpSGvLPz1mX0tc5WP/SYjzKEP5EQ2Do1J6uBPWwiAoTsYGCSBCDEMQLZcVRqdAXOF5OJTi0y1+9M7hDmNiP64Mh4l5y6HDYCRR3RCBgDW3VgaFeufsG1Att5ZY6beX4LIDX0gF/YVKpblN++gDYBJQxJg3TXFEameKQBJSX9xTKmJrmu2wVxHQVYPikXJrY0CAIw6XCMEhEKAW09PWZHYay1BV73t4a7GsYqfyxoA0K+XxOKM7ULGhrEjwPn9VCSPaQA9BZ8flDKNdXtLBOjGwAA82HSaiuPuvwhIgsHFMyeMdHZbs2gJA9lbrEhclPVByoobOxpG7bUIjKCDgeGD+scucUjdbcPhX2tJN9Ru3rK1tr4ZIvEDSF337xEn/2v6BluHIDM7ROI2+gJbvhhZaBTLur4lIsyJ/MOKQ//FBH2DsmPuK3ede9TB+x9w4LDDJ20PjwAQDgAfLU2itQhqPzyhXCmrzeArv2wQIAC2HhKJB8UXAVl7Y3ujqEGrJTQ4XUL2IVuGqzhemYE/SP3UYzoWKc+2r9gM34EQ4PSx9aGH3/v43RduPqy18qw644csECB7WSQe0/4IsOWjA1MmGb+LCCRCEu658Kk/aR2H4tckAJedVal8Ft2ZJsJjDuh3eq+yirIiS/nebVrWB5zy71QU/h2EAGTFle1MoVTVJ4JwEKXsFSqO1bOEvmXN0Zbye93/lwTQBWAv7AdKVPBeM8QN7vrN4ig8GsgpLW/vaYrTPutv9FArM8mKgbHosSjI5KKUZXl1+fi/wUlE2Metx4agzku7wOvtSNxDIBgpv55WboQLv+cwYBPIAfjTLxTHYsCKIHcXKJ+p2w4bCdASZwN6enUIR9UTvvVLhVG4AeFQ6l4YnIrd0W/0DQA7sbswlqab1B+rYjlwVQAuvP+iETUpt/1WL2FUUgJsviCEC9Pwz3+pKJ6XDYmUFVe1jtnJH/07AUNBxegRPaM6Ht0Xan8g07Uzr+vmKHpGjC1IQ0JmdwnU5gMGyF4cieMbQXcEoTS/1D9W53/rIQBDqTELLpik4tnqIw1fBACmZxxVoNR+68gmoOXyQOPrEXDHEZEYXsvwBfPPrIzNUa/3NQGcmQAgZP2QmKjbAPgiANvm2gmpgoeBIAFTyezOAf4ynyD98Odukej7pyA0gjtf2dOKx/Hv/dsFcCrAPEC/Ux6X/dYA8EUCADeeOHQVc2A4EQRaJvrr8Z5tAz5sm48URKLNf3UOCHLRBa3jcJ5X/WNxehx1urWcp+Ja8hzsIE7o39/OIrSJxBDyTY2fmjds+Lex8VAVydSTOSEhja/vZUWtYMyXF/shyjlOyKI+sVGHbwqFtNMwB3Y91sOr8tEMAj1fFg11YSY3JGXheZVhFLbtd/DY86+5+ZZJV0346z6dSvy0vm7DQgLCGHm8MD6lT2RthAGn66GLQParYZZLmweaGIQbDlFWNPZew5xLw0v9A6Q6jrjy2Rl/1u7KgCRadq6f/9bNR9SkXPq80EwCGCIHuHOMinG/uQSCIR6dwADwx4UVSqnOTzQBJH3ZDxRbKpoV7whyBWL2cD/tRt43pzZDEq50itjbvv/H8Laq4MhZIHAUIdWBB/XMmjipo9cJnL7gyhUDDMiulweovT7MACThV77spiI7fheQIwLy8z7KcqR2u+brbRDClZ4AQMHWL6+9e50AHMfxCVJ3wU0q1qlLGugAgjButEiQIvNu+YlwwC9XHKyi2+G/OmcE+GKFo9uNv2eFYHAHQW3bwjDJZY+sHxIv1fFHcYM5BBwWmwBI+N55gRUhdXI9cw+uGaJUyYmzMwLGcD36nfKYVXysA5kaIL1IAJmHylSUy+5pkdwhc6nq/dg2AWhKMLxCZ8vZKubW/XRjMvqxp3RQ0W592xadIwDy7vEzQYDmnKANvaBn3NSobQCYkPAm+V43FfWiI/+zKzcE2LBNCCar3J+KXdtPaCcFfH3UR8Ww8yydG6cwaWXHESr+J27zh0Sg/VZPZVnRq/k5Asmrv64yQNkDLfSFBGD66Y7KikPnXyX/wA3KhO2fTUuiSP0/2qh4Vs3UyDdk7b5GUFV3bRQAcER5WdLRhcvPLVUxLXldA4aDXIBMKTWDKhrx4kYbQKSWZTU/HmqpyBYPOeukfiU+1M0EgNCAJNo5Thnz8EUAI74srhDguhEquuW3rUk3/vHGRQNLPUZuJwCEBCMApKJMa2uKwpOXIHrrBNBwQYROqgdASa+cdune5Y4OMzUAhkbfQCyoJtLN0/opQ5ZdtUUAJiIgS4ZGpuAZseEUnVn7n/P3qLTULXYOggKID33MSM+5uEoZsv39DYJoQR/JwM86R6X0I7FBT51Z99V9fztmIcFoAZEyhDCWj7oqU3Z5JUN6AEDuYCQ5gOzfCyNS8raAfkVLw28rEDEAiJQVUsChS5Upe71jA6QfyRVDzAJAuLoQ4LpDImI9FsApBKPqAtdIaUFPPP58sCn6fgKAngCIDS0RsI85cKUmADhIyJTyaKirssGAKIHwBSAimgOWd7U2RN+PSNAdANg85aTVOmd2k4Jb319OAHAht46OyJE7gCARhu+QgBZDAvPk0F2UAS1L7fU1/QLgpmsqW3+VI8LVK9cAwMZPjik/eTNsAA5A3qqIRrcFYpBhesKEM1dcuacR1F9mED4AcPkpBSr1sOSIdCAHcPWzcGKVUkX/yti2CwBuOigaxS9rIG46CwiFDuRIv15qAtX9Y8AfFx5tKaXGt+SMZJTqT1RKWarXd/AB3B4NdV46PtoKx3hJw0nKhJVPZwPI7yOUc+BqiUBOg8jczkqpou7Dn8nYoBOA/rwyGgOWCxAbZzVjIhovVJqg8IZGAPQpS45QruXv6XjRBQ4A2dtTqtPpz/+ytdGGD1k1KBrFL2vQG/ECgsLPjcayv3dSBrRO3UqAPvX60cpzYiYecDpIX8v3Kj7jh2Yt9AkAu8ZFQ52wi/Gl2UGuXOrMTzfuXqBMuMdCAehT0temvPotFYM82+qaHZr+HdkrI9Jxjo4NoLaoboLOzLuqu6WMWPI44E+/21Z5FzzIeAKgp4/ao87cLgwBd0ZE3YAYWQJsic7+cnV3Sxly1OYAsm6Y8rv3comFfw9OHb5EEAb/EZU+v+m4WFNAhliH6PSPV/e0lCnbvkvbHx8p9NP5rJ8EcXNH9qn3CIZhXxcVdWlzXGhJZwuIAsIDdeM3F3W1lDlP3QlXr9rDlM9Dv00DZgCQAcJpPCkybd6SAIAbMI+GNTuJg2sogDR8dEp7ZdLyaeJCd8jPXX0ctFAToCFIhsN1+0RG7b1I+/MGoEWQnYWdrEE3fj2+rTLrHqsIgN6QWdVeA74naGbAh57eJjrqpC06FBKbOAnA7hl0METd8PkZ7ZVpz2oB6BfcOMqj0weAueCVuVxFuPCKeh0SLaZZAjnoKiQBgBTd8s0pbZVxUw8K6ATgAv5+XkdLKVX+WNZ4AOSrzlFSJZeu0xJGm6BerGNzBl0gTauycJK68ZsLapSBS9/SLnCSJKibv7/j2D27X9sAgKYG3fjbQSraBYe8uYVaCH9orRLjAUBWXTH0R9o2qFumn1KtjFzxmaYP0F2wc+3CHTSZK8BVR6jIVxz6rxlrdmbgy9iQlo+Hp9QpmwFmfrmqvTJ0q081HCQBwA0Ahf5F/MAUAOSt0ugplWq3x6iXYkIyWX51tVKqaPyXi7++qqelTF36uniRAFwIAP7E6QHACHC2TFRWDJx/a4wJmST93v4p5bTa9a6ylLmtOwmEwqAi9IRJOLObimuvX3UscjfcXa0S8rgGAB50Axg2PIMhAgiFtWNVbFP/pOHBFburpOz+swCAmytCgzcDIyZs+VdJfNTAJdp0GwcnhnVNswN+QkcOIi2ECyD1/9NOxdg6e7sARtt2cGKo9m/DzhlA+GVwhCUCBGpc1aK1iGhpmn1mhYp18dXbBICxyO3DE8NS/T6zYQMIDZ62eyA4Q9I7ZzcARIBJF7z189I/F816YXwXFffiU+ZlCQAGAgBuGZoYylJ9p7bAtgEgJ3Y2k8lkbNgB4GSogp/GH78drn7051WlnXrv1qOqSJmw9x2L03TCtsApK3dPEEu1//tGwjUnmUw63bRlfSYAw9Jcee9u6rxmOxB3naZMWtD/0qk/rty042CL9Pya5HAWHz5lnS0EEJ7dUrvsv09MPHTIg00BwpXsknv3KbJSD9kh6KllJlFKlXbqv/e4H0kQkAKC0GVaabIoVb7fbd9uzYgWIRCADvnl0lED2xcppfarldytmNSvUKWsNtMRgqwYYBhn4SMPgUoShqggEG5SyWu1P/jSxz9fsHZ7Ggjg1NNbKfdjd+UMenKBsixL7bce7r7YfJaB1MlefIjqGqjTPwDWDk8gZ0GrLnscu4hhyJpBHhNt5u6VYstxmw2QAQCZnDLQEU76lL8YIs4PAQA9vU1COQetRBjMXuHxT50rQH/VRlmW6jxHHPRHyPRKEx3h2Lf7wj9cZ1j2cpXgxzfYocg3NS4lb+QIAGRJL2UpdX4TPEkCgNuiHkZSVq/zp65ozMIIBGTRbkl2eSYUoPEKl64/ETlj3UilVPc54kESPrhxXzMppcoHjrm1VuKggUg9pTjJ7kQoBFeMVJalxtQhNyRA3mmp0odsuNMLLnWHGkspdeIuEoAHIiEqg3HlwUk2yfYA/IE/DVFWybOwgdyQ1PO6WRfXC0m6wZMktx9ssPKpOgbBkE9qEuzQTXRFAAKcMVANXglEgOnLx66juwO+9KxOBjtoo5AE4BZHeCF9V1FyFV+3QxzBAX414f2MDTCCa9YQbiR8U/4YrcydeoCucfIGuOVvyaWKL6mVUAigGTaiAJAISeYfZhlst4ViEPCHvsmlCs/bQiAEwskowtWLBEASAGfsrYxdNPCiD9JwMSOAlwd1LEkqVXBZfWiMqINh6gV7K2P3vX95RhAHwgikV//4xlV7lySTKns0C4QQe6k/VRl76GwIAMaRCaBIZvUzg61EUt1n0CwASHmu1FgdPtM0L1wpy05JJZIau4OmgawZoox9WTMNDQCy9qhkavW+Ns9Thcba7RfGllkkAfmhVyKpCzJuACIEAOGxYYwy9i1ZxIUMBHBvQSIN2SQOmAEAZGlvY/X6mbFJCq45IJG6LnQgYgSAMODyQ7WxLk/DcOALpQlUfMTyOCA3P+1mqppvxXAEa0cljjX4+Y2gEwCjCpIAGKoDLXOubG+mc5sAxhfIAPmoKmGsE5dpoTsYVThyCIA6M7WHiar/q0HDEWg6P2EOXKEZKuLkbr9aZaDjd9K3mEpm1CRKycuaISEnkQSabkoZp/hF7S+GmAONExLlgA1iJgBYPtg4+66WmOUEIP9tnxRWm31O/xA0s8P+/MJh1ZZJih4CjAbADc2XJEPZkNu+Xt9CUzsg2a3f3Tu6o2WI1qMe3UjT0R3y5xUDS4zX8fRpa20tNBtAYf33l3cyQdGo97cBiA6r8C3ZVa+MKjFayfjZjQSYWyBWdANAafnutPLYVd68gbABRhVYGSl62xN9DNb+3joNGI6kgwAg9c/0iVmr+xthA4lCCmYOM1b3NzMEAJofJAGA/GZArAquaSKcdEcyELJ4pKHavEwiIfzq11vHaf/VAtAvkBDQM7ua6bImwslElcYLY1TyrACM1mYic7WRBiwSJBDl97/EZ9hGBklQPbeLgQruhzuTFo8UxaX4KQGY1OlrDHSxnwju8qaRcTlkExNMlu5pnGO8UPZKXq+IR8mLAib5fSnTXPX/2S3WHh2PYRuZ6LJ0gGHKXmHBPsnU8jgUPkYkGrKTDHPE/1fcqa2HxWHQnwQSTeZ2NUr5a/92z/WThTG4NouEQ9MEoxywaWkAe7R0t+gVv6EBGhrGiCDkmQKTnJu2h/1hwzHRK3nbYGbRU4tNckEGdq1xXPSsO2gwoQ9jIfcok47YCuzZ2n2jp/ZZQaPRQ5RsGG6UVlM46HBvQXm5LAYFd6QNZhdlCB4pMooa8h1brnxZ0gGyfriKY9evJBzYGMJk4UBlVuvOf6kwBcZAADL7z8JYqCM3SgDYkE7iWq5Spj3ea5aNWKNe2k/Fs8NcHQbb5ChIbj/cOEd9XsUpxpZVA2Ny5DYJUN8aC0fhtG80jKVO96V/V4StAhAWmybEou1Zc0GzA5Yj8OS8YQVGUXu8/B/uFxcdXxC9IdMaJSkG4U4AK6+rNIh11M9Ci43KqWy4pDRqh/wqQASYsizLGuBFgI0PtzPH0SsErLJLYN0NJdHaa54gZ5RrcwoBtDxaaYq9FwhwzwjWXVoQpZoPCQDMIe05Tg+hG50AGm8sMEPl6wTbgLssG46MkHV9BswtKdbqQk9w7TAzHLOd+aB+qTg6NT9IchGgX/DhAhOkHiaiABhvQbfoHLQFCcYAMruDCVp9InmBbNw3Oic02bkSdLP8Q5b3M0GHH4WRNB63D4vOpRkbyFG5D1y/pwm6L4qI+esOi87diIZgN7BJm4eaoP+KvADYNSYy1mSxAURgOAEQwaztI0wweD3NC2toPjUyhS9rxEKYRH0EmIP60SY4eAuQdHCmz4lM6TQXRE+YQjvZrrEmOLI+8eBqXxKZyk8lLrODnNZ8ugnGNAIwjavANZFpN8NspgYy55rgpKY8gTdGpnq2NpnZ7ItMML7FSPAlEZHodJgfJRGJDl2QRBMSQHJFB+WGyFTPdaF5SACMWuZcExyz00SxzJwTmbJpUYp81ADWjTJBn4UE/QIJJev3jYy6PAOAeSHkp24mKLgt7QsAEgHBOLk0Oj1mS77AzHWWCVSHNxIJfgCQ/+mmInz0askXprZXZuz5gR9GB4gZ/Unjc91VlFMnrtD5gNhv91Sm7PVqC4EIwTNWvgEuu6hSRds6cp5IhAAgQogKILsmd1TmbHv9WgFc/MM1GPyaAJCGNwdbKvIDXt6lIwPvHACiAcrSCyuUSQtGfNwiwRAGgsYKbrLzi9NaqzhWnvcLdDTgOwGcURC945V9U8qw1Vf+ZusgJHPFGMNJrRs+HFelYmr1vmMZteQOOaKgThIREV337rEVyjKNSvW9fmaDliAhepAAGGMAoKRXThnbVsW4YOCdvzRriRk9IHIBwE20vebVY1srZSkDWx3GTVljayGQA98A4gJAdGbt1HMGlKiYp7qd/upqWwsBICzmqLOLocJdNGu/uHLPUmXw0r2u/Hh9VgsRBcZGtDQuevXSfcqUEUv2vOyd5c1aMzy/WKUq9OnFkAFQdGbdZ7cd0laZ3qocctlrv263tRYTidbSvP7bR0/uXawMWt7/9MnfrWsSrSVHzRoRToYroiW96YfnLx7c2lLJWNLt0MtfX7C5mVprLTnwhM+ciNZaMtsWfXTPKftUFSiTWpZSqqB671Pu+XDRjoxorbWIGwDkhAyitdZoXPPdU+fuX1OkkrWky9Bx1z356fzlWxsz1FoT4SAAwhJJ169fOOP1v48f1qPCUsa2ynsceubN/37v+6Ub65tt0eICeAAUBOHtRzSat6386Ytnrh0zqKpQJXSqokPf/Y8ef+Xt/3izTmsh4XRDbkkCpIjWmjs/PnPk3l3bFqtETJVV9953xNgLJ/3zB2ihD4btZdBNa/vHf1w29qDda1qlVH5YccKL3y7eWNdsU7RThCRgh0CKiNZaaDfXb1r24yfP3zK6SiVy7zu+/nNbY1a0U3TAXjoporXWbNmxev57N/RR+WZRu177HnnKxFsffundL2YvWr1hy7a6hqaWTDabyWRt27az2UymuWFH7ZZ1C2d/+f7L/3PrxJNHDe7TsaLIUkmdatt32LgLbn1s6pc/Llnzmz/+E12WfwcvItu0fdOahd9//sa/J50+cmCXckvlranC0srqbv333v+QI0aPO33CuRdccMGFEy+55OKLLjxvwkmjRw7ff49u7VuXFVrK07KshLKUe6q4dU2PgRe98g3ufM8HPuopz3vV2973gQ986OOf+kz56U9+9APvetOrnvu4B11z4Qkjhg7s1r6ypNBSSilL5auWir6l8sojHvloxz7e8Y53/BOe6MTVE53g+Mc91tGPdIReyzNv+f9vDQBWUDggAIIAALBlAZ0BKoABgAE+RRyKQ6KhoRfL1ZQoBES2N34fW6PgD+AZIZqe8gdoD+k8RL+Ff4Z2vBldHatl/8rtFMQeV/vP5Ae5Zw/z29/vs3+S/xv9t/bH5Of9nq36c/5/+G9J/zr9p/4P95/yv7T/L//Nf87/O+5b9Af9r/Afvd9AP6i/6n+9/5z/3f5j6L/8X1X/43/gfsz/ufgP/UP8d/5v9V++HzG/8r9sfdL/d/9t+z//I+QT+jf4X/3fuL//+8q/db//+4V+6///9n//s/uX/0vlJ/sX/E/+3+//4n//+hb+j/43/yfn/8gH//9sP+Af/ziYP6x+NfuN8Jf1P9/8YfyH59/C/3L/G/8D/B/Ib99Y8+uX/W/1/qt/KPvl+s/vH7t/5f91vuZ/If8X/S+M/xq/0P8j+SPyEfj383/yH9+/c3+//vb9hb/Trh9p+0/sHe4X2f/hf4P/Qf/P/VfEn9t/6PST93/1/7H/AF/Uv7X/x+PR9N9gL+s/5v/0/6r3d/8L/4/7X8w/dJ9S/+7/VfAd/N/7n/z/8j+VXz2f/////Cv95v///7vhy/bn/5Jj7aTo5zdfPp4TDB9Okv3LAvR+zQAAz8y2B0zYFpIk2OPTyAOtmH0fAnvEh8tkLpDNU3rzrBzYBSUnuNw9E31iFbnISJcDOtYwcpjp8iyPCloaXHxbqchUNoMDTkpJn5kAdMXAJsgG6rQuTrr/P5P+o14FWWCMwUKh4QyMBx1hxaBUs9Tt/YmhDfJVa3E48aKWdHBtFkywCpkO7ZsXcPKhA1N4TgcsL1yLTTfI77h2pS5UvCxZiQrCD4un6eK2LimygmiMLt4Rw1XQWD2Jt+x12aTT4J43a6eOPP9/kc+IU0a5ndOA5K8M8oSU+6H9o1H8v0ypoFVrgVGgJsF2Y7BbfPNwKx8l9p+Xtnm/ZMHf1W/XVk5giVAygBWMuXeDpCnjpf+BUZBfHx8wfR6kOvvDlhy4ZutYZXcqlx6e7awqsREe/0SwqphOFZWrd3q+/UWkufrdt/j/jng3vtjlWZO968w6tKQbAGWi0aWbzAb3UF0cJjwdnlfwg7wf6fADKE6sQ7dMz6bjsouwfa29hI3acplMZTN8mPWu0kOR6RnbF8lQtVD4fi8y/Pu5QwxrbhLfspovv3ebeg3sgDKTRkbmnc+A+eJSTwK1r+PioFjemZGvg3zCWtXph9j7b3gvyjOf3caBLBsvfryYTzQxJf1FU+KZiVQCvnjOS7o3zOB0bg3EWO/UuOVNB+FVPXEwxfP8aKlFj9Xv4f7BwtpCM/2jFjh3/q+SjVh8QHbD1QxIbG2pGNo8ol8hEx8e/lC3hf+i1XYTduqb5Ad+HsJP/ZzJk/vLhgc3ctF+PGyPXyXMFs7Nm/J6nRr/pyFmdsyCnnh7q793XuDpQB+gjQrJ2rgfCiJuV67t0frLSHZ5v/80HTVtmtNjEHnAXEmZD5hFGrOngShUzBTyUBIqi7U7ScTwtPkpmJ9aGcXE24W/Kagchl8oHczU727opPSA1h8I+zU/0yi0fHrFkhgImJDCc1vmSp30yH7iuhslQqFwk2dsovJq+scVQO4ANSZorqfF66g2kZZBJI4vOCn5RmtctH4spU47tt2WwVzeS7wgmhBx4EJV6PchFpvZkTU6l5zuvyj4iXKx2xz5N8zmtsgDi3lh3dBrXHHBOThK6+wwEboedSTEV0DMkb0UcAfzvcWP+BJLQuwqS2wWmaEsZQHuIqMaHAn7jQ7cZAvE2vdKad9eVVpkTyrT4PNl33VpQNea909/kwbJhqnUIiC4HSv8YXhqDPCrc5uHzUrXXVW77vuUdZVXSDFd1ExwVs7Oq38Aqd3YJocuY5rG/l1ilESsNNFX1yuH+9lhw/D2j2WVC2PVlZbNU3lMQxIHt84COwV4U2zPoXtGXqZLV/A0ysXUxXIqtDqkM0/Hszb7jaGLWsO/0mxMJLMPWoSSAK6+hCMkPU+C2f9Jn20wQlMuvqMX1wfTQ5dllm1+hsmFAg4AyVWykV7u5e6PrVc/679+Cr+1NtPEAkgYKscR7H/bndtBuNvJIDK9WC094ErKYFXuld9oM9zK6i2mp8M+OaOpUEDudDrD7s/H3cz//AH2vCwlHCMT28YGcM9YyMNLbAwR8z40SW7rRh/LcLFh+AMFvpGzDGzJj70s2qrrn20nyNCe47IZ8m15t430IgnH8sSadLmIfHp5SJIMaRtfbHFmni6aNX0xN/ejjvpEKex8Von54nrX7PJzSsLiZ+759HcekBR05PLIU+nHIODulKXBxLpfsE7J6qZD36Xk/6yJxtoOYqSq1u/nW3u7YhCmAr+a2K8nHKC3t+8HxvGTW5meqL9qCCIw8A52HcjWs2R8v2FqsdMaXdkbsunGxCqFjjVGSuDhA/LUq5EJMOWcx/j3uJPLjen09p+HRzLDGp5DndB47VBb2XZVszB3oLOqX7Mun+/Kf5LYgesmLVe4oTN4y+Ha5Ymw0TbOtGA1Y3Air2MSJhimXlt21EV/s0w7/6tD9FW05GvThGN/+xctF6xa/oWkNEGwNGEwajLEWMxNFczDRcfidj1VmC8fG+HO43tytP+zJyWjzLl/U3R97tH4aerRC68nl0F/+sTZoCbnInypPhWsunEdevLF888AvcGTB9S/7xPVfqz/+s5h/Rb9n5CuxUBjoXlWE/Tl566WtNM9X+8o38JYyXkYv9L9wYt/e4/X/oSJXv95SktAEHFy/s/1r9trtwCgrJok3UtCq9r7gHVbCmqAYf/f1jP4rr76QFZltfFtp3YuQvMO+0Pu/aRtsi45xFDsPeM/viKYp+uI59pJ6BbMn/chAjPg305njxTw96R/s6Y21Ub8ZU/dLGv4l+UvHCCAkHK300W5J24WX0RzT3hYPbcrenc4f+BpX1mtSpn5AlO5NRYlZu/odghHIr8ZkujkM3lcPGqib7w6KY3jI0ddzx2I63XmA2sov8orxIG4Bpx+fA5pPdOu8Zi3vNft/HLhLIpv13zc3GGtNhC33qcHJa3rJa1zL9RlRYpA/7toCXtUXbxP3pZr4eqD1df2jpVONOq9kUHLtEoGqGxphBfnygymOlQ0FIj3wWlglRFTreIf/P4d2O1GIjmLqnRcqWuxgyAuO2FQbS7eTSd+yZPtsoyDuvVkKGl6EivJA4zC9w4+gbpZOsUdZOpPhebE5qk3fsHoNvSBPQj6Ukm8Wd3cSzd/Fe+eBqbAUy7NJ9PvoiaC721Ks9PE76W79bs4sLVz2hV+/ZEOY+hM7KOAlVqUC59K9b8vfz9Y3lZ3NdIkaEbOpwJmU/pfR6VkiR9sAiOIbWFU2Fe9jwiS2Ns2MVU791KyHHFVBx9puR/rcqXx5J3no8sRdhrrsS5OE4QiCnPppb6jtuznzCrnH/PCqh9yVI5Sdyp2fLC02XR7+0TnWiBX9DM3Gksbku2OwXzcgWmj2ArQfwHQ/vQyMw7aTvIwKgGz5RYt16ZK0uaPqcjheopLMzR0Xq2Bt9nxVNDAA6T7sfvyB9O4uZOEh2mP+EHtq2lQyAoZ9mqWwvDVsQDGztM9LXwPlz3Xp+iIPPXP0jQgvqGyaWPNQv4nDp1X/X3FeOIOEurgG6fGfoFqJN/RnOVfVAbacuv5rtt3Uz535MsJUHNtxIYZvwKyxpqVcBRPERYr2dmaRbLwEdec9PdDpkf3GZF1JvvU1kDg9wwrTN2gwsH5mZrTNbDLRvd9BqffnTkVPN7BzP/ytpsSoXr+yvViQxb2+AV7vfBEd/j/gWtrXBNdY1RGkH55RVBGXulTbk0G/4Pk9dV8vPiyfW9Tb06RLKwAAP7DpACW+ZOFT9OFulxB3J29kYqmT+10U3njGEwX/EL8qcIX24RvQ8e1rj1m/iFZrg0sHJZ/jIilrV25Qlj7xmzL7rz4ER2ginCk5hpaYbLQIfswYAgMIjg0WzyT9g1D1MMHTOZrlgFcPPIJAs7T6yFwACUXI34vMhUy3kC8SKcF/pxwj9Xlj79s41AHrUk7e5293jtTREuZRgXgJdl5PGQXhYBpp7fgPUI4AB15C6OmigTq0C1r+Rq6WlgNPhC1d8TS0wSBg5POV0FxHq9ZVGsT9Dva4mZyE3jkwyOW0Jg76ac04nh49bPc6NCA2iy5pYH3d+fmmqiGa9tdnhL9tiHClJL5UY4sDVmmiWsIb81lEYsk0lPSuI/EpER2DyYOLnBEXYcDRafxOv2F77hxdoh6f57ZbXRBlDrA8o3BM1OEltJYucqtkxU1FhJQ3davBCQVy1i+pGsuBytpwRB/UWVOLovKcheAgmxAJVelm4Z3OtHFTett7kkzSYlvp1tOafLAU/EwRqDSFvLDKY6Lik+y45UqaEtsGEjgTBQB5XhZDQ1KmZm7OfUxyjNyI8mNPrwUCqGNu4WHfBEIG6v4+6mptxgLtsd9bjJF0ZmFAXz6qhYk8dJ7XQnxfw/ITPZ+LtkHJluMHtu1+YGXg/XxRXCmwMTDgcSvYfuUSTgM3G15tEUFO0gN8rlQ8asmHuEBE36LmrLkZNMViW/ERu6YlG92gWwhblAdlDq82J5fPFnXJh4gj0B5boYOkuNrr5YVygiVljO172mnKcgbkW0m75BwrlpZnnQlh212DZX//jRH0ccBmfkoS+w/d4ZrPQGvo4+Mxkm+reuDcsDAkmXlMCoF5IagLtiGfxJFVsgehWoP6aZt707gynZjW6cIYDHpnwC+sx+BBu7Ck/qG5t35MQwAeDjpV/NmWIyEI6lTMnw+C24LVAKvQSHQNzgjgA318+B6csXH4WhncrikpDARjoA4oCDzWgW+kj3cOnd/ZisIIl1e9v3YUUDt08e+0zqicZHqK4TlFbenU6vhnQAcZRh7uPjQji+96ShVKial1gy6k7iHVEGurNbg4RUS8ZApAmzcg4bQqdA44fSBS95mMCk4LUCtYaIsjybUtuPI8JcMeMTB0VF1HTaj3GX2biBYtwA4WfVtCp1VO3AA6hUdtDtKFgCjOKNgZnNNr+W+xoQv0cgaUQC2Dq6XquObBHJ3NpbtOUsnzsENeOa+R6NVRasMKpe2cOQccJ5Xar4oYzFde9z1BWJsrDKQCGkjJnKfUpDkZnMxShci2xXI1whL2jjIOmO5o1fvQkoxp7HidstzHbz/GApyPaWV9lwlHnItYKb9wqKndtNT7Rd7MXA37Ef2BwH+dxjFaxKRz3CwbfhSZOqmzVKNVeCg5vGJDzn3gF/w2NTYKWeeB3pAOtnKaOvWQfMiTO/h3qKzuTN0fGbNUvxyJpqDBDRITc1vxMi9rNdGOLVv2PR2ltbPxdDSUU1VGqjmtASEQj95gBmT3+7yw7Q9h43a6zBMJjl1504a/EiUAv84FMinEfhWoS7zyJ/Jv7gVXst950Ypzcd+YexoDmv0PZAGaqCTWteHqrqhnsNHNuqGHISjHLsswRBfeDLg96V5JmBkEvs912cX0Xe7k/IgRKOJz6/B+BcXZBOqfrC4HfEjGn6maH18uoio5JDXKvFmM0v+VJOmDxoge25ypzX+mpxoNPAmAJB9BO0qiNQUeieEJB0Gp+4iHfUEJCau0aoqcuUZI5lhzsJGqzREWiHZ4LwUIE7PLUdHpYrfQB8F4Vbgxp65S7hEecvKP0Xx9Yf99Jb9MHAEiKHIgzYMGoUngZerDdajNWAYX4D6eFQ+SgYn4zIaoNacRvaTY+k9DOYMO+kc8KPfWqXqlHdwkvafU+3HFVgIEZg3nL9MAhkw9uVvj3mlwwpyHzIN4pT/8Yw4IcyAlgV2O+BnEagAZCmXQtBRqeupu9aOK8uPpk92SceLCEV164YHdUEnrvaoISPplzyXiVQpJSGMH4DQKfXqRpsWjabg1CeYVPWb73EitfDXOd13TcJe6ZLmvmB1WOMKreeEWEC0UU7EM5QdezzyTcOs5ICctp9nfXxr/XMdE+zvuDzzASS5ZHHDYHvXKwucfOcFvlTPFE6qJzzCY0tPqWRkov8cGZDjzTdt1FaqxSnWB3G1ab6TxGSETyM4GjHZ5A3za4a66vi9sYpEPEvYnexJ1o6EW24R/2U8JXoJLoMyHU2+yxAK/X5QtbsBiqy4FeoCFSxbjPPeNrbEhGCEA6gv8YLjWJMt4+XeXaamsmEi/owY/vLSMfmdrSh580dZp32W7rjndNZZ88U9pYbKGKXje+LMe24VeN0FrxYma/Us3e8w8JHf5Y2qLKXAj8v2az50ZwPC9n6cXUUE+PWiIbaIngWC3VDfoNf+UAofKO1Yc2bvpKeOKvoE/kYy6H/b8banuX/jaMFnkVZT/UOXb0UXr4Je0QKfjwyi2ssagn+yBAfeT24HfRB1QMcWy7N1x88lyjNsssLn84mea+ymzCzQ9BOXwvMVj8nrkY3oVYqA3RQoyEtonnV66GvdPwR9UZydEM6kn7OYwscPNXo9AEQKTr83H/gBskaxxYE2k2KCjaGjvJ5aqpLSUafsGrDwzeBBS0Dh+TG07N+G6VDhOtF/d+gSihoHsz16vC3IozBLPU50LvtmbE8WtaFmCHQ0EIPMtGGprkkN2MUIR2ZOyaRQNHG9I1GVZjqhkk/axKbMcFlRcjgCAPczzjiNVyWm/zphJvlTh2uP9mvSrl5benMqyKd2SoJQVRtYWRjLdhJ/akApv36bcz57mKtvo48IkypTknUJepLPcyaw0I+qYKpO78d6sQ4tR7Cf/bPMXUgWCLcrvQPfDFiPAEz+0GUKYkPSLIgNEOkKkuweZuBI33hSrpV4KSUXSnvNaRJ1rrEcxAJaEMe6vcBJkRNNjgK33TIyqbrwI/K5L8/e6EOP8gyJvsKyA9a33Jt5GojUIjHVDq6t/jJvIfwenmJ6NlVHpPEyT1oeBO1rfkaiMBiAQPNe1WZqqL1G0C6edx+8yeG5QJXipn9gxcU2Zf2GWddnFNpKAwuJtO/mTUctKReKapYCuGyv19/pTUsRe44sREWoXQGNYKdKkI18dmVBbTL7GRjdc1Go16f/6gJePtg5tMM69cMZfVAYpFUV/wqhRT5TXyCQ35j00WSvTuTmq6nWR6m6RcnIDt8rXHETTDn/P1wlBfLlP/HNGiz1SqHDHBaHFc0pSOwLlqgeP0i9/SNdMP/ejm3oVscbwxNC0HiNdj3eGYAXDR8tybjX2GLXqO1Ivq3NqJREth3Dajmfel6LuM5W3WXAXLIPCj1Wd6+yl7LTfyRZqcq58WqcQ/F2hf/1es9I3e1fC3OuZYH7JcieqnC2T+CPbSSdTZG0LWSzzgC9Rya/atnRns+pbZ02e7cSTRg1NnCNAZ+gJIM5L7Cm3CfuEoQJgvNJmyBzdD7DtNrDuDsSH7xQVpoNQftlxtdmy+tIw6vQ7GtzjgIeYiCupol3hOjv2AaiGmT/LcOQNaMceRnBfVziZGJOwagycnn0AlqQW7rHnA7p0dgI0vzZeGAdO9bIyDstCXpkk4O1NUucRMsfYm4+uOazYAlpf24rUBW9JzJ2ZGjaP+2wDe+9gcEU9thBqdkVebspRyAT2LECrM8K+NVXEOHt3fmJwC5WsnABGasna5UYdz34CQWYVOPhkLCCbkALxZEnAbOZWebcROUoYFSMtCo9+o+74fYyyeqifqC5Sb7mCT0mEcZaG4MGG6cNSFEtj9ckpwJKqYPVvq8H6UlKzYC8ZbRdXnC8Y7CI+5H37Nv/vhR2PxGLyUPfC9+oiDqtY6KKlX+XWuBbZXuwIzi5qMUxDUoymJSqxu1b4SHAg4VxVlV5Fc++SQ6Mn5WOy86Bhuxo0SLOkEZ1tc0GfuHaUJado4h4XJgaLoi7OLxbfeEMRPHpy7yKToQfWXYO1xrZNBY2wOHuMjriM1o35CNkVr//6Azqlj5AKWZEoqY/Jn/61OxtIuJy1vo4TMiiUi2i+APltVU5GaZzLGMzeMti8Rn3FhdqVdFCoV39SrJUq6PIpBN37dkxOIBVBTLduGQdLhxuBKeFO7KGNNQ0sLHH5vlMbLcgS2x+fJ75vjOLqZLXHgpHl12coInvck0LCh6sLehDDF0jSAz0oN1sxIAi94Mt6SfvWU/ZszFqD4jOf5JbNgXbSPK+0kH1llVh0MusQHdvrZFETVkD36An82FGP2nm7K4AnDPnLFn+Hy5b/Er9vEaJ9S7zgke4cN8sLySdBfxB22j0uiwk4zirAItlFCxxc8aYxNc3PPzC2HgwguxhdSh04BV4aHTEX8J2i8UswRoKhAxu8MEoKm9ROt99NIiouv2prkPl1r2txHNDUu+1YXuvczmSzcO3F/vq6nbaWwjMYDQ0fd7dAXgS5CRDjB22FwcvmjDIby9nTnUfRctXrE8rTSSu7OEeXbf+R6I/e9OJx+7yWg0V9pTWEK9hPN7VVjK45p+BZRhORMX/EnzDa3n0Lyxjw8Oeb9yUN21qRCjh/HXyEdDcvCBeqblaxGjs9cBh3AwO+YQxuj/5k+fg8WAMerd+4LAgTYr1Y92GcuN5uNhTVSXgMfGS69QBVTUlnIXGubxGLEBKkkccb5RAWVWCFUXDiGFeOeMgGZzZ7f57tL8o7GCXFZEknsBrmPz2ZUujcn3EER/JDlsvkjq9mSMRP/PxKg20JE+9/bjeoeLCJE6dp6e6my83GwOu0SQw+diUQlqHUlAnfXe9qoF4QurBVXgEyUUito+sp15UzVn9j9RfrLTxRhqpG57oiC+8f9SY3I8EGw18N3Ky8awDAAGW+PmsMAk7t0N8+gPySVCJH6mMLJscd1LMXNu3Mxl10tzPYnmEhuMoUZ6Wt7fzEzYhJP8ZQXxza4M1AyXSiD4fQE5jmR3DNMN5g2O5duRaOoohywk8CXVRyg/0fJ3Mn+bqfD38SLa+dx+qf7p1t/cmLcsOS7rOrOWojFJRnYO8W6VNyBUa0HPN3TB2mPe7icH4dZpMG5Tw3LU/26ltr7XUMSb/VJtdd2elTYm6xHXeIEcLhS4WScJOyayuRaaW6Xfd5SqsDrwImLC3YOft9wR4N8giaHOpEKa8rZxZxLRiuq+sFtyAYZmAa1ItkW2xcHOi1v4fRk4MHTmAkW0CzHINROMtD/4I1FbCblji5S+/RmPL1AStUlIgH8il9OmNtQrlbDokgmbmeMQ8jdT5Ln7G5mCTwOCXYbumNPfCxbvnMnlIVmN8NrGvoH+FRp4JSjRBhPwYPTM6i1MYoSJFAAfE10OQatR59M6nAJMzairoF7o4T3H8wJUjoy8mK2vedH48BbeWBnKNCX5x15JjZuu6tvFSl5HYqHuM13J50AWVFKfTOzMApS3VGgBShFM2Qw2JF57zgLGdzUHNSMwDnHHTUEOHPRO/FhBDCkrrQib1GcR6A3ChbAs5lwhcDJn56LBZfIw5wTxWybIUNmNLO2HMtKAznQp6p7hJkNaiiszviynnX8yUqBd3EgaTYcnWIixGn1vAyTjBHe8qgyUUSAPEtsSP2o77I3N/E68hpaFpYVBjM5YFQ3nr2jzTYWx5JfQYfhxOwQ+i3TwaxOQGPmFCsZxpDHIOIPm6EryejpOproh72t9vZ11ePZqdtvwHjz2us2Zr+9RPogIGTO8mT/71zrczIQACYpw94oZcFHcTU11sJO6PHEhXIvrAA4XlCuiwUKFZyPX3mLTDbDjxBISNnv63ciGmFni+AEmEn1/OFEjQMXzAycLRexP0phfKinfc8ekLKb6NOdu8zbxHhwMbLdjZnFVrfmjptCRUBfYO+bMleC5UiNnLsLCgNwEUA+R0Uqw2YppcpPFMfxNlZyAxBFA9dAoR98MLdzaez3qyIsqOOz8WngRS4Xh5hNrzjU6VzLgtRQ4qEnjrm5tN0LbrtXaPpAhnSI+iYO/TsXNds2whbslFn4RGBW0E37ngUN3WaQIrxnWPg48Tfm0ap5rL2f7rvYnLl4n4OJSsi5dlTSW/aJnnIw0HNxkb6Ka/4UoCHyOgywnDi5ZNV+R9THHDdZ0cTngcxwwSG2a7qneAvDcJFQIDzMDh6LE+GG72F/Tu/qD/4M6vSfZpcJxsxPW61VXPPoanUvNrKEUTf0gtb6Uia5eGnFuvbr/peOSxnFRxqPWpyBT92EkT8XC/vxxqg5BeXhtUSosgNMNPrDYGjlqxHxg4l6MnsnEmptaQ74Z4fem2CmfEx9TaX4NPB1UvroDu3/FD9cZXtnYyVdU/fJnMU5sS2iVILDTvdxACVdV4CR1MYviLhimn3bPERG2fddfj97EfWEVJB8mskYIrqJJ6vzulNUHqfQ2WcK5uvxlEeueeH68iTQELRBgwEwaCVN+S5iw9g029n3a1SiB7hk8/oKQLLFprbIwNUpzETH2hMSXeDFyp2ySHR4KXwQXJQtqFnBeXVYPOO0pL5lyiaq+pGz4LRDz9PYCFQjWCUTM+SMuyrZO3AHEQNS9EZL8pQAepZNIyU/U0n3KZK/BZWHxF5oaItDRnDfqUk4BonFiPIwkn8PawoOKS8V3jrrKxmsVwNTPimLFALcdgBQnQ9dOR0vEkEHahDTVMu4K3qxyUDNPNiFiCm3X0fY54kDCGcce6oZBKb63/NkmQ2ik6cI+iOtE8Eab6KkJKK7VFbluqYgRbMCMcI4IDP+LBzMTw8HI+PYanmyCW2mrEhZyJkefVWD2E4z85kUsCgqqygOGWKnbl4Wmo20KsEFnAUcnj/GJsjL8VAQIh2IV8ITq8oAvgJaegOoqTP9OtV9k1RpY/wKbDlkRSY9ELCOqv5aJdCGyJL0p5dnx6stdKGWUqiFTUS6YK+gBWN2lvlYXj+XwZfxMdoawJNHcPxpYBYyR66Lj0Mmpo/docVUl0e/jh+se6jlQ9tjtohyjI7DtP9kldrqSkPNqyUHD+GcCur7jXpf5cGol0hmkk/eiIS74CXoGHdtiPo437wSQpLFQx1ini4HvoPQtpj5G6E9v0pvy89WAqwPNaUx0JdvrrmSSNPXnT3BeX++jhKX353uga2szWFSJdx2eA0ovtV+c6CSeFVzSPByl9i4X9AhhAOXaZZ8EAXbKBFK0xHmy3H1fA5sPS/zyQCv5/YE2w/ZyE1dDnfncFIQY+5eN4UNdqD3zWcO4171LsjNkmlMdQcGCqW9a6T1ezgfaoHI5sdrir7Qe+goaIZ5CqLfZQkq0UjCyu7FSZ1sJoV+j4/eUEI+eSeqMOkZafxodLxPRa370xuZueh4s4xzQcCO54py0PSQxJbsA+mrKFQOtZ3eGqFGVY3gu4+UxDxO8RDBl4EUaiaSbBDZ7dchFnvICeNibh7ooWCZFI4/B+knUP/PWM0UaY5T4c7V++lF+a3oFbW4FyI2+Pe6YfIFbBcvpxlLR9tXhJIBves9iE0qK7CI0p3AOYkcX7FaqOdUrWda6VSHm+Tmrqrpwa8qBOmH6egFO4H3SiLnvhjV4Hby/DXDXCAWE8qm1svqNQEJnMRMnQCaRSXVqGkU9L/L67Mpu5fArTBg3RrB2X6+mL6OGMhZWVMlrbjy52C0NGpKn9XEEMyp9jhlftsF8lJp4VhwVX6f+6Xpffsde03klLuNbWtPTGaXhyNlOik9/4hwUZ1yUp9LCxOZzljigVFeRAy3bwGipwMPuffRqBfiYeBV6wQnEVYztgLYdRaKGBakIKLfLFiFi+x1JmCuBJyB6+ZUMwp8BJIZlcRLT5j57ZKNJ1hWus7Z5sNyhUp9qwfckoBX96/c4XODxaJGsD6A41Fa+EzZ6xcxRmzrqu1/KsFHX3Ltl8aWVdjr/rzdzdOZKzWqh9U94ZUfvsmdk+Na/encTTPDoFyDxYUrZr7lxVzihcUMYlCc5bmho2F1wT8Nj2eoNTKVRn89xVkbyp83sNYjTl1hBfWGnVaIBiVfgFSKcmTTSsXAx49z85aRZeGokdnXz/+DLQcFX5aJVZ7+je4Mo9FNZQ6Gx3pz+e90t07NXrqD4sn0prGTUkAhfCvWaDvxl5/skHPzdnB+HSTWz8/j3cs+QoaVTdufeFm4rLQMbB7g6EZD9CZdmsuFR2OjD82oyZXhvx/WkdVGw5AFoahy2lSb435BJVMjtZDmtdL3tq9f8ikx8b+1vUPz87Tb4H0GbkWnMWHcZ7l2nbPjeJslC2lTY6e0ix44+tG+LWLy5QMbz8yH69z35RdwySqpPbrovsS3eBi7MC/chHIYvRfU/1nyB8OgQ1aLdqYJk0rOufGZyOmUfi1IpoJvhuaardmshef1iOHRB0OPLV5Ii9AQpCpLiULVYWSYbhrQWLbe0aHxqSJPCUd93Z8NwK0XGsj3YZU05/a9F7dPhF/0XQdZsHjoRW4Q1sNNgwKiohuM6bvW11lsXrI0e9B2hr3By2b3NR6YxG7R14D3qXwic+Yg40xwtI9AfLhnHzhQ3u7DA12SNLPVIFoHWNz6ldo53WnMOik/mP4dGGyVZO3W5hLVCgAYNaonhhPNRUV7MANb2dqm3KSPU3ajtg99k58CRlGZZgAMvsfLEA9e+7NfQ6wgHdjPqCRgWAjLlWdhHv1/CQgWEK7894fCBTbfuQWSMnVeEfPAKlrmvk9oh1O9CrSPfi8WnLurr4Es54vvf5KkPhehpVytGAtvbaVsBm1X6m6cbH1G7WUmmhDhgV+iTi4Zw22UBOhuAVDS1p1N4Da+5l7nuexbu+CJZBywIy8+u/C2OhM0JJqFfv1k+P3hnNohr+EsMGkMEfZNgpnF6O8DJSLAvK3jwWohxWxpOEoBgJpVvxWsjbhbqAW5RiMSZB43AVdYyhkpANNfEUFEswNpoiyfxJ1Krymf2+dvE7NEF3vP3+l9UXi2lXlBVwbf92GcbzVtNrEJXf9Bh8U7TiHxpnRKljyMZoRd7QYXrmGSidDfSWzY1brhz6hrqFSaQWzOGsMGxIBNBnYlW2lDK5ZOOAsKZMiZZ9SasaA7Q8ko0VdS+2ih7nq5cI/BlIc0M1yBGGYb/CkOLX+xSlUryEswG7Gw1oFYerrBYfvMxVWDGmuj7o1CHmeaFE5jMulnff9jUXhCGzcKXJlkd3DqXX8E30xQ6wJHbS8gqxr1z+i7a4waM9j4tIO9v/fePDz+05uqwslNfI24hAymGfOE4OPvp5qotDn7d+1+Lk/srL2M1f8DpqG2lVgf8PJKy/rapYkdvsfQYpwYObFL9fS+0b9bn3gCVluCVt1hYHNiWX4I9fh59LWo6+zgB5mcs7QedzxUyREuF6+QoAV5t6zTKXbXTLzC0w4yquKhGguI9AY46lYMAh2KqYV/CFB+7xHHlPdHcryP0CUq4MeXXeADJtqhXPthr+qfMQABNvVqitwe7CjXcEfQT/BsAYtnK2nalzLYqEeIBtPE2fm4+c4tpl/BepiD0c2rYfAx106LozF6uOwB5u6zwsLWe9aLoYgV4QTXEYBZJ6+qzP+qEFtvZB8bNzDpVixxA5am0j0lrqGHtnxIJB/eTw1NGNd7aDB1i+WZR88hAYoEzDbpMQrmlcUZDucm97E8tdiA0et+ScGfBXUOQDjAqpwCO0TUPb2bwZFLqlY/OzEVe+iG+Nca4F41FJxGNE4sdt3cu/zOhZwObhPTN4KGy/xIMDVroIjQR/DDaxI9YPQDjiRw2fQwoxHe/wwZSltPSbFqs6HhmutMnNWDNP6M4cVsB7eEmLA9MOZsITFma0uAgcTuXtvJNMHyK/XnwCGA2/Y3uX/3zuLDug6+NG/Ilvhsu4BAXYeS/0iopwr+phyYWLe7u8sHD4ZbHzGNQEvP3xvAplVelcTRROg0hc/+lkYCglO4zNcuIPS1o8q/Xvn2uQLW7BVXMbs5Iq1k4XaQfSIqRwVZPWhzdIQBBE8jfDXDyMWGZTLQER8gEgYK3y6SH0wJY8GGV0mphODgyh8XVGAqVzIm2W8aiif7doQF63yna+u2EgWdZaf+JOTZWZOLbNjvEXdP6U0WlNGCUbH3iUIWp7KLNa08QDqVnWBs0+Uq4Pl8OcfUS2r3/KYbbm67YxEouYGbnXjcN27ih4vVi5c56AU4v3Tf3UZBUWbDruqdsEM4uCsz8kk/Xd1HTdgurzZRj/HXVtyZF8OYQHfVdjvPeAZpb0GRx1NY8nBX301Dlb9PvHT+BKCC9ghXLvo33zhgeHZ1j/b61p8h4RygCdQn2v3cD1GEROa5VqvwGVEAAB2ge0Sc4aU2+l1LQqTUwZ57XDLvmjAKP9Fe9559lIBj+s0eIcsM2ft8hbig9WncKNGWjvVNe4NMtbG/+vnT79DMuEN3HAboaDq22grxDcLZAKSc5MQ/q92Gd6N8OAJ0PWGeQqKDa6AfuGFHV1NIHkZvAyV6DDZkXKV+kJu3gnuYAq54HFea7bploP9DLU5UMg+OHmjAqiffjJfJgN0L1uQJU4dQFq206lNfFS2sNswgr/YaGJCKixR2PVerntXJrEIo+Dz/8wTptBIGzdS6PegoIeSQg6bPIbdpU5uokBlYsEvLIFSl1jW5L7E4V4j5Dins1LIwgdSzwOsjjEudYdIwBKAKf+zWWJ5kEe/4Kolzj8hB9zMWy83ylLkjuZNTCtcSTrQoQl1WBlUC3g6Ci81bgGK1dV9HIV3opz27zSfcB8ouluNWMgrnayVjrnXCtAPPFmtB7Je9G/7DjsFML1pdZD+VV3pqo6DghSZXdUW+QZIdDE5fm0wuchlemp8F8QrXlmjQcziBXGiHaPy7m6IcXtcYIyGem2Zl6ucHOSO5mc8ulLSV5bN29+w9tCUN6E+g452bBSknqaUYPRy4oWN9rEq/iHYvObQ34Sfoj27W6jWeRNDtmYeRyh/3hyzpj8pRWTVDqNbujJ8EpyyRTArjAs/oXFbp4DdxXp9L16AWkzSWBJDKQ0j9Aq/jFX9PbXuozDtoxsyesvjwldp/L0CxaPp28ZDU7a0wZ1Lv72HtQRlHdXsLg1qEXe4gL1yFykb63iDDRP4A/oHF9Y7kn28+/uzgSNRGZl0UdZeBGDzvUgzH9+A4t1RfrnRUoDSQwaTQ96GmNmSJGpQv8YumEgUXsJZycecx+3iMYw4gkRwJkGt51jBR8DLQzONXknpK0GoBXds3KJfQ+dWhaM3LZ3kzvGn4wA4B1iAqUacgpWZzZF2e8mo07TM8PHbAg6fcEQiUeN0F4PBzJVd8ZaSOQXxko3EvO0GE7q25ntYoktUzsXSF6Ac9pwJ4UfBHVOYWVM1ggOhchCSDXKZX5jQCdnux/f6UJizX8xie7WCA2+tZRQQlxk8d+QHkuEiZ3lkdOxMTtPZrTl+JRBBaeAGXmS6MXc4NWotyMMDq3AldrIGEafmQwK1tfJcKy3l9SSWu1Dlk1E2Fp6R6JcWeLu2EHRriuCxj0BbPkYWcn3Yfn3rVsfe14Is5BjFb9E8vdD7SsH8YKVYlPkw71VHnxgQRtLX2UGfUH1ldY+qU0ZKSMUdfQbZykBSw0eCrv1bg69vlrCYfhEWgvhn2x15unJvpZaXjJHQ3fTM5zxndMTqQus2J2jNTG+xS0Hp07+/ncb+7XMxa1V2VTglqXKiN0qkJsiwneMivtYpOeIK3ODyOslFitoYoSLOlMwO4bZ+02y67qnV6paELjVcpYTPrGOW2QAIuyOKaqFTLvWsiQAiG29DbGq4z7CJIIS4FLLpTiSxIFX1xwLdwrgrtTT84PyDM518Qo4J3MJqu2/Q6cqk+OKqirXnQXshfdF1O6N8FbRcjjymJxUPGZ0ai2PPzz7HvTMzfIUJZITunwBrAAZohU46i+XDKiE8G44bm7VtcbD8PY99buEbgq0goT2iE2/gHw0IDtBJpbetkymEapX64AqDVig2lKppk+dHBibgQn4ddHJ3K8vLN0O2YjfqSjiJvfqMj1ddlPJGJAFDheJwpbsQgxdkQvS0EmAfWOk1h59XX8XLoscncqhyBv0gJFDlsTom6JEcngke6TTOf2G2vMKW9dsQ8IIVKaWO1xg9ronDbncGsNgY0NH27bZQsdyEs7lBN9AVcgtdRcf6ASUsngkysxLfg2crWRBlKqqC4ySbajkAX80MoptPGSEUDfFiFLIDos2kQZhW0X9s5ZJIfQG4frIIfINYrtueI9955SCIwU8mw6oNMi6QvIP80oH8/YSOkisS3btvrthk0/dlbUmQG1g8+Bi/ZcihEV3WTnVUPjulh7ee3wxZu44hS+YzNqRaS2tTg8xL6xEoEOZ1+eTuWhYmetbhV29xNaZ05fzOS5pW57/kBJOCmKvNuSi6kEI1BJomXC3U/6G2mm5VZ8+hQ65b9kKBGTIEIAsQ1jzVfYQ83w4Onu/I+j0Ex89hqw0bhDFfw7bBlsPQmEQ8UuIlLOmd3YOcNkfXYlK5mEqRVwk8pvegN8zGxRtyrG8VDIHspLM0Q/ZpcBy2TCwlKHcDZLzn8NwIWywcyTKLuUu+MEaEe1b/jBJLd3mU+F7z22Ye91L33O+167cmp0UNXEB6d2PXgY9VTkEMwToff0xs5syyaLaNX9xYIrU3E2K6jqrtnjBOUhwn6+H/MwijmtOe0cL1spKj564Yit06mwsUWCae1jHxDkd5j8KN1qvCTsYswcvvS+B95X+JXO3Vq/do7Ho+ot9cOoMGrJT6DeS8/QCQotxX/9395fhdRClvvioCk3tVAZHxgze2hH+nHGAqufMkJh4sucjBQaWBP5U3EeRHSxSZaPWoq1J76IPI8iUTrsbVadS7LEyjyvreNiWdlMyQlqSobLhejVz+XqnKrT+g7NW2bQDUYpQo2uEb5Oj/HgUd0+ymqp/fgCCcjD4elZFhsTzHJGgEHN88B3MZ9i9tn4JRHzTOzLbyaDw18EtMCBVg76/F0ccVj5HQoZobvY1J1F1yWM3+EFoy0MOdZA/wOC2JUhshjezvOzJQqV4K54df7FwfALRacdfuNbOyQEm5mfagdjKjFczyov2UTO12PJYnllWTfWf8+s25Auk7hL4Tg5a/340g6xTVb6dClSKiY8eYRD2EqAtABTf0oyOPIeiUcqNVb93lTtD7tIML6PSAHHT2jTgat3Sdi9dn4r7mQC2sMq6K5sbiGL1d23oRo4boaNriGmhzQA5mve7MJ96HIfhvaZU2fHaUxpQOFbXRib9eIBE2fuo9GbIus6TWphZA4aWkQNFkRglfdXBmAkhlX8OIGRPni/lOBVoc2RsPLqx1rzjJ4cdbZv3ud0nkf1Yo+Xt0f/mKkP9t/YnGaM4XXHm+YGxg+OGfUNcPT1IcNPgiHhw9eBJpimOHe3DQHJM6FwaXUl9T1gdApcNkd0sHcpHTGt92GhSpnSaxbH/3YNL5YU4c+xKFuWzC7bBRVhSi8TugGejzViMXdWdStxhmi7Kp2gEUutNJf0szpVRRpxmiJMqOsr/n5/AugwrG9dwwWHdgsSscGg+7R87+nLgJJLRQxE9TolaCe9KdkS0QNLzHjvxajeflZU5yf5OvB2+50XMk8mCRWCAdtaSH6kawbUIUSJAh+2wf4jUlulchZkADSCegV9v5PGJDI7w7ltFaV7LGWdxL7ubF82QVHNxLKWFklFBOr2Rvjv0dNjPvvvmocVHGFesg7p3mHvc0lCoMCKOYhuD4lmddmojWByTGs7nhpFTOUNqZHEj39ONU6IniV8LAGL1wGCpj92FFuk8gRSLmSwrc5Ywrhk1Zh04iMe/ed7+bXfXTSx+oXoH+bHs3rS5LAeAbSRsA2VrRoGE+Q+4hYPARXo61VuLpyhCsCd0MZ0JYkTv/0RhRGVzTOL+a+Cg/hCwcB1V4ICvTpE/GG8MvVGr4NfOxWAtqoQBYZA4vXp1Cxe1ZL1+SoIP8H733Gp/XnIsaVjnp86orGzFW5xuhOJzD2EoFru7ybs7pILZhVw524A0KoVN74CtWjtQIci6EsMNSo2kykjXPlVfgbqU5Z3cRV3Wooj4+ZejNUuBJIzoq8ypwtubf4oNdzXicx/hM8aNzoMDZJT5Vd9uwiqv762anPCSY8OawzBhiCOV5JSosOOGrrb2y53Pyqh7wzuI6ZBMfW/qHs7W8TIongrh3uHUcvGdaKDvuH7eK9Y/8Dno41udzrJQf5phpsOABTXUSZhp9q1+9mm54I+u7SIsWoWpqumyz01t8clAyrk3BGr/ERb/Un3Oee4RioBP2N2Sk3l7FsYPXlSxpyfoCaW+SvPUL61W2D3qgHmmFMcMgPWBQpHgK/FHJN+Igl21mgbwyuxwzPLO9MCvRDQisAQW34CWPgM2r0+I77sgEF3o36DRYO6g+VCj8cAHWaQcUpw+kYJBlpl1NMBSunMYyhocwUgMIF7nJBrEy0iyqnntTQ3h76TVhSz5KCq5LPNcTINbpRcbvCnJYj9dl7DSvpXYVtlAODP82umwfsjiYIKltqMiMKFBRu5JklthGkuUKkmCq/IiO05Ubh7ukZALUvarWoxGQEickXwV8SVgGQHmV04VzolM1pF52f/ZRqp9Kjk+xSMMTqb3adu5tBl1K4Z6u15nJHzK/t5ofHnxYol+hBTMidYIuAA4qorgJr0Rfz3PmY4r11jL9LMmFh9hoLAtodq1leFd2SxE6lx0rGCfTjzWm5LkFN7TE+RRgPGhMI9e1Z+vpZdtRPJbv4TfkfCeamAr1gKKdqsxLxW7kytEjvVgkmMmxKQFlQ+EODe7QL/xOHeQ77VoL7BGlLXGKG2+duI05TzorgYryWU6KDQQyOVqMDY3wn/+9yC97v8S5Q6/WmNKhE7WytRadIqSx69TINyprZW5XVkR4KzI0f3VoWAtItI8/bfdxbzg/ro6NwczU0CVN2clpStkmDjt6zv5WyNRk+P7Tye1sLQQUgUPOLiFMSzrd75R+U25CKX4l+8UopOxaiE+vxMDfaBmLEwxZ/yGMk05dQMXDt3cN9AnjbxxalrWxVQBMgC0EnewD++7Ro8rFgcJahjc7cvQ7vxWY5f6z03lrJJvwYzMPVjZrRyVUXHp2UupeH9NY3d2I/xu6AgZI8PtSgwagziakHYcP3ADMmmWkvqN0JjKT+zXS2gXvh0gcd5Vy81/dveBmorWA/Oem6d17TgTraipS3Our1iS7UiyJHN7crviLCJzeMkSW++flA9x8M0FWhPTqRlIOu2nzxuSQSikAnkb/K7IbYXRwFQv54xfP4AJs1OMf3Ka6MjzWflJAD2yCrepBo5PadQhgEn02n8dxgAt7YFyJ31m4Sq0fB54m8YJVSIc+C+qxrQPFqCbOZ8KbvTVkP6yCjxWa2BoiZS2usTM8Y+wA6fWnxL6rQ2HNRINKrYMgXlo7of59fpkvk86iYaGdReJR3HRqd6KNuDo25rUFWoXkhFmE42/u0RZFMUQ8j9hEPlP3Wtjkf6zmizo/UwOfKNWTTJnpTgprgwxKFFqUJvsrTL2fJRETRw0wwKF+CHQzoF2vCCv1ZSAotV8MaKRqBgMWnTUU2z2ed+5bNGysH2wh9DGQ1gXKEqEE0uOz/tvPVrFxE4Sb6jhzp7aW35eQ4Vg/aJekWp2gs1x8yq2HvNO+8BVZ3trJzfN0eg3zUZd7ORYLxg96TOtL+u/WNqrNqLANSj942/pev+1ppzkjs1a7BGDxfqWbiT/eR0hKov2j2hu/+JQ8mqBrucmtWGBj8JqNT6Lb4DPrKZ3xb+q66frn0I7JeZDQVX1ReB0NGRNYDOIZO4rbGe7OkHK7NOdQ7Jp1tfJX94knof4lv+uWD6NloBA6FnOTzoQ5jTWUytTH8eWKA75iGL4xfOCx0wjhLbBWP0Pk8D3h6PEfJHCJJQzUJGROA8vajdaOAAt1Q9cwEQYRaV2Q5gHI/Ih3fc8aV4AmR5M1JSWGV481WjtMfVG+sgmfEOWRKty7OwnQ4MydFS6+gcbOmCADAG8v1uzjTBnz00cYEFBjalSlI3txXXXWVCXFQwLjpwJPWC91+HQJ89GzBcL9mT2ePWSi1Ba1godwgX7fR1tZ/jQh+84souoT8IRvf67DuF/1d9rNI8QTecKvwOg3dB/ob/FiWZzBiqMvUMhXZx3pahXrPOux/1pFZWkyyefdmqL/bixpAuQQi0jeg1Jpq5wLxp9wB13TUdY1PEgHek2jq/+8QjPOPCJMB6XxhsQFTL043qs9hgyApkz5ujSFyACAdBog/okrCNO09dZ9ZcFDCHKl+K9E8LBT7/mI+awmuyrywX0diAp8ZPyaQuG/4IUrdiwQ0TXxGXUj93KL2IXsl4TY7px6+rNuoRmhvXcPf0AnC4ft8H/wumDhUKTsVn8JbHM+h3yBmWrJ9AZQGBzrNuGH/eGC9gEHcmxTYMSBDXblfc8rl7NZrVSs5DUGPYUS24WE1WssQ3YvhBWgJZbkRLo49VEVp6RYPG1E2sCJ/USIgoo9JM8rdORKjD3iH8E/PgoCLRmMzCWilNGgPWfyyLaPice6OrF7efnj1l2EFanpfzn+l5onuQ2OR1W6QAUio53i82KAQqsUIIYfvVIz+2hGiltV8s9MtyPR5/Fj8o48qauthmK01RVsetchNsVG0Z5h6F8XND/EhXcDyh2SW/8EZnK+dnI4IMEq/YeEK/npTCd/ZlII4YV/Pxko5xdu+768a9+n0ua7W2JH0F2RtAK4us2R1dP9mESYglpC49VIRxnh4fXWh1bGFRRefoMnwiRMG9yrowGHI24rn1iTDQnim9r78WxI84XnUvSsWET0h3+cmx/aMd0m2cLuX75zPL+3Tit1AHCaCdJpsj/Adal7/A45DnyQ47rZfoEVSh/jSuNaNoQ8/B73XemVyTwkbyox3j/pi+z+ST6hI6MS4NF4Oeni2MnMomPXRtnhHKZ5Qb+qUIk4n7lEl0Vr4cs+pd/FtHLhd5/dwzTGxIFC/P8SHWS5vX8bZie9u2LB1tMu4LUPqPfE0MaTlAqi0PbNSLyOY3GBEqX14Sd2Gg1v2OBtv/bZc+9Cs2AILEmJBJHfUv3bT/joxk3R09xSnZlu706itD1OxK3S03yenRAHG7ni07VAKaLc6WRy5j533eDF90Ry92Dh3psEfCkplkVG3ZlEZ1HOwwXxgW+PUyJgW3Ag2D/TXak1AT5nZkbdMi5EBW7NDdXgO47VtiEGbsV1XZQyjyFY3B0cFHxGpPq282ApRYm/exGlyHA+7NpzVM8fYytnJYmHW17NIHDb7sCOtcnnXjTnqaETGgg+gYMHn/6Giv7YgLvljZaUYV1Lz6INIIjnVnKKkkqJUAQWmIiXXzRwmkm5f5QfBgfwFeGdibQFDxn5WtnXD/AdlyzO/932LG5vfp/uLNNeGZ8SDZiIvo3JfmzDK7nXsGO3AFbth9bJOswJh3XjbNLroQB5Ng0bwv/qLxSHNfXQ0PLtXyvUkcJSA5HC7RSx7lpdW+UEGncHzwF77EK8BYwavZQ0bV7ose4w7dIxNeKpnz9aF7DLtEID4lFmPOOnoHFO8uatXgTD4aqg/1BzTcKTwmpq/7txCggDJkHOY4sa3xZOi401SqEtFvydloB+JNqUqYVx6gtJ6X6oot46Ufj12jYEo4Sfy1U6R0H8ucAOFmu3cojY9dRC9P1hG4bHJ6QbQXN+qXHPaWQPD+d4FfMbvX6tVVviMR5X/brZN6msZAFBN6OS+gv5RfjRdsm7ZlhzZJx1dy6JPCMWoOJCTu8SijftRvJ74khOOhxDQgR3A+vxoIviQb9SpJL3TsvunQxfcocZialPNna8rimrffO0XdVdRhnxgsEIL6zxlEixD69pLcMV1ip601+3b/okXE9ZmV/42rJWjvbIECWIjuP9ULNQ4nuhp/90pNA+uKDzNM3O30++yPq7wPgnz0h5EtuiWyt8DB6bUPvVpan3njFgnGg2T5wOGUW6uztsU0J1XvBGln0HwOhUfvMQfxnJhd+m715soZv8DqAOAOQQAZuR2sxCWyrIO/sDMNUSshjf3B08w2yXRuB39oOTTuxZmXfQq24FgzLcaKjqVrNvmjRNj/nsaZw4g0P1dmGJb1U1Z6HYlP3rqJykGGJD3Wg02ATtXpbf2DYEswQVBILBIhFAxwIBusv1kdfBQu+wYFDAoU7phU8/zLobYFaTa4yxSaRwtf2kge668gKlkpp2KGr+f8IFiZIH2YWcVaQTVT2J7Ew2qMHCPa2whNaZOqeHr4hHdfu0ZDS0+/1MbMordByHQ01yW8MI11XReHmG/b2NHl0T+V1kPcg7JnchB1lcxX35KSFHmFJvWTREdWTdfEocAIOXUAF2aGZtph1apstnENV4eyT8cwFsGnNhGGA3UFXVb1XJ7j/owjiw/uitcsD8LbhBAD1hUf+2sGfTAY4jTuRB2X6sMU0vLucpTIB876bd/wDrJPUZUP3JtGCYMxHbzqyByfcCVODFjo14G1BxE+ES828P5EgchYuk+t2wj/SEvf/1XrNZ0VaOuXKMxBnfjrrHDXBzuFSiUKVbS83+ewAFwlYSZOBNpwesTOpXRyeXrIHmHJ+EUFY2wlWYNiSrffQ7YaxguLZto2jkO8UQ6p6khSDoJhn698+zokbeSZcpXeGFRvfjZmjR7qtiy7LHKNN+061z8ayTCffeoD+HlzpAhVDVlmW0wVn7sT9Ui/urWMrlllHEofVifckUGVgssG0g9kgBblohvbDAjUHP4XN2Myih4J3SXl/9LCxaWZBXiQu7QccgLmFdBZFKflqhYjRAs9ZYwtxcQCU3QHv5YgDkAN/08ZQVWpZ1mkkvJx+tZ0oyWFNYe1BPiBtsStLFbsmb2j4K1NajE9vpysU5JICeBo/lQkvhtSZUadPanxwwZXty+A9GiB88AwlpedtfoQafrGXT+TLjeit6+p+YHLKexHTgmMUTyjFO191b8RJo3H3vmBYiPAAAYBA2/VAxzUIKmimsGvPIVcJRXQdistYqaIur93DCdl3iOMfoX6Fe7t3oHcuaTPns0DlJxlX6cQFG2c4/qCie4lj3cDu4E10le5dhAoUAoGR+BeVI7vzK0udeSoEDsGr4iRJ6g5J9ccZFqjDkmndaMiq80+vFWtEpXsc9CFQuF8A+7QMB4iU/Mbd1VfXHs947Xl48dyEeYE63L0r8CEdhzgUAAAALYvpaABqrmSPQ+GQWLl2BFMzJvbeLjZanxcABYwbigG2Wmbxrlu1t0ieP4xdWOG6bIk+6/6IXvMRrc81yzWvrFjGU/GyeuJ9y+dKnuSle2ZEAIQyUjO27aJ4FBcgx/fFa8vk3uJlvm07WxcpGbODU7f5mLhsalgJG2STKkepOJjdQO2Bjp6xAcRN8ji+cKAi7iQZFWf8CMBiX4G/3KUhxXzYnZwVezWkqdsdThq1LL6rnR8T7+nn/T8Exq8Nhhc1dtIO2ljdIKr3y5UNiMyoUR1d+HB2OupY8Gle95OHyhR4wpx6ecLvTsfm+IldZrjNxijoYxS9viq5eaUGoh+T5Hxvk9gObsT/txPOTUoBk7VIL2jaf70h5EEuhwTYM/9DChNS7J+rt6VUa9bro8nPWxq1z6sAEhVBnd7X9NjLMdls4dT94HSSl6voTLKOJHl/C52v4GBzw4XQVQRIk0dsyVQF3LBh8xpnORaNW7mFsSF3heKjT8aOvfPLKywQnws4kArFkAko50eKQFmHlZRfTS9iWltxAv7tdZSMoqxd3Iq8MY5vabycU8+Up2y3fwgLDmaW/+T0GCbG0KCG9OSBjgqxkILqBSPFZkODdXqb4tgEkafOCiVjbVQCWhQ0xWxKrxuol+b/HC+/DEawOVYXDc/XIl9nbPu0+iGJZ9E0M0Gq2/ZVUQjXWpLVoG/SBIT2e/7v4HVLjAN3pgbHuJozJsjaXoHqiIHFTikaC0k+wzdA7ZJxRG33e5HIghyNHfe1P9Zxlb5e1UA/PdrxBF2HIrHmoasFKhemop8eyDjd4m5Cjzm/vkaIMCpbWeZrKohBSgI6WTH+0uIPyV588wTubdj2AFMbsszVT5KFKg5sgNOcOJe1ZVmfcMTi+nP7dc7SxGrWNRiudw2hPxJZm9+gQeeFcta3OhbENr5P6yPMzcgdT2x+r1HYcer6Rx8/EudNHGfONUVY0tXppL+VxD7ya+WkidrVNTG8FDqwqjnv3oNaYyUf/Bdr1YUzHeXzg0L3G33wGHGxto4/nv5XGEeNDxFP2Vp6m1bPckUSCc4D9RKRhyL4Xw7AoQ5hYnEH4Oaq48DkPlAkstrpCu1Y3ErijaOtdxAuZiu87OzYNuvgaiGy55fqjt4KAeFuWQRmRYFbUVAliyAle+MgAdL7VoMbACtqr/DJKob41EhNaj/opLUIMlhNeGwCy2VxtGA63kH0Ldd2zJsh1LAR3DqaX7hCh7z8VjzPZWqSwtoU2IdNEdL62R6iXchx2LCE/lcNovJvQjPMU72HoAHUsVBM0DVQWWwblBN+9oZ6Ntw5AlsyoF1lBxTvPUKxLIl5c1Y2HU0AUA63O+IkNglCpcJct7m9mDlp3/9EjZjF0CnxJ1xjwOgDEHR125tGvVr0a0X4B7ivrG/FKJGul3Qe+0mmvzjybc4TabfoJrczmLAAn4yDwJzqPwf1JPaHrF3WDijcxKmpQubKw+4wpN2/bdSPHjMgxYqAM/3w+u6l/8UTtgGF1DPnH8CeX8PwZXvYM6540pYnugmRy+qRRuuPrV70mU2kKS89FGK34uGoUJ6C3yInsV5m7VXXLP+pU+s95SxOj85S9Jjo2wiK/lNrz1egj/aPgHlOzRD3cxpeZ6r6Z7egxXUOmyEUxo8GvHoGiQbCjpqwGxRePzPapBJADB5FILCc2Owgstqyvl7l0tzD0UhS9YN0wwjcKsniu0cc63vtto9Bdz048+ECEzfuXXDvX1K18rOQtTnti797QO8P2pROf83EXU1OmkzTr3cmtcbNvaWT/JjdemdtQgCh4VKSfUbA15/vOZwUANXbTa3M9s9AwyeFKv/ZelpnWvrq3utccZGtPOku8aHh2zSgoIzoT8mBewY1MTaIhojwKMMfI9c6TSZCsy3bPd+cGD3neQyHCqUbqo7p2epUJb+oLQIJlNJxcsUrmBZmj+rpU02YpGHTbDucGo4q+8crtzSDK+JXjoQP1E7mssqBZYJyVRnFX4oOYh3nhdd9Al2k54UVIVIDlNYi4+OSyZTh+0U0VftlcwSUYw81fOapE7Wb+g3fi/VdfwU/crLhF4nD9cYqn2qbyy7ggKxljkPLjjT4NS+G8g64WMjCp53Ox4VkX8jo1VtpgiUKX/1aNa0fpIZo/+U6sljlQsFynS6g31FDX6zSy3x5OwibcR0iVzoZXHa8RBvIZGx796n16XvDoAHx/figPMGBdOQb1iD6+nnt8gTNKoM5Ezhf1K45yV1bRIukaRe8msAlBsPxlmHDTv94UC8qYAG8pGI0hUMkAgA/doKR25aXhiWxPzFfuRsPe18/DKp64Sz74cXWTHWiCmruJYpxz868FP5G65v0EdRCvNp1LPo9OplQpBYPpo6nNkbiytMvij0XN/mDjKcAygtCvLm+Cxt9l5wfaWCoKHsBRVesawXLa6Xh4cO9Ao+eT0L7RsP+JVS7U0+13P4QAvI6hyX9tiE0T6iUB0byPViXiVSF/+oE3+cfqZmwj0vf/QNrz5+Fkv5nAsa0OTpSKsrftDRNpo9JO6gQipThnUp/y32+fnd4dc6i1O60bxFc36Jpzhb8jEzfpOwf/WtN+Pjeq5duENgircyHqkvU4X+tejxwMre3Vy4G7dD7NYGC4YjeaLK5EJrLICpXi8sKVa9dO5gN5iTsNK6WDgKH67sS+VaaACzCQZktb4Bytv1V+7Fmw0u7JrXp5JAPG2hHW/kIbARj8h2nZ1NImbY5SiKTpasstmR6oCNVXZkFnqaILYum4AJXg9sYV+NQ9F9pvaiv4mlu2XDr5P4Hw8NGB4UVgn9i187BRPL85lNI09qlnMRk35djtEa+Qpb8sJFvJF8J6IWoFaIgfnsmxd0vDBwTzdsPHoUHXRdNMFcWrShqX/AyrBkhSRpOny97ZMyAm/0NrkiwN5l3KJXjVVad1AqlB46wchw8P7biZabGbS0g1irFl8XX5fRn1EjWHSjB6bpLSioGID+QH6Ex38DZPO5TSyV76Gq6qP+xviqSESaUMxvSGjHfMW1YMFGJ9+xfQaISEIMeeqkqEGRvsny5PTR6vtpIEkyxHJniJY//Z3Gptx5EOJwmw2ESFDvxHaPU9KxeUYwoUDtTXaL31jJpFFHe/TMlWz8u4xTh2MkFab3ZIqAAlCxzUOPtLaUkGg0d9Y6R3nboAp7v4V/WuQOcILKeA+soL1VE1s7niqC0NqvJjNQUvl4Ke6UOyyCRs+mMhN7TnddrqSNXsa88ms+/XB+yKx93N2ZHfq1ukb+BtfWxfcNUfJotJPU0t1mrn9PNLxsyhxXmV84sWHNYTMdxGOFTFoHsyNfuprlh0LAY4U8C9fh3sIkclZEwhX24bNUhoBW6W3+Kf87XAUcP61eDcfsenlI9hiv5rw5lR/4YZiURwA0d3rEYGiEKK8C/In4mzxr1BRVgeyS07/W1H4+uf1fUKDyeHHjRS+ZDS8DEAAczWR3XnQYA6xo3UcZtI0brBW/FU5W5pWN073/kaI6pMiY7xqOXmdiSK4uG4ValBUX24FCJ47GT/wOfYJFn3lqX24PUgOfAK8sZ6dk9wazVKXA070TZKlWelsQDSnMF6EPamU8zJtpJ0lklwXHUck7i9RKIQPvSmWzosPW/DzS85kwxuXFYsN02I4o9vUfuRYtj4AQNVN6EVwORPuqHikDH403QM4JmeMeQTZ3m6KiJ1CVM0DuE/1YSiOmOo9+0O8sFCdJEL5vbTrwIzOiebGy062oVaX4hyXFktkTZ2gsUItyi0iV//LXn35I2MBjEfxduNykL7i2I8Dj3FihkqEjVhqxcuMn20n8g5mZM8MzIjGRpFfClkF5u/NuSvnOUhlFugD6IgOaNCsFgs+5ZKz/cVBgoJ1IfPHYYECThf8kr0d6yLBDaUd5MI0fGutv6m1va3kX1eBJ6jgl285jiC6niaCKb9wA6j/g6kDJ/Exo8YOmj03QOpayAY+bYD1DaKc2MJ7BcdaONlND75mxN5HSDQjv2VlxHWZNjvR2MNQza1UbRnP73/0I9sFn5DQi/tScYib3luzHxkBMBBVEUDnRcTWgsjct4KSJCJKc56OHOAynn+NiFppTKl+kf08WMveRZsImm/1ZTrx75ceNopTLnyrefaSsPv6IqPpQfUwt5k3NVCuhWzvLLef6F75eyOvJ3TBsvPhN7ot/ZfkwzGBYpc1ylmCuPIjsoJktROa3mP7rd2WD/itpF6FqIrd5fyyNyDjLeo0nj8RI8n07usFt/VPJRXkU/QQ7tx/ykpSIa8IUBY5UWx5LuvR4YoQIcfQsDvqGhi8KkTL0eAgdpK7qfvcCJBauVOm4NF/PLdZuVbV1qiwS9jZUuzJwmAgdnruDmsAw17IoXg2EmZlbttKDXMte/1RDcSUNsvMAC/3Fuz+FH53h63AC7djevcJ1RxpM3X9OJdSu+zlAwLxpkf/ikRyR5GNb+iafNg1Kt1jYEoSrdGV9qhUCoE/sVxx3XpbLCdrOL1/Gxv9uhL+VmnaILWdS6SkWrCy1FyZQKx8nz4/BIYTi/BG0uC3H5wuRHgkTQigUY68Uo/TA4pNSW4XAJ+4JjW5o30+nkMEohYzzxWJMmh3ONhcHJU/54pO7rZN1q2/cXoLza8QnfHaeHEl4IH4BDbK5tVfJlCXEU6mydkb99EY1+ybR0zu/+FYU5tkFyznBEn2a2FQVe7nC7WsC1jl2bVKk2SqIm1Eg2SL7d+zHyXKnLJR8ee3uM1eccRVVXH4ZrDbnPozGh5v+x4nrHUhI9pK8SCQqXtwfpc1XhiV1g84MsT3ikcpcAUasrswjd9Tw3oBi3MKIGg0A5YOk2xiUuZlric6906aUTSP4ttAvbyTmwg9Lj1ffTE4RNcpTGiuxRaDMgfYp7pd8gHHty2jrMwcajOclqEfVRxkHWgnDE1O4Ljw+2JQCzqXAc+POxQZdTv7uZInlukwYB5jo+9+HV29zUABVI4TEN/gHmEXo8bSy/rYv8EXIJxVMkx0LAwGsdh58PD6qHJ/y4xfVSxaH6ZaAzcxsLDuZnQlgL73pbqviyba7+F3axC+9peExkIG7OsejFufHTNZqyYI2exhrqLrn6KuLPPlmEfvP8yfmn83K9D8rMDKquStjSObwwSuyrcmO/DUCE1mLtJOQvj7Nn1C6WTI+okHuM5tegPv59NfpR3Ff/F4fOOG87L8UR2RLYU79lbdOJPVieJNGtfDLGNcEt9qNkQwVuSF8PqMMzm2mZAOg8vrm+7aT/KuDabpANX2/oKdbri4cXRGHzm3Q9wlMiELVZ89okz1TBiMn2JVyzhMr0vVWokk7ILWrEltmI/CTBf9iqf0/eMsGMM+1Yt05d6qIUt/tnwQJDbnwsdC6R5J9GZyCTYT9te25ygbilcNQOqIjsW/Qt5uBjclpi1PnNMwvbE6gEkMHpLXTmDEqyMuCaVJum6i6L7CbvVELRQxqsk6lQAYjvOFZ1iNQ4DM2bqhgsspLyatyAjrqHxSxjy+kuYZ2oXGD16/YFNXW4mhIvUl4wgBKF+O4xdCJKGbUjmoK3MgcgIZjg1fJxKwUxdp0bcSOagcc9bGq3kYqi18KL+X60VE9ndjH6AF3GxkfRF28oeiFgl9++4LnaSzZz1TQ+ipGShTQtIQEF0Y4CZVBPaUSLyMdtcxqvdA3SZUti1cVZrF6tU3FDff62YlDQKWpKfHaBpROfeOUQXcS3XxjEZjvjM7gl0aQABt65l8dCRsCZApmL8UYoVhKEi3HjJ649Wqqv+snmyHva3iCm9GBj8jdD055RYbkK71rfbn+13WUCmvKS2LXy4rOz2bllRL7OuG+yIcem/BGBbtz9BwlBwIihXgmm4uQnxq4bTmvZswch3eFCafnGclEAZIW6jE9X7YzJ/U2RqOxXQ7Y6yHhzRYWkoknbE6zPOU5vUR9kZlYp9wwGJdy7rvec6lPR2HDnYJBRUWyhVkwzoKnIJTfbatxGnL7wnHp9Inbgi1If1OqCxH2fItUKXObKAce4gpa8ImzOZIJWUnT1npSiC/3vjAhBg+BvFKB0RYfOk7uXXSVDEXbNvaHixv8tiF3DHF8KBBpzf622i1yisLIKbqLBdZm+eO/8r7/r6mzOkv+3hXTlKqRLNkMJTuo/wV9lLWN4kABgs7HE2+dytv60pNRk+c1QpT7tCBMxaq/l2Zu6YR51lOexC+vIy3iinzAz5PGAGRw74+OkOfP9xzkF2jqaoQNrJxuinT4w1Tk028Fh5lyV5W8aBqmMWo9YQwP9V+2bHoZJagFWXa84b2Bc0blRmIhQdyY85dn52aFBHSNrBZ9aKFEr1SOQxm3exhjnebmi4UUsRK9Be3osSnMONCa9CoXrvkVve7zQeeZOLAFYkZ046IASvyvxAeRp1C41TQ1nE6VRIBGcL/ywx+mFa6q7myxKWdeeQkJbdOZzv0eJWdeMNd5cYOgv0lM20F24r4mCPl3Q+YpXVNT38m39r2IsK/SFaIao67Z074CF/RTt76TGa8+m0bhF9nI/7WS/VgW4AlLbfh8r7rz2d0aL0rgbKMZ9TCdfdWoqSXXrlT9oHanegxBuAnglwVwHLvJeO+RSWZ2LPA6Yg6I8p6IrEn2MgYbvHQxlM7K7bA2DhIDiyhZA6TnWL03EIV8OMy+jvE34NSsfOls88wrNjIBFr8GknJryZPLy1C458pmA+UGAYYxLNKGdJXG7KYjVidHILTJYgSLi611pYIVe10t66vpTkbVekZeHXFLEIOGveBy45nHse4sh4ogQ8ceWGclsNZGqsw1JCBiW0AnqbJZhjllJ7ZflStuBNtA0UmejgzMJeTrWLFNLh2vmbwpzTwO0QED9T/KicMiAPzHazgxqH1ecHyqa11mhsy/OoSSo9zTGVJ5ABMrm2tPeY4e4nvGINyAJKJOxjnQHPWCw5Zxbse8sYa+FWgTwNR98NRNa9Ztfnno5MOWLQMl28VcskiHRNcDAsN9h8N4849sMLf1IXJkt7iICWVm7FwHTl0M+Zp6ZGtpIVklfmjDAKiKk/NknxK0Jq78BcwrVgf/TwuwfCAsIEJsnGXnmqbfT4Mwv/7S5GIdGBfU/Kgixqs+Tid+17Psrz3VkB2+YQzy4qFrlCJAmY77ef0Z83dvlWEzMWYcFHVDGloWuMSb/r6INMwXNTZb7bgIbxXXOPK7wlUXUGnnZhZ+bLglfbPF6ZE+1fXwn1WRvxGIowAAycQSYtVF7FpFMSn3/gUIdSoC44f5SCEc46v0+oXFMluFKNjRz/S6JfVH5BYyYbuyzeLh9SeQ1Tlj/FlatZsbgP8m4wAuXNE6E2H0JEVj3+M9fI53P6dk+sY+NFa78C09Q1c7l5xGdC8in4aXyul+ubi5eLJdcgAlRMEeIJBjTeB+YF33ulLkbqgp6XLEe/3T+9taBAgyXXxZACB0dpp9y5TnQRFFGtcZjsciyJ+MfVMISq7kT4s8WGvE0RGKlNRz4ZxE7swHnUEqLG3zBTDz/zFkbl5G0mbhE3Q44M9TwqnP9nUpc0N3/sMaB0bJYdmt1uOycZTPTjJw/2PKdcxwb3LQuKxbgrzA3CMihxTsiDzOQg8cUjYf+7kOqX9NfSA3OiCHFgweawhZXtDnvkMvKxCVecuikkPGztQ/TRYL9AGjmmt3LK17ktF2sgQxrCmFi4sB+WNNfuf5nOSqMKqMZWMC8tY5r4AmPNaIAQtndJlxmYe02UW+7lDJ2XAKGwnPzH7NTpSNm/TgQkQ5VYwg0HpZW3ws45xFwPT7NNOmK1OBY0tGvrceVMGa/pzl5URUujzyersEHsrwtcW7n+auMguY+0WaNTgve0SXtBlJOGY+TQe7ZdK8WtKaHkvO0FlkVXjHL2WiZWIL/ZWo41UWuvj4NtxuQEWBYXWQyBI62sMouCABu9lWydLmk1NJp6w4o5wimycgxRlPCohRDDrM2uEuzfgrKKGDa+rpNZzR+5Wf/BADjgpPqoQy7c3W3PCjcyOA+xbCPaLevhrSsCU0JydrMrzIweIsZN12ymDu6aMO8m9vydmLHMmpwqBkIk8HF38e1YKJiJlUmA+ruNg3FMw2AaZ/V6CONxEYLVzVmWF9ieFcgVxXkbDTsji+LtrYgErhzDztjKacEn57evHedHCaNaPL9xKGszUWDwBnflEGZD6+dF4w54Z37eKzcJOvmwqnkXxExcVhBm60bwnqKk4SJcSD+ySK78XziSz3K/Yh5BHl+Y0kzFevS9AtGRjzYERBYZsmownm7oWjy0i8iJgILcLf/61Zcy4vvL2fAVqrCGIVdduplpb23EvC91qUutSddb5kx2d0gUNoZPnK59rsDVV/m/BdHQjZJL/+0WGM3ZvrXxdqWdnL1l7QEO7l+jom98ofP8Uw801LaIi7KCbZ/YIvf9UWgt404NQ4EzVDs7RAbb0qx7ORX9lB5FfvbTp1HS6Lm3w5/A60BG2h7JakQlk5pF7QwKBAG4TH/2h7Fuq0vV+C2lF+dBzEWvNA59dnpGRfo0qfECWcBnRUMEoBZOTYx9zU0P/z6mGF0kTUJgIuVK98QwBzKBwmuvuQpcj8HQeJPi8FAx0unPqJI60+5v2BQX2R8lLJcXmMvkwuxzcge1eW6kUrffJGGciBJkD8PcH6lOq0E7XjNs5Po85S/Qri2OLeNgyrScouitoo/9vQ29DJCKXPZ0ObBRlhclV5sRSxNcH4h3fko7Scv5bzjmW5/cTN8Io3HwjrXxSyt/hoGepSTPCCC4vH+vHbTy3Alv8hQ9e2AFftNd8NMxeXX2PjOhXbELRXfkppU+lVHzUdqO7BuzxjLOnCUi7lIgYtm12ySyzGTlOVF1Xkri8+ekveVfhnkew6Ia5/hqy6/E8XD18gzJNtkL64j3VODMFWFFsMKoPOvzpPnkm4TmlpjYDqPzW/oyJ9w2PJQYgF244i0Hr3L1AR9Yh+cDVNNrVqOFgI5Ys7R8XACCriLKF/7Tm8mFZl9xcVEzWU18ElSa/YAp8T4UVcJPJHPq2QVj0+0+ZuL+qqnNqaT0Jw7U3C/zCp91cf0zNJVBqakJnb1mHLWgOFKYwXZPqZ99/6GTOGwtuUEh7AhFjXWMXZTkcpXrPdpKJlWpieGzK1NqHs5Cld1f2M/V8BeYbjKNWXkbJ52FcdrnPrVHOz632ENpPbBysyLZrRkvFtD8kx/gcKoUJujNWP+3XbymOSuxHLkxVJlyyNVAwVYWFaZMytv9GuuMNztS7R6mwZM7aHJUxZOtFgWV7F53/yp7JWVe4EkpXTXWdbkkZOdLzzLWg+q0dKQIxZp4o0Z3t1ngyqpvfeANN1IdThAi9dWBoTlJuGO0mcCSxK1U56bIyZ798kwZwvpTFlEUD11pnA3MBggldj13ClSmdNqXB+LKniq+Xm3h458usyvgczBGMTZ2SijoAtvMJYcuxrLOucSOSapaxenWSUfGC0mdg2Xkw/FGjszVD+s+444F5+KBIOtZA3XHfedzr3OjY3qoWYJGoVs4qOyQybGDvbvZIx8slKlpBAkD4CWDLo4Z924MWTmjk9vT0O21DTuoiVahovXCfq7pRD/12FJ7c77EOIoTbFRFwfNfvFOoIRtJGZS5R2Lt3k82oh6GFikvEiS8wSCLh4Mjx4CR7H9zmWrbDbhxJo3Z5xr0LXKQ7ts7DPI4Yj6mIus+mqeyHjqdt2rjpNLIW9wkIfKjA/gPPY5JUz2VsfPnLBLiUHAOarE7XpOezfQO6Aexl98ODYF/yMLkHAQgLx5doV2Anm1Damw9ll7ltZUMxwfv8/3zVVJoUYMWY8oIH0g7MrbeBpLBxzRAbfwLfDQzTQ8kGBeCe1iEENTDhFPEbUQWwXGFZHRqIYYOF7QhQNRjSIUlmWy6yKsRHDqHHhedE07Up7dBISObTV2OA/EHUYE61CmTjqG6msAEkmm7Yj0M2cjIpu0FkXwJcyVrdWtcurqablzOEFoMjpremyvPmD1lu9ZvhODZoilhXX4Mwgz26jly7NcJ0P7TtKIzjO/in5Ud6HvnIKKtSgJk7gSPMBR9k31qqbVud7311jRDb79S4AzN4ya1YtGcr1AiExVuGdaYFWFMG6ESEw8g3x/eOWKOy3IutpU5zf3jBHUdZYEjuiJaHyF6EFFpkzAaJIn6wG/4G6JrSdtqvKISz79tLb0vQNadCxyahALqwd1nIzvvMk+VAzmzRAcV4kFA8Mws+atwARdzYgfdgf3QJ4Hbpmtb5ruPcmAzm4GHmLWvvLd+vOu5nPc+3Rw+nppsD2Z7AUuAdWP4lGCzV8Al5zW9g7vEiUNVxzWkMFckJ6Gx2fd77vGIN3BUFZMA0QlzeN++ZiC2uIs+xN88fLDIy4JOFEdcsqts9OUn4YQXhK9v/Q1hDPrtlGerF0+tVJfn/EUo6koG0lidfYsum3U/hk3MsIUCrzu1HgXuOnbDBd3Y3YXeQTLvmbXQtzJ7mCnpgiig4fEus9QUpttLj78IBV7a3/FlSIgaVwlhZPCHj89FaAVcAuXq6kLV7VekWHiAisdubvbcIhVdc9tEpbhAl6Qnd+AJpti3sfk2es1x1lCBnEXJVX8PuDzNPEd6rUK38Rj33UKnKMhXH0KRmT7kD23gdCTZVtcIJmNDlHK0t8UEMO9JFpCdluzDpt6t2mJfjUOrE4bW2HuzBsBHL9x8nvz+WSjAKCRhDKwrDrxt337RNZ2ypoxNsrusnpbRAJDDT1uVhxb3FWNNGscsLIOvM3VYOc8S92JP9+hdE+wVnmvLgGSsfcYiHQD5VnmNywn2B3QqXuMHcEr48uqVCK5UIqtkxPhcxoSErc9EbdEZggN0QlvXkI7dm4BgVnTDOGP5P8GIuVVZilOp07WHSqILahX4QebRKJy/PqJ1RQTWnCJCWcROb2+ij0mL6vBSjFvNTydXhMpiLy2m5IHb2DJx3A14cvqI5xP/z8PXvJapA8cxqOKuET+jKnGdb+z+vjhSUDaBhjful+glHaJxWoAjt7KV4AHOLIbz/2L0maL7ZwDH8KBIdPOKg01ZYQd7FA9y0THDUVy8xmnVrTPJfepZXgIzEI3+I9U2w4bzpegMGRakORTinRh64AOh/pnHM2xK4EkI1EAVrxoqgQobQc+8Xzbp5ytG6Dh23MSxJ9BcObm7gb22PPa7FtOGHW7bnyI7M+qDK9oFQE6OFR2tMD4iIlJdtvctNTk+pKRVJRVFaG0PKOwZRZ+0evKgTXV7unG81UUmyt6GpQwirhRGSFTMskSmWxLEiW2WTzBkXjScWJ45Ui01zzL7jqZ1D8jj8RnO5rTjSOav/lW4zWiJUZWbe28gaQ8eujuP0nG8YkGoBJ1FgqzZMBeeaY2zrdD6i5r4rpIDA8vUf9+9yJEvRHQxJhiUsARxZ4VYvUuGyoPFapG60Ov1rvU2bWts12Ha7F1EePT1n+ZBu2XXbjHVX2w+RWMUOnTn/EjNKiTtaoo9Dq/mbazJvQtxVw9iNZZXECxQWRM3/PYcdzPNsNCoLqaP/C1rl+Z+OvG2i8eHvKQeTuc0KThgP8molJjWuYFJLMNo9g0X2y6JvQyFTEfbZ3A02D4uIdAQbPK2ChZ8EicK0dSOHvlMJdLSMDsA+b/HB1WQpmBWCrPiqaIEXaP66TZ7MdSq9Wp6JWUWAZKAmswmm7CcV6uWMiH3+xl+pEI9dU2uQTXxcXmba6WkCq4f0BwNteyZ9xj2HkGvA8kUJyvQ2w/JrImE0i3zlJQIMVtcOy3wG40KLJF/F1pt8sI1pPQaNM1wqBCFbzsuYFyr/Omcf+dqvr+QIfJK1Q7hjVS6mEWCiak/9TL8/wLszzL2+/ptGy1dpHjIvzdNKFEVM0S2Sx5wX/bLLIpQEPCXbH9nXvAPzvkfsSab0Oo5J7FI1nRLOz7AalZxcSzRordadj+v1sJSwUbyH9+9pTZRjr/K3Li750MQWu1zmWb0TRwb+Cg7xLunChO8GcZfTyBFy7gWNpDWtrIYAJLvjAAA1cMlj2wg36O9o0B8WZvf9liq+HMDuNktXhQmx4sZf1jYsk1VstLYS9pAkngNsGckaB7YwDBSXDavc6BpTSszGWQpPKXV31czG4/TyTdvZq67iBI19ERr9AZPICVfgJrsRznzXj6nXKsnWhVMHLqP3Zm1SIOQcsxndnpv4QlpUzSAVl+cggkYyfWi9R8W+sua/peQ0UIrsii4LFaHd9u6sO/4d5r2SWgXNUZfEMKOkRfdJpSx8FIdqm+pzFYL2WIiyHsrFSLULUqBfmJSo7xp5h0zwAIWW2uFLuSyU1TiGSOSHkL63h2/Xg2Shq8KH5ctDv1bdOqie3VX6XM/fJmgkpO/ZS7zEcRBq9vuC5xtHPT/mcDfLuKDYidg8TOR55Hw4Bpp04jjU8qy26kDwE4OC8HTsW94E1eUpCRhZuEbhrQnN5LzfnbndrXLlhsh64cNzHTa2na9F5weAq2EByZIbygvJUaYfDDPFi9AFJAYidarLiMpQ8uB1ca/ANuKNsd6xy4WVyir7S0wUbTKBoqUM88IgZuKUEg98gSgzmbyNeYse+QiMaaK1I3wv9HY1N72kEhhQIkXWWWSXT7cuwA3vNi5PKRWs23xYZIvavGZEGTABSpUpS6Y72o1+VqKYm8IgCrpsvzOoc5h1gNgZAlfjpAjX5fnEopgDL2y2B3LfZ9vmyagQwABNXemIwCdtSTmOp0icfGgpWFlnur8f48Jxp1Q4tejRLcHQqSI66J96Zlu41kqz+iFdFlS9jm3rqag9iyzwf8vWsbW81lnu7xQzaLVAMBUNHSlYjL7VsWX5FDTiTJkoxG4W15Mv9D+BxCsHrzLQXj/KTCqtUiLVu4yR3F9tRlhJu2BCjGfRUIwdyKfMR9g52/HQ3nhnyfNXcfQxWCxdXGspBdT08mijRRFct1mQkQGqrLNgy0A5OrI0jbAtKZuC23S2HdhRr32v5hGArY9YlTaI/dmHGWK5Hi84MU2tByrO6Err8TYOS73LKlpDPykkFf3vBepYyF++mxikrlSB7yKKbpjcHSE8xhJhmKfPkSaF3OQhIKJvBLQ3wW85miJyW7z/XDwU4BGv7IvbNpWdcra9AKLFSEHPeURRmOolyX/nBwLgOizVcmpYsgKo2uWKprvPhlpqeFfLV7QwEaPy0oS3ivW7iFp9MQrv6wPCq7/8qoW3x/pn2LazAG9FDLDCb2/L0BIwWEcjs1WtcB8pEcqnfZ2Qmj4DtbpFiagJ1z64ROdpe+H0F/H0Y5cNyXmhWPna7ALWcZSfjo036yLc9ETH+bBVCHLqh3gbsUv6KfVK3ca9epVkCKmcC1OVfwJx5CTK4WdvnOfUC7CsxH5w+Sg4/CJkcg4rnzhJGhHFZ8vsHld7ie6blZGbKAdVhuLKOWVIWK+s/iF5OncTFdf7ZE1hnjyOj1RyRiOlHpmWPrG/5b8whLhVqVEaulnpuswZZbZfHzpD74EuTKC3IcvmGdUaca2zHPqCru9Jik2WdA5UwMAD7B+Q5+nwje/+KpxsFMRSqFK66NpTy1G7HyxuyAu/OC2ZRUOa5UO7Rf/ErC1E9Al5quw35Ichk+/5muCpLZRvUPUPe4Ae6Rje8Y0FrU0MjK7ULGrVghNWurq19x0DRLG9ivGaxmnQASNudIMmwEPfJvO97UKr/xIiO+3i+O36WgMP7teHVRx7MXWlIkqgmNJ/EhO4ZFqqbn/IMkm/kmws8p0BdIQaGISQMjNAoiCxY0ZEinARJqmOILEv419yMliR1kGfG0dDggikOqem3u3gUbhh8l3uK1FdE52gd/pPXnQdOJnRWnXkN80kusJ1tTntoKhqxqNFsqoUYJFvwxjiPUWUFdpCzUTTq1DtgmyW2eozc2FBGndN5llbWeYvxbfHuHUyjwxbMoB3vZhiz2r7Xb27UgKrNlBVRcz9r450LgwIC7/2CXzF+ZFQcIwCXjlXNBjFgaFynuoLj7hK1n+mgO6Ce94CZKTT0dhnARmCQnC55Xg0/KT0YZusY2bKFDhwvrdf3i9/kGnOG9Z/Uj4tZ80NgQ4UXLSHvS/WsKEb7Qd4ohAXM5AghND6Dl0vaTkIOrDfVYQTLY4cVpemwgME1VEUwInzlahAqF0n8ERLhFZdNmplGslSh28XxJKJL+fgeu6bMSNr3dp7+8P3nOCEPQiQ9HIqcuvjGE8nHdM4H0q8tblDJmKGWnmbfQFGNNBZJBt2iQa5UUWuDz5KdmeB7ZP78BRWxrvfGUzqMh83wapbPOg8FK20IgdviDlY/tKNtT1DDI1+Qo12XgcMvwNsD5itfaIO9zldhn3J8wsdrcxTA798SMoQHeXDKMcG4bC/XW0/l5SPwzmvJEHGO47hCpXDe+ifb54DkpGmbHOovqJitenOS/mbDsA61b68O3FrswaLWeMrwn52QwJZeZbsDBOf7XJHQgbgbIS2Pi7Lv1yhhIQzHuWEkfe0rHe4CyKmI1zmS23JchQUunS4U786k3fCxhW6zJIK3PusBZd9bY4jcj8QSpFF43jGu3yX3ML9CkqYDZn8zhlMR7Jko0ofEoMxWYnLcDURatrF0NPNsGhosfD9Pi6lopYwgdS8KrKCP10Y+aWqFMOvTzMDPZ5B2idV4feNh1MoTBoju3C7LLntdd0tu31VKkUvMn+ahOKcsNKqXk3sPTDfX4jr462nH4lUHM+E40Eu0NrJ4Iv3e8W6dtxQXPr32Gd1yjMoasuVTeX2DK7ZIT99XLA7Z+HxTlurY6OPrd/PXsd8JvDzY7RkrP1dlRKzOpa20OpwGbUMHg8woQMRdNpftOeSPku9HbuaY8apWeyVA9VYg/9iwLcJAPgFRObb8OZPR9ekDxEqsint9Eq0VFUfPTMDiUnSGrJkjCNA8UipfwT+kQlMP0VobkcAY3DZWpi5gL2SxDXE6bbXQylw69xtlkmg/l6+qZXBcDN/HISZXoReKY1X8fxbw2T4awh63xn4EX33N+2fdD2vQIR08ewlKIcJlgd5KYT9ooajR2kCJrwyTINv6pGMBYM3ZkCkuLr+u2EYuxwZlXrZUGtxEI/PVj8PWh5HozGhbsjRzMrKs1MCFgt/wcm5stVdEjqM8G2Brgf/V0wsbk4xvwGupXeBC/5ZlF/vwp+9+FKME1kYrNJA11UcdfWXfRGmDYK+WcUlAO8e0Do4jJg59/t+zbtNCF3w4WBvetWVqpneQQEUcYcdQBWj8cfeXHXgJCR2QbMVvqjm57BcXDF8pX3Ch+AqvVVh7vA6kKPvkWtZbMd05//W60CWDQDexscPR6SxzieOYZlCG3cR8Ot+KeUjEhOLV8ggkPpUZKfaLN67GrLDs00KzutC4aL4FGi3Ry8UQZbEFCJL7P3LTI5fZynRYVKheFvZfFQeUl4ZOhFebkl4vAUXqaKowH5eXXPf7Aih2V30O/ksTZsHSHUcRWtUdBGY5hj0xcQpWznrqWbWw5wBuacwkaHRRF2wsSoEGIRYppW0x12nvOgrpObmty2sD56IfLhBp/DAdZOLmlNOOrOWb/8z8vMbrAqLBZZiptNV0gifftZVdAh4u887/FyrAJvt8bvAa5UoSvk7gnV6Rjc80HbrBdzv9ix1J2ZL+U2HgbqEIsmkjezMyRfK11xX00TFJ6D6RDcvCUgemdkCM3hnf8pzGlneeHO64uKYIZ22OEr6SKbTut/7aOTzFkyJLMI46hlKn6GjIocY2gKgcpDK7/TBA98If7g6JR9mjhYvAjFS0PceA9EeTCvZSe5XEL5adr9asnSEi7NtBb9H6ZD3WUANZ3BzcyvQX+hHf2cIxgGtDJT7UNZWNjW/Ase1omgEnCc5myONrqc7kA4118UExovkYaDnGwIr6MNdTilbKMcmA08DYq9SFHb9KaBiaEkmi+TkIvTtQRVAt3Pqyq7KEayFZoUnPmryFFLSpTq0IYD13xLAtJQF89RvHlkOo05Ozkwi0mTcdNU9Eouul7gKxvHwepK7fuV9GoEy7NulfNZ5eqPUagDThcXQIZOm3Hcb5rNKGUvCU1FB2PxGCJBidAwZMfkbvJlZynjfaGCnrLFJ/T41/H3c3ubGFsryh+DNV/EewVhF+llaI/W3hFKXsrULAucpwVftII6rCTg0c0i4Hcu1YYC8GSBuDpPrI2l2l+9f9uh9R00UEr0HRMzwdp2oGedFdSg3DlinTD6+RCwSy6gX0ePg3BSHczDmd+rC7qz1u8HbE5h9zXMAKeya808i/kmw5RBAILzSECzj/Go66F6H3JEItnWO4kkAPZH1QHrV0GSm2CshzpW6aXgVhCTwlpXxa7UK/7Cnt1StSmkt4GFegUceqM733lSMx2blzI3Y37IRopXzAYBH9D6pbnMSCqU02Cd3FVgz885iK1f6kwEYX4X5TfkRzMAskcpU6Gk7aqLq60zOWGQs7nX3/K0Tt15xqTLRv/Is28V2OUeg/6zsLf+oZy788yluQiVW7qnjdQyY5Sq2l3pMO92xrhYRTzJEhbPK9aR263p3DW6rGyr52aG8sKrLYjziHaxwRDxlhHuoK+1KWxWlhKJhmSrD8ZLmNfKo1RKJIoXZVyjyg+oeBviv2ooxi1eKDcAgAL6O8UZocL9KzBKmvzb1l1KDEt1DfTveTW6qStuoK9pNOBCa1+TGcQ29uW2D6xMHlyH04Fh0MOuCnyFS0RC5CmyrihXYpiH4wA8EGq7U2vn2RUxmdy0vmcoDg/m2DRkZrZlpr2SId11YoYX86M1iHvFtEyY2eTtgZPNDCAUjHtth6vw6f7HS7dA5Pgx4bUXPG4HydgdnujE3W0165+V/NCy93rgBP6CxJNMIIvuuvQt+1PMf7rT6bLX4vuaEAbjHGs+DL05e9BCyEz/kGcZfUIlKaT5ycnAbnMJk0bncalAKH9dZu7YQhy9aCKojNDZP8D1qVYH8lM4g42kEWEssvo74HP+GeFMy5PFmP1LthIE91ChIePxBwnGyUhH0/IKW5zYGR6Jr+V0kIIYf7GL0aCFz/cam/eCn9Z8nS/dC/YYOVqx5OEnR1y8wKhDcR5m1oEHvxLh1TPN5rBcQZt57uMtLgAr9BKtqdsffKgUdlnCz5pYKdRzJzacFPMxJ/kWZRo8IFVKVcR/lXvxvvGjrcHXKo+xeyCuAqDyD8jgupG206HkMj2hfLDqkrBA0S+Hghw05JR3O/KIwoJaekH85cKaBhbjK0VWQXKueQULPh5WHUnIc9LbcpmFOjSySh63MQEVVG1A23J3etwlMRAkXXf8arI5t/AJBlp6swnaphGge3GxyXZoajw9E5qwn85Z5zc0BL2B1O7aCKmz/fb2QB/3LQKWgztZ1IM6stq2a2gA28Tf/VnK/tG/gQxSkHzKysRNnoNdjyo1xQSCS2A3X88YRdSl4pf18Fk7AjmG5/ruHBOWDE17wJNEJmOdi495wzuObe+xIoqVHTne7DhURK/UXf8jzmbX38Q2FoESe4mn0CkVjT7Ft9MrZL3eZPGc7qvb9eDkpL9FNIaywLVVjat5plz4zFSMc1plSrR9MIXl2bIPWc06GMfedLHqdvXMiReFd4NximSZpdbLtoCvvvm5fnhw2ZeF7vH+CDhQSiTodah8pE+uOTHo5Kn4ierXcl94nKrJSIpk1NHJzElQfwL2phjkNXWNAOZma8GBrPd3HjW1r5uKpg73bxFN4LDQCfjRUYwpph7ElVcDMUzp45VIuMexytmstfnvnw0ZuexsBpZjXTbmn7JuwuWhDdv8aaLGh52k3UZ7SRXpL2S2eLdHJYtzekBI1qfhLf/qs/rhugPhj3Inclm9xP41zQ3U3fKQP6Vl4QVOkLUYrwOCHmv2k/9SxnH8t3ZNMKLIUgU+T7ucgUfgBUKviMlgblbmli4rWWA2n6WwLeUwIQq9/ikF1yaPU0jEat5S8HNkgv2wcwlefRbBX/B0p41vB6v765x/uEKHbewR2tXsxlvw/vZ2metj2g4jwugSqkY5+3aktyjvn1eGZfnsUjDCLW2CIi8f2gu/pk5VwriNPkbi4yIInC3dLxxZki1yKhrp4symTxqlR0HzaKeQ7DEdV+iauVqTlUdjUQyg/vf7XjpKhj/cAIxHsJOaY0HBZkaeeN1voHK6v8ijEc+dxpgLUSrVUWTw9Sqf33p+YyasjX1x2FMsCrk4FrxCmy4aWcOCSmH9D53V5YOqeUl9uOIgKf4DhAP1IDYm8xidLm4p5wBNlEgsqevJNyW9PhxRhH9L0ZxKdtUQ9QAbP4g0rah17weYfnvDXtLhfHPOlT/86abhTcAAbmqLu4zNMq1qcHrswmRDQYeLAxXRw3pfZ4tuBsVny7FKWAkA6Aoci1dFchRfSiB3OGtBZdzMp+EOqgkaK82xMoZnWGKxwETqKZQB6B7aqaKI9mXStUhfIJl3IYYlTeYWjiLtbbaiLeYrkiSDRFlTyo6iaYmJU+o5OwXjQF2yUCvfNfJuDVLn/sKhITtGIN5zBAadB4a1FoBtvbUNQ0Pr1BDo+jl390jF8IX+qLLiQIfjJA9gIs9nG5fGpGmvRATXV5hbISQwTDAxZ/wBHBUxwqBnmOc3Kjnc+G2oZg45p3MwXST40rNGxao0CWr+QiPVhJyImxl0HXkhFvVN46f7CVLS1IDF6KrY29vIa/DK0K1umNensP+uCecQRn36PsV8kgL6BExKxkf4ByrD6HgMzoKuR++n+q3cd2papd/YK5WSq9oJlSfRpoAl438MofgUF/qF7GaLDaFVAAqI5HrgRXDs1CGu9yZQLk2SNEwA+ijN01k+I7JZYEYl4zxp3alWrPlQLc7Epi6N/dltwaLrJ5V85fWMSElie9UQjUB1UHUA5qGwRAqcr7ughXe8l9DsBxiq8koiHTktaKDaTYL3E67eHh52VokHBVLTgqmO3mk9QGQaNSIGmaEjdkTEWSKEFOa6LDaJPavlncNAvOz/r0NBWrzDU943IZjEhx72L8DG3K56onyFqwA8LNJ0oslr8rTpPT6ieiO0eV16iCs2HTNqp6gM+MPkhV0LTUtnCs3uuIoJ1WqZzW/4dIEYzKZwrMvUJWJD3Ci1qtJqmW9lsMaiVpXDf7KK1nQz/dKSvs0E4t48u6tv1p+ICnWwqaAYHBOWotjNK4odMTKfMvs+9KcS7vcul5XGFfXL3IJzhrsh3Cxd2JvEux8RjFx6IdP3tw++nWe4rFBhoJCJby9c4CDY1YWL1I9i7pzfiF2dGDIxlRbcUbu/1UvP2BFKfKGVLrcz0CJdhHj4gbH2hu09FOaBvjj4hQljZ2zVdxzmMRzot9cZH0B5s2N9FgJUNFhyYxNgAFwlKw09un60ndDxFHyL8P/inovGSPZo+m//D808OfnFfALVlFzA9vnBT6h8K9H5xz4Eyr+MvFr3+GN8j6q8BXljP6Kxofwc1ZChoMxyl5q5gnM6CWB9ddvH/k7OzWuv+0wndCu7PTBzlpRn6gKL4YMytDuAD+m5xvZ0FBEqT6hp/zouOQEZdcGcixCRrdY6SdqZwTypc4U+dxrh4GJxYgjFk72Q5ql4WOVZ/qQDYo9FExDYf/xf6aUwDs31UJMJD7Wag1ZqVaDCaVxTMxXKEMMESeW4OzQgjsnMdvoeZhshnY58OZfqW/CY7i9VLr7Kz5WEtEKyqayWnqOJu5dK1+F2NCAJ/D80pte4owYClSIIjknBVLWhMeeZPq+ZXtErspAeBvPb2X+gxB4bEZSvEvWyuOGksNoNCU6L/XQadSPz6SvLS/PrlgppdWzrVL9BIcOhfjxzPiZmZh8dWWN6XBk8yziKiU7eaqxvqYmAEatwHqFm/+ANTh3Mc1ZQlp7abrXRtJgScENl6OAgiRb+ukBmsufQdgHAn/pEwTlTBu+rHnSQeHO5Erikp5y9Q2VJXwJpsgPrys821HKeNoDv5euX/spAP4BnuJmL1TsDAFhvHjLvXRIMNkAj3v1+4um/UTGe4yD37PScoK3WDilWHLV1kNlgxItwggssk7ejyt5+PCMreArrDrhF6nCeufxA1by+NXxrsI4aCKnIqciIGgU3+xh5gD4LqvBIyNOFSJqI0Nv+ac2hf9+RRut85zPCx+mp3hzh2U8X+oworvsCwot1ZJDIUWVr2a2stPLNUCKYgUfyTCgDRz420KEo6KEL+SUdH2xIa/VMGk/oye5f3kxlkwRR4q0WXqN6ra+iyz2ob1w0aVj2J2riLY3OnQ1tsvQQKkoWuOgNwGSwfNo7XG27Kz692po9aGbZBhAIvlUpRxMHYcdiCvli1t7QGFUlt8DB1k6hJMrWt7JLyrWwbscBkxZD7nh0fQ7S29Pr8AIiYlhe9F7/4RPf+dkPjPlrmZAukljGGhlDta04HfyWkKuw3372A7SRIUpvmYXcbJJTXBGhWiBKg8f/3OagoYMLtBGJp5EEuWXJFg/+r4MbXmO0PK/0vYD1Qf4L2W9v+jLsKMmAw5XOkMTqmXk5M0yGWPfbMqliM+8w79cQSe3RAryb7rOaZhEt3+76rI2oVW0Bk+3f0xZo7Fowp+mcTwtW/sdxD8w2KwVNAl01Z4Rs7fyjmwo+7cu9yQJjIOKbtFYKryf9xDJlryejfWHXmN7+Yx5PZZEWIr1RWHbPgQYb8/VTD2eGT4Ur15evrGGE3AIbIlKbJpSktlJ5oengyT/k6ptWfYDr8/JRPP7AqIguyrATevqAgdQJI2wbtczK9PLYMldMahOeAC8p2zxWhjgv162jbgU1KQuRxSTD73aQFWxAi8aK2AfOajEgiGLS2KYztuGnJJ++K4kP1Idvn7nSodUVUzZDj8AHW9PY4ZpvfhsyJrNsYB3caGNgkhez5T0mt2APJhlmYRkqXQBliskeHW3IkVrUHxRX5VdXSQIBV4Aqw7tsyVzbmSCvJQP8HRPnbcN+V3oEVNWHOhAVEEf1d7IQYwk/VEnTFck5kVHMgV20Vy1lJ2WjNTFNwa3TBnemNEto97p/J/nX8j8HFlnp/K3dUDVtLkOM+jDQWv2WlwNY6Ih3AHQ5NF4k4kTCcEoF4rrA4ADCG707xRVc6mycO3DoM1lfDYUUfXpQUvASAXTWROBzz1/w0vbbY+iisKiM8b4ick1SSruDN2JeQFf1D/bunAT1f2CxTb+mhMnWtCSt5AAZ/JWHhO7o7vBkI1FKp9DnSBPYNA5NrucbvIZW4IUfw50NrAYADqnM9xpTyOiNBQH/xrAwowgAAAF/b1i3nKfAy4no/q6LDL5o/aR/y5Wm1te8ga+hMpFHp3YArfDqGaX88IaYud+9+fufbxuCm4gocFDqquNOK+pShRArbD7Qmm0pW4BSWSCUtH3roBRUF7pxBMCT6Zk0bNsiabSSGBwBBvw5PBy/Ak/O0k3TovRnFxaReBxWhBoj0iKpUq4gIRGEbfEzz2DKCaf5BnoZADCN6Hwo1yQAAAAAAA=';
const specialArt260=new Image();
specialArt260.src='data:image/webp;base64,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';
const specialSlot260=k=>[12,13,21,22].indexOf(k);
function icon252(k){
 const slot=specialSlot260(k);
 if(slot!==-1)return '<span class="art252" role="img" aria-label="'+builds250[k][0]+'" style="background-image:url('+specialArt260.src+');background-position:'+(slot%2*100)+'% '+(slot>1?100:0)+'%;background-size:200% 200%"></span>';
 if(k>=10)return '<span style="display:inline-flex;filter:hue-rotate('+((k*61)%360)+'deg);border-bottom:3px solid '+colors253[k]+'">'+icon252(base256(k))+'</span>';
 if(k>=6)return '<span aria-hidden="true" class="art252 extra255" style="background-position:'+((k-6)%2*100)+'% '+(k>=8?100:0)+'%"></span>';
 if(k>=4)return '<span style="display:inline-flex;filter:hue-rotate('+(k===4?265:98)+'deg)">'+icon252(k-4)+'</span>';
 return '<span aria-hidden="true" class="art252" style="background-position:'+(k%2*100)+'% '+(k>1?100:0)+'%"></span>'
}
const coinLabelTD=n=>num(n)+' '+(n%100>=11&&n%100<=14?'монет':n%10===1?'монета':n%10>=2&&n%10<=4?'монеты':'монет');const coinTD='<svg class="vCoinTD" viewBox="0 0 48 48" role="img" aria-label="Велос-монета"><circle cx="24" cy="25" r="22" fill="#c76b0d" stroke="#632e09" stroke-width="2"/><circle cx="24" cy="22" r="21" fill="#ffcd34" stroke="#fff19c" stroke-width="2"/><circle cx="24" cy="22" r="16.5" fill="#ffac16" stroke="#b96107" stroke-width="2"/><path d="M9 19Q13 5 28 7L11 30Z" fill="#ffe66b"/><path d="M17 12H25C34 12 34 20 29 22C36 24 33 33 26 33H17ZM21 16V20H25C29 20 29 16 25 16ZM21 24V29H26C30 29 30 24 26 24Z" fill-rule="evenodd" fill="#813b06" stroke="#fff1a0" stroke-width=".7"/><path d="M10 1L12 7L18 9L12 11L10 17L8 11L2 9L8 7Z" fill="#fff"/></svg>';const prizes252=[10,25,50,80,120,180,260,400];
const modes255=[['Лёгкая','#087358'],['Средняя','#995006'],['Сложная','#b62949'],['Эксперт','#7039ab'],['Кошмар','#712d71'],['Инферно','#a53813'],['Бездна','#2636a0'],['Апокалипсис','#850d34']];
let tier255=0,box256=0;const cache256=new Map();
const waves256=[3,4,5,6,7,8,9,10];
const boxes256=['Мастерская','Полярный','Галактика'],costs256=[100,350,750];
const base256=k=>k>=28?[6,8,9][k-28]:k<10?k:[1,2,4,5,6,7,8,9,0][(k-10)%9];
const factor256=k=>k>=28?1:k<10?1:k<19?1.35:1.75;
function boxPool260(box){
 const rows=odds253.map(([k,p],i)=>[box?10+9*(box-1)+i:k,i===0?p-(box?10:15):p]);
 rows.push([28+box,10]);
 if(box===0)rows.push([0,5]);
 return rows
}
const pool256=()=>boxPool260(box256);
const sourceBox260=k=>boxes256.find((_,box)=>boxPool260(box).some(([id])=>id===k));
const key256=()=>['boxes','polar','galaxy'][box256];
function face256(i){
 if(i<4)return '';
 const c=['#ea9bff','#ff9228','#63f6ff','#ff4364'][i-4],crest=['M5 14L1 1L14 10M27 14L31 1L18 10','M4 16L9 3L13 9L19 0L27 14','M1 17L4 4L16 8L28 4L31 17','M3 15L1 2L11 7L16 0L21 7L31 2L29 15'][i-4];
 return '<svg viewBox="0 0 32 32" style="width:7cqw;height:7cqw;flex:none" fill="'+c+'"><path d="'+crest+'"/><circle cx="16" cy="17" r="13" fill="#100f29" stroke="'+c+'" stroke-width="2"/><path d="M5 12L14 16L11 19L7 18ZM27 12L18 16L21 19L25 18Z"/><path fill="none" stroke="'+c+'" stroke-width="2" d="'+['M10 25Q16 19 22 25','M8 21L13 25L16 22L19 25L24 21','M13 23a3 3 0 1 0 6 0a3 3 0 1 0 -6 0','M8 21Q16 29 24 21M16 6V13'][i-4]+'"/></svg>'
}
const single255=k=>[0,1,4,6,9].includes(base256(k));
const area255=k=>[2,5,7,8].includes(base256(k));












const css248=document.createElement('style');
css248.textContent=`
#festival #iceUI .art252.extra255{background-image:url("${atlas255.src}")}
#festival #iceUI .square248 .levels255 button{min-height:0;height:10.7cqw;font-size:3.55cqw}
#festival #iceUI .square248 .levels255 .lane248{padding:0 2.5cqw}
#festival #iceUI .square248 .levels255 .lane248 span{font-size:3.15cqw}
#festival #iceUI .square248 .levels255 .active255{background:#106d68;border-color:#77ffde}

#festival #iceUI .base254{position:absolute;inset:45% 4% 2%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:16fr 22fr 21fr 21fr 16fr;gap:1.9cqw}
#festival #iceUI svg.vCoinTD{display:inline-block;vertical-align:-.24em;width:1.32em;height:1.32em;flex:none;pointer-events:none;filter:drop-shadow(0 1px 1px #42210080)}#festival #iceUI .base254 .shop254 svg.vCoinTD{width:8cqw;height:8cqw}#festival #iceUI .base254 .shop254 small{font-size:3.45cqw;color:#fff4b0;white-space:nowrap;font-variant-numeric:tabular-nums}#festival #iceUI .base254 .shop254 small.longTD{font-size:2.9cqw}
#festival #iceUI .season253 .walletPanelTD{background:#102b51;color:#fff;border:1px solid #659bd9;border-radius:4cqw;padding:3cqw;display:grid;gap:2cqw;grid-template-columns:repeat(2,minmax(0,1fr));text-align:center}
#festival #iceUI .walletPanelTD strong{grid-column:1/-1;color:#ffe88d;font:900 5cqw system-ui}
#festival #iceUI .walletPanelTD button,#festival #iceUI .relic253 button{white-space:normal;min-height:11cqw;height:auto;font:800 3.65cqw system-ui;padding:2cqw;color:white;background:#174881;border:1px solid #77baf9}
#festival #iceUI .relic253 button[data-id="s253-crate"]{display:flex;width:100%;justify-content:center;background:#ffcf60;color:#271706;font-size:4.2cqw;margin:2cqw 0}
#festival #iceUI .base254 .clock254{display:flex;align-items:center;grid-column:1/-1;justify-self:center;color:#fff5c1;font:800 3.2cqw system-ui;background:#081537e8;border-radius:6cqw;padding:0 4cqw}
#festival #iceUI .base254 button{border-radius:3.7cqw;text-align:left;justify-content:flex-start;gap:1.8cqw;padding:0 2.5cqw;font:850 4.05cqw/1.25 system-ui;border:1px solid #bcf3ff85;box-shadow:inset 0 .55cqw 0 #fff2,0 .9cqw 0 #08122a;background:linear-gradient(145deg,var(--hi),var(--lo))}
#festival #iceUI .base254 button svg{width:7cqw;height:7cqw}
#festival #iceUI .base254 button small{font:650 2.93cqw/1.3 system-ui;margin:.45cqw 0 0;color:#effaff}
#festival #iceUI .base254 .fight254{grid-column:1/-1;justify-content:center;--hi:#ffeb86;--lo:#ff9c29;color:#3b1e1f;font-size:5.6cqw;border-color:#fff3ba}
#festival #iceUI .base254 .fight254 small{color:#5e2d13;font-size:3.25cqw}
#festival #iceUI .base254 .shop254{--hi:#118571;--lo:#055462}
#festival #iceUI .base254 .team254{--hi:#3568af;--lo:#1b347e}
#festival #iceUI .base254 .quest254{--hi:#704bc0;--lo:#362471}
#festival #iceUI .base254 .hard254{--hi:#b14159;--lo:#772450}
#festival #iceUI .base254 .back254{justify-self:stretch;justify-content:center;grid-column:auto;--hi:#102857;--lo:#0b1d3e;font-size:3.45cqw;padding:0 1cqw}
#festival #iceUI .base254 .back254 svg{width:4cqw}
#iceUI .trial254{background:linear-gradient(115deg,#203e6a,#102846);padding:3.6cqw;border-radius:3cqw;margin:2cqw 0;border:1px solid #456090}
#iceUI .trial254 em{float:right;color:#ffdc88;font-style:normal}
#iceUI .trial254 p{font-weight:550;color:#daebff;margin:1.5cqw 0 2.4cqw}
#iceUI .trial254 div{background:#071834;height:1.4cqw;border-radius:9px;overflow:hidden}
#iceUI .trial254 i{display:block;background:#58e0bd;height:100%}

#festival #iceUI .lobby253{bottom:2%;gap:1.6cqw}
#festival #iceUI .lobby253 button{height:10cqw;min-height:36px}
#festival #iceUI .time253{grid-column:1/-1;text-align:center;font:750 3.45cqw system-ui;color:#ffe397;margin:1cqw auto}
#festival #iceUI .winter253{position:absolute;top:8.2%;left:50%;transform:translateX(-50%);width:max-content;background:#0c204dcc;font:700 2.9cqw system-ui;padding:.35cqw 2cqw;border-radius:3cqw;color:#dff6ff}
#festival #iceUI .season253{padding:2cqw;color:#edf8ff;font:700 3.65cqw/1.35 system-ui}
#festival #iceUI .season253 header,#festival #iceUI .row253,#festival #iceUI .unit253,#festival #iceUI .slots253{display:flex;align-items:center;justify-content:space-between;gap:2cqw}
#festival #iceUI .season253 header{font-size:5cqw;margin:3cqw 0}
#festival #iceUI .season253 button{background:#214d80;border:1px solid #6ec9e3;color:white;font:800 3.6cqw system-ui;border-radius:3cqw;padding:2.7cqw;min-height:40px;touch-action:manipulation}
#festival #iceUI .season253 button.roll253{width:100%;background:linear-gradient(#ffdf71,#f8a83e);color:#241e43;font-size:4.5cqw}
#festival #iceUI .season253 small{display:block;font-size:3.1cqw;color:#bbdafa}
#festival #iceUI .row253,#festival #iceUI .slots253,#festival #iceUI .relic253,#festival #iceUI .note253{padding:2.5cqw;margin:2cqw 0;background:linear-gradient(115deg,#214971,#112a47);border:1px solid #4374a0;border-radius:3cqw}
#festival #iceUI .row253 b{white-space:nowrap;color:#ffe097}
#festival #iceUI .unit253{justify-content:flex-start}
#festival #iceUI .slots253>span{width:13cqw;height:13cqw;display:grid;place-items:center;border:1px solid #86d9ff77;border-radius:2cqw}
#festival #iceUI .relic253,#festival #iceUI .note253{text-align:center;color:#ffe086;border-color:#ffcd68}
#festival #iceUI .relic253 p{color:#ecf9ff;margin:1cqw 0}
#festival #iceUI .spin253 .art252{width:20cqw;height:20cqw}
@media(prefers-reduced-motion:no-preference){.spin253{animation:unbox253 .8s ease-out}}
@keyframes unbox253{0%{transform:scale(.15) rotate(-540deg)}80%{transform:scale(1.15) rotate(10deg)}100%{transform:none}}

#festival #iceUI .art252{display:inline-block;flex:none;width:12cqw;height:12cqw;background-image:url("${atlas252.src}");background-size:200% 200%;background-repeat:no-repeat;vertical-align:middle;filter:drop-shadow(0 .6cqw .55cqw #00173899)}
#festival #iceUI .pick250 .choices250 button{display:flex;align-items:center;gap:.8cqw;padding:1cqw;text-align:left;min-width:0;font:800 3.15cqw/1.15 system-ui;background:radial-gradient(circle at 16% 46%,#296493,#142f56 68%);border:1px solid #65cbff85}
#festival #iceUI .choices250 b{color:#ffe09a;display:block;margin-top:.6cqw}
#festival #iceUI .pick250 .choices250 small{font-size:2.8cqw}
#festival #iceUI .square248 .dock249{position:absolute;inset:auto 5% 3%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:2cqw;padding:2cqw;background:#081c3cca;border-radius:5cqw;border:1px solid #a4e3ff44}
#festival #iceUI .square248 .dock249 button{height:max(42px,11.5cqw);font:800 3.6cqw/1.12 system-ui;border-radius:3cqw;white-space:normal;gap:1cqw}
#festival #iceUI .dock249 .play249{grid-column:span 2;background:linear-gradient(#ffdf7a,#ffad33);color:#252144;font-size:4.4cqw}
#festival #iceUI.defMenu251 .main244{position:absolute;inset:0;isolation:isolate}
#welcome-menu .start23 #defense251{grid-column:1/-1;color:#fff5ba;background:linear-gradient(135deg,#433591,#185685);border:1px solid #9edcff;box-shadow:0 3px #102453;cursor:pointer}
#festival #iceUI .dock249 .more251{background:#142f57}
#festival #iceUI .pick250.top251{inset:19% 3% auto}
#festival #iceUI .pick250 .tools251{display:flex;gap:1.5cqw;justify-content:center;margin-top:2cqw}
#festival #iceUI .pick250 .tools251 button{flex:1;font-size:3.35cqw}
#festival #iceUI .dock249 .calendar249{background:linear-gradient(#137a92,#0c506c)}
#festival #iceUI .dock249 .extras249{grid-column:span 2;background:#102b51}
#festival #iceUI .dock249 .lane248{grid-column:span 2;justify-content:space-between;padding:0 4cqw}
#festival #iceUI .dock249 .lane248 span{color:#fff2ac}
#festival #iceUI .dock249 .lane248 i{font:650 3.2cqw system-ui}
#festival #iceUI .square248 .note244{z-index:4;pointer-events:none}
@keyframes bounce248{to{transform:translateY(-1.4cqw) rotate(8deg)}}
.gift248{display:inline-block;animation:bounce248 .56s ease-in-out infinite alternate}
#festival #iceUI .def248 button[hidden]{display:none!important}#festival #iceUI .def248 button{font-size:3.6cqw;padding:1cqw;border-radius:3cqw}
#festival #iceUI .def248 .pad248{position:absolute;transform:translate(-50%,-50%);width:13cqw;height:13cqw;border-radius:50%;background:transparent;border:none;box-shadow:none}
#festival #iceUI .def248 .pick250{position:absolute;z-index:3;inset:auto 3% 2%;background:#0a2246f7;padding:3cqw;border:1px solid #9eeaff;border-radius:4cqw;text-align:center;font-size:3.8cqw}
#festival #iceUI .pick250 .choices250{display:grid;grid-template-columns:1fr 1fr;gap:2cqw;margin-top:2cqw}
#festival #iceUI .pick250 button{min-height:10cqw;padding:1.7cqw;background:linear-gradient(#226194,#173561)}
#festival #iceUI .pick250 small{font-size:3.1cqw;color:#ffe7a7}
#festival #iceUI .pick250 p{margin:2cqw}
@media(prefers-reduced-motion:reduce){.gift248{animation:none}}
`;
document.head.append(css248);
function plaza248(target,claimed){
 const ready=adventReady2026();
 const gift=ready?'<span class="gift248">🎁 ×'+ready+'</span>':'';
 return '<div class="dock249">'+button('▶ Забег · '+target,'run','play249')+
  button('Три дорожки','paths249')+
  button('Магазин','store')+button(gift+'Педный календарь','advent2026','calendar249')+
  button(claimed?'Ещё •••':'Ещё •••  🎁','more248','more251')+'</div>'
}
function panel249(contents){
 ui('home','<div class="main244 square248"><div class="dock249">'+contents+button('‹ На площадь','home','extras249')+'</div></div>')
}
function paths249(){
 panel249(lanes248.map(([name,n,c,color],i)=>'<button class="lane248" style="background:linear-gradient('+color+',#112443)" data-id="lane248-'+i+'">'+name+'<i>'+n+' '+(n===3?'босса':'боссов')+'</i><span>+'+num(c)+' ❄</span></button>').join(''))
}
function more249(){
 panel249(button('Вещи','bag247')+button('Костюмы','looks')+button('Этапы','map247')+
  (save.day===today()?'<button disabled>✓ Получено</button>':button('🎁 Подарок','gift'))+
  button('Мини-игры','minis247')+button('Достижения','awards')+button('Заставка','intro','extras249'))
}
function nextLane248(lane){
 startRun();R.lane248=lane;controls(true)
}
function laneWin248(r){
 const lane=r.lane248,[name,n,bonus]=lanes248[lane.id];
 lane.wins++;
 if(lane.wins===n){save.cash+=bonus;home(name+' · '+n+' из '+n+'! Бонус +'+num(bonus)+' ❄');return}
 persist();ui('home','<div class="iceStack"><strong>'+name+' · '+lane.wins+' / '+n+'<br>До бонуса +'+num(bonus)+' ❄ осталось '+(n-lane.wins)+'</strong>'+button('Следующий забег','next248','hot')+button('Выйти из серии','home')+'</div>')
}
// Gift defence uses its own short-lived snow supply, never the player's balance.
let def248;
const defenseEntry251=document.createElement('button');
defenseEntry251.type='button';defenseEntry251.id='defense251';
defenseEntry251.textContent='🛡 Защита Велоса и Педи';
$('iceGo').after(defenseEntry251);
let reel254=0;
const seen254='vp-heroes-workshop-254';
function playFilm254(){
 reel254=0;previous=0;page253='';
 ui('film254','<div style="position:absolute;right:4%;top:2%">'+button('Пропустить ›','skip254')+'</div>')
}
function endFilm254(){
 try{localStorage.setItem(seen254,'1')}catch{}
 chooseDefense251()
}
function workshop254(t){
 const ease=(a,d)=>smooth((t-a)/d),jump=(a,d,h)=>{const u=cl((t-a)/d);return 4*u*(1-u)*h};
 const door=ease(3.2,1.05)-ease(7.65,.75),hit=ease(7.1,.66),alarm=t>2.65&&t<7.2;
 const spark=(x,y,a,n,col)=>{
  const u=(t-a)/.53;if(u<0||u>1)return;
  for(let i=0;i<n;i++){
   const q=i*2.4,r=(35+i%6*11)*u;
   star(x+cos(q)*r,y+sin(q)*r+45*u*u,(1-u)*(2+i%6),i%2?white:col)
  }
 };
 const cog=(x,y,z,spin)=>at(x,y,z,()=>{
  ctx.rotate(spin);for(let i=0;i<10;i++){ctx.rotate(Math.PI/5);rect(-5,-32,10,15,'#6884a3',2)}
  dot(0,0,25,'#6884a3');dot(0,0,17,'#1b304a');dot(0,0,8,ice)
 });
 const shutter=(w,h,open)=>{
  for(const side of [-1,1])at(w/2+side*open*(w/2+12),0,1,()=>{
   ctx.scale(side,1);rect(0,0,w/2,h,'#101e3a');rect(5,3,w/2-8,h-6,grad(0,h,'#42668a','#243d64','#102442'),5);
   for(let j=0;j<5;j++){
    const y=j*h/5;rect(10,y+4,w/2-18,h/5-8,'#0a203b',4);rect(13,y+7,w/2-24,h/5-15,'#345378',3);
    for(const x of [17,w/2-17])dot(x,y+13,2.5,'#b6d3f2')
   }
   for(let j=0;j<h/24-1;j++)tri('#f0b73d',7,24*j+5,17,24*j+12,17,24*j+23,7,24*j+16);
   rect(1,5,3,h-10,open>0?mint:gold)
  })
 };
 if(t>=9.4){drawHQ254();shutter(390,680,ease(9.4,1.05));return}
 ctx.save();
 rect(0,0,390,680,grad(0,680,'#08112c','#315b74','#0c1836'));
 for(let i=0;i<6;i++){
  rect(70*i-22,0,66,454,'#17365b',5);rect(70*i-20,0,2,450,'#345888')
 }
 for(let i=0;i<3;i++){ribbon('#071628',14,9+i*14,0,9+i*14,130-i*14,390,130-i*14);ribbon('#607993',6,9+i*14,0,9+i*14,130-i*14,390,130-i*14)}
 for(let i=0;i<12;i++)ribbon('#314867',2,195,406,i*84-290,680);
 for(let y=430;y<680;y+=38)ribbon('#1c3653',2,0,y,390,y);
 cog(48,194,1.08,t);cog(104,180,.82,-t*1.32);
 rect(12,228,142,78,'#061e35',7);rect(17,233,132,68,'#0c475b',5);
 for(let i=0;i<8;i++)rect(21+i*16,235,1,64,'#266176');
 for(let i=0;i<4;i++)rect(20,239+i*16,125,1,'#266176');
 at(83,266,.94,()=>{ctx.strokeStyle=ice;ctx.lineWidth=2;ctx.strokeRect(-26,-8,52,16);ctx.strokeRect(-12,9,24,10);ctx.strokeRect(20,-14,9,28);rect(-44+87*(t%1),-27,2,55,mint)});
 rect(210,210,176,252,'#0a1630',11);rect(216,218,164,238,'#6784a0',5);
 ctx.save();ctx.beginPath();ctx.rect(223,225,150,224);ctx.clip();
 if(scene254.complete&&scene254.naturalWidth)ctx.drawImage(scene254,160,126,272,320,223,225,150,224);
 else rect(223,225,150,224,'#e9ac7d');
 at(223,225,1,()=>shutter(150,224,door));ctx.restore();
 rect(248,184,99,21,'#091934',7);
 for(let i=0;i<3;i++){ctx.save();ctx.shadowBlur=14;ctx.shadowColor=alarm?red:mint;rect(254+31*i,189,24,10,alarm?(sin(t*12+i)>0?'#ff5a32':'#84393c'):mint,4);ctx.restore()}
 rect(0,60,390,16,'#0c1b32');rect(100,64,190,6,'#b0eaff',3);
 if(t>4.02&&t<7.85){
  const v=ease(4.02,1.3),x=305-28*v+185*hit,y=411+34*v-jump(7.08,.7,76)+4*sin(t*18);
  at(x,y,.16+.69*v,()=>{ctx.scale(-1,1);ctx.rotate(-hit*5);drawBoss247(2,0,0,t,'low')})
 }
 const fear=ease(4.53,.35)-ease(7.58,.5);
 for(const big of [true,false]){
  const x=big?79-21*fear:159-38*fear,y=big?501:513;
  const h=big?165:126,lift=jump(big?4.57:4.68,.62,big?47:61)+jump(big?8.05:8.15,.55,29);
  at(x,y,1,()=>{ctx.scale(1,.2);dot(0,0,big?46:32,'#06133199')});
  at(x,y-lift,1,()=>{ctx.rotate(-fear*.13+(t<2.7?.05*sin(9*t):0));actor(big,0,0,h,false,false,lift>1?3:t<2.5?5:0)});
  if(fear>.4&&t<6.4)txt('!',x,y-h-13-lift,35,gold)
 }
 if(t<2.85){
  const pick=ease(0,.7),drop=ease(2.3,.55);
  at(112+14*pick,407+54*drop,1,()=>{
   ctx.rotate(.6+.45*sin(10*t));ribbon(navy,11,0,4,0,-43);ribbon('#b9e8fb',6,0,4,0,-43);
   ribbon('#d4f4ff',6,-9,-52,-8,-42,0,-37,8,-42,9,-52);dot(0,0,7,'#ff9939')
  });
  at(170,437+drop*18,1,()=>{ctx.rotate(.3*sin(t*6));rect(-8,-17,16,34,navy,4);rect(-6,-14,12,26,mint,3);star(0,0,5,white)})
 }
 if(t>1&&t<8.9){
  const u=ease(1,.75);at(81,265,.68*u,()=>{ctx.rotate(-.22+.1*sin(t*3));tri(mint,-23,-20,0,-28,23,-20,18,8,0,26,-18,8);star(0,-3,14,navy)})
 }
 // Workbench and motorized arm assemble a barrel and charge the power core.
 rect(154,483,102,55,'#09182e',6);rect(150,480,110,13,'#749ab4',5);
 for(let i=0;i<6;i++)rect(165+i*14,501,9,22,i<Math.floor(7*ease(5.65,1.14))?mint:'#3c546f',2);
 const base=440+38*(1-ease(.05,.85)),tube=226+201*ease(.82,1.35),arm=tube-34-251*ease(2.16,.8);
 rect(184,75,20,arm-75,'#071b36');rect(188,75,7,arm-75,'#7599b2');
 rect(169,arm-10,50,18,'#ed9f28',4);
 for(const dir of [-1,1])ribbon('#9ab6db',7,194+dir*20,arm,194+dir*(20+15*ease(2.12,.32)),arm+27);
 rect(164,base,80,37,'#0c2844',8);rect(170,base+6,68,23,'#326799',6);rect(178,base+13,52,6,ice,3);
 const recoil=jump(6.87,.34,10),charge=ease(5.8,1);
 at(195-recoil,tube,1,()=>{
  ctx.rotate(-.12*ease(6.06,.63));rect(-14,-17,75,34,'#111c32',7);rect(-12,-13,60,26,'#ee7619',4);
  rect(34,-20,20,40,'#fead2c',5);rect(47,-15,8,30,'#813627',2);
  dot(0,0,28,navy);dot(0,0,22,'#ffab26');dot(0,0,15,'#142e5a');dot(0,0,4+charge*9,charge>.8?mint:ice)
 });
 for(const a of [.84,2.18,2.4,5.8,6.16])spark(186,438,a,13,gold);
 if(t>6.78&&t<7.27){
  const end=248+50*ease(6.78,.3);ctx.save();ctx.shadowColor=ice;ctx.shadowBlur=22;
  ribbon(ice,14,244,421,end,426);ribbon(white,5,244,421,end,426);star(244,421,18,gold);ctx.restore()
 }
 spark(289,424,7.05,28,ice);spark(298,391,7.24,18,gold);
 const line=t<2.6?'Педя, держи ствол!':t<4.5?'Кто открыл шлюз?!':t<5.8?'КРОКОЗЯБРА!':t<6.92?'Ну же, включайся…':t<7.9?'БА-БАХ!':'Заработала!';
 rect(17,562,356,72,'#071935',15);rect(20,565,350,66,'#fdf2ce',13);
 txt(line,195,606,21,navy);
 ctx.restore();
 if(t>8.64)shutter(390,680,1-ease(8.64,.76))
}

function openDefense251(){
 if(state!=='off'||!live253())return;
 $('welcome').inert=true;D.hidden=false;
 let seen=false;try{seen=localStorage.getItem(seen254)==='1'}catch{}
 if(seen||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)chooseDefense251();else playFilm254()
}
defenseEntry251.onclick=openDefense251;
// Moscow calendar days, including 27 December.
const seasonStart253=Date.parse('2026-12-27T00:00:00+03:00'),day253=86400000;
const days253=n=>Math.max(0,Math.min(n,Math.ceil((seasonStart253+n*day253-Date.now())/day253)));
const defenseEnd261=Date.parse('2027-01-17T00:00:00+03:00');
const live253=()=>Date.now()<defenseEnd261;
function syncDefense261(){
 const live=live253();
 defenseEntry251.hidden=!live;
 defenseEntry251.style.display=live?'':'none';
 if(!live){
  if(['film254','def248','defMenu251','defResult251'].includes(state)||(state==='store'&&page253)){
   state='off';page253='';def248=null;D.hidden=true;U.replaceChildren();$('welcome').inert=false;$('iceGo').focus();
   return true
  }
 }else{
  const clockNode=U.querySelector('.clock254,.time253');
  if(clockNode)clockNode.textContent=clockNode.textContent.replace(/Закончится через .+$/,left253(21))
 }
 return false
}
function scheduleDefense261(){
 syncDefense261();
 const now=Date.now();
 if(now<defenseEnd261)setTimeout(scheduleDefense261,Math.min(day253,defenseEnd261-now,day253-((now-seasonStart253)%day253))+10)
}

const left253=n=>{const d=days253(n);return d?'Закончится через '+d+' '+(d%10===1&&d!==11?'день':d%10>=2&&d%10<=4&&(d<12||d>14)?'дня':'дней'):'Срок ивента истёк'};
const key253='vp-heroes-season-2026-v1';
function read253(){
 const raw=localStorage.getItem(key253);
 return raw?JSON.parse(raw):{owned:[0],team:[0],wins:[0,0,0],maps:[0,0],opened:0,boxes:0,shards:0,perfect:0,stars:0,relic:false}
}
let book253;
try{book253=read253()}catch{book253={owned:[0],team:[0],wins:[0,0,0],maps:[0,0],opened:0,boxes:0,shards:0,perfect:0,stars:0,relic:false}}
let legendNotice258=false;
function change253(fn){
 legendNotice258=false;
 try{
  const next=read253();
  if(!fn(next)){book253=next;return false}
  if(tasks253(next).every(([,v,n])=>v>=n))next.relic=true;
  if(all256(next).every(([,v,n])=>v>=n))next.gold256=true;
  const raw=JSON.stringify(next);localStorage.setItem(key253,raw);
  if(localStorage.getItem(key253)!==raw)throw Error();
  book253=next;
  legendNotice258=syncLegend258(next);
  if(next.gold256)window.unlock256?.();if(next.relic){try{window.heroMedal254?.()}catch{ /* The main album also checks the core on load. */ }}
  return true
 }catch{alert('Не удалось сохранить прогресс защиты. Проверь место в браузере.');return false}
}
const scene254=new Image();
scene254.src='data:image/webp;base64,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';
function lobby254(b){
 const card=(title,sub,id,ico,cls='')=>button(icon244(ico)+'<span>'+title+'<small>'+sub+'</small></span>',id,cls);
 const done=all256(b).filter(([,v,n])=>v>=n).length;
 ui('defMenu251','<div class="main244 square248"><div class="base254">'+
 '<div class="clock254">'+left253(21)+'</div>'+
 card('В бой','Выбрать карту и сложность','s253-play','run','fight254')+
 button(coinTD+'<span>Магазин<small class="'+(b.coins>=1000000?'longTD':'')+'">'+coinLabelTD(b.coins||0)+'</small></span>','s253-shop','shop254')+
 card('Инвентарь','Собрать отряд · '+b.team.length+'/5','s253-bag','looks','team254')+
 card('Задания','+100 '+coinTD+' · '+done+'/55','s253-quests','awards','quest254')+
 card('Испытания','+200 '+coinTD+' · '+expert254(b).filter(t=>t[1]>=t[2]).length+'/12','s253-expert','awards','hard254')+
 button(icon244('film')+'Заставка','replay254','back254')+button(icon244('exit')+'Главное меню','leave251','back254')+'</div></div>')
}
function drawHQ254(){
 if(scene254.complete&&scene254.naturalWidth)ctx.drawImage(scene254,0,0,390,680);
 else rect(0,0,390,680,grad(0,680,'#071845','#4863ac','#f99463','#0f2349'));
 rect(0,291,390,389,grad(291,389,'#02153200','#06122a99','#040f29ed'));
 for(let i=0;i<19;i++)star((i*91+13)%390,18+(i*97)%200,1.4+.75*sin(clock*2+i),'#fffbd699');
 ctx.save();ctx.textAlign='center';ctx.lineJoin='round';
 for(const [word,size,y,col] of [['ЗАЩИТА',25,46,'#ffdc77'],['Велоса и Педи',39,89,'#fffbea']]){
  ctx.font='1000 '+size+'px system-ui';ctx.lineWidth=7;ctx.strokeStyle='#071434';ctx.strokeText(word,195,y,352);ctx.fillStyle=col;ctx.fillText(word,195,y,352)
 }
 ctx.restore();
 for(const [x,w] of [[151,51],[244,39]])at(x,308,1,()=>{ctx.scale(1,.16);dot(0,0,w,'#0e194598')});
 actor(true,151,307,181,false,false);actor(false,244,309,138,false,false)
}
function expert254(b){
 const x=b.expert||{};
 return [
 ['Хозяин парка',x.park||0,4,'Победи в Парке 4 раза без потери жизней.'],
 ['Каньон под охраной',x.canyon||0,4,'Победи в Каньоне 4 раза без потери жизней.'],
 ['Старая школа',x.basic||0,2,'Дважды победи, строя только Бластеры.'],
 ['Три опоры',x.three||0,2,'Победи дважды, построив за бой не больше трёх башен.'],
 ['Броня не нужна',x.clean||0,5,'Одержи 5 побед без щита и потерь жизней.'],
 ['Без сдачи',x.rich||0,3,'Победи 3 раза с запасом от 400 монет, без продаж.'],
 ['Точная расстановка',x.fixed||0,5,'Победи 5 раз без продаж и потерь жизней.'],
 ['Полная мощность',x.max||0,3,'Заверши 3 боя победой с тремя башнями 3-го уровня.'],
 ['Пять стихий',x.varied||0,2,'Дважды победи с пятью разными видами башен на поле.'],
 ['Без улучшений',x.stock||0,1,'Победи без единой прокачки за весь бой.'],
 ['Двойной дозор',x.duo||0,1,'Выиграй, построив за бой не больше двух башен.'],
 ['Ветеран обороны',x.vet||0,20,'Победи 20 раз на любой из двух карт.']
 ]
}
function scoreExpert254(b,f){
 if(f.mode<2||!f.towers)return 0;
 const x=b.expert??={},full=f.hp===f.limit;
 const count=()=>expert254(b).filter(([,v,n])=>v>=n).length;
 const before=count(),units=f.towers.filter(Boolean);
 const marks={vet:true,park:!f.map&&full,canyon:f.map===1&&full,basic:f.built>0&&f.types===1,three:f.built<=3,clean:full&&!(f.types&8),rich:!f.sales&&f.money>=400,fixed:!f.sales&&full,max:units.filter(t=>t.lv===3).length>=3,varied:new Set(units.map(t=>t.kind)).size===5,stock:!f.ups,duo:f.built<=2};
 for(const [k,ok] of Object.entries(marks))if(ok)x[k]=(x[k]||0)+1;
 return count()-before
}
function expertPage254(b){
 const tasks=expert254(b),done=tasks.filter(([,v,n])=>v>=n).length;
 return '<div class="relic253">Сложная оборона · '+done+' / 12<p>Выбирай «Сложная» или выше и побеждай на любой карте. За каждое испытание — 200 Велос-монет. Для Ядра героев они не обязательны.</p></div>'+
 tasks.map(([title,v,n,desc])=>'<article class="trial254"><b>'+(v>=n?'✓ ':'')+title+'</b><em>'+Math.min(v,n)+' / '+n+'</em><p>'+desc+'</p><div><i style="width:'+Math.min(100,v*100/n)+'%"></i></div></article>').join('')
}

function tasks253(b){
 return [['Лёгкая · победы',b.wins[0],2],['Средняя · победы',b.wins[1],3],['Сложная и выше · победы',b.wins.slice(2).reduce((n,v)=>n+(v||0),0),5],['Победи на обеих картах',b.maps.filter(Boolean).length,2],['Открой ящики',b.opened,10],['Доведи башни до ур. 3 и победи',b.stars,10],['Сложная или выше без потери жизней',b.perfect,1]]
}
const ranks253=['Обычный','Редкий','Эпический','Необычный','Легендарный','Мифический','Элитный','Древний','Космический','Божественный'];
const colors253=['#e8f2fc','#64d5ff','#dba5ff','#76f2bd','#ffce5c','#ff91ba','#9eff62','#ff9672','#cdb1ff','#fff4ac'];
const odds253=[[3,35],[1,25],[2,16],[6,8],[4,7],[7,5],[8,2.5],[5,1],[9,0.5]];
function pick253(r){for(const [k,p] of pool256()){if(r<p)return k;r-=p}return 5}
function tracks256(f){
 const towers=f.towers.filter(Boolean),kinds=new Set(towers.map(t=>t.kind));
 return [true,!f.map,f.map===1,f.hp===f.limit,!f.sales,f.built<=3,!f.ups,!(f.types&8),f.money>=300,towers.filter(t=>t.lv===3).length>=3,kinds.size>=4,f.bossKill]
}
function all256(b){
 const rows=tasks253(b);
 const titles=['Победи','Выиграй в Парке','Выиграй в Каньоне','Сохрани все жизни','Не продавай башни','Построй не больше 3 башен','Не улучшай башни','Обойдись без щита','Сохрани 300 боевых монет','Закончи с 3 башнями ур. 3','Оставь 4 разных вида башен','Уничтожь босса'];
 for(let tier=0;tier<4;tier++)titles.forEach((name,i)=>{
  const mode=[1,2,3,4][tier]+(i===0?tier:0),n=[5,3,3,2,4,2,1,3,2,2,2,3][i];
  rows.push([name+' · '+modes255[mode][0]+'+',b.q256?.[tier*12+i]||0,n,mode,i])
 });
 return rows
}
function legendProgress258(b){
 const count=rows=>rows.filter(([,v,n])=>Number.isFinite(v)&&v>=n).length;
 const quests=count(all256(b)),trials=count(expert254(b));
 return {quests,trials,complete:quests===55&&trials===12}
}
function syncLegend258(b){
 try{
  if(legendProgress258(b).complete&&typeof recordMedals191==='function')return !!recordMedals191(['legend258']);
 }catch{ /* Recheck saved defense progress on the next load. */ }
 return false
}
function legendCard258(b){
 const p=legendProgress258(b);
 return '<div class="relic253">'+(p.complete?'✓ ':'')+'Легенда обороны<p>Задания '+p.quests+'/55 · Испытания '+p.trials+'/12</p><p>'+(p.complete?'Медаль открыта в основной игре!':'Заверши оба списка, чтобы получить медаль в основной игре.')+'</p></div>'
}
function award253(f){
 if(f.eventDone||!f.hp||f.running||f.left||f.foes.length||f.wave!==f.total)return '';
 let amount=prizes252[f.mode],done=0,old=book253.relic;
 if(!change253(b=>{
  const prev=all256(b),marks=tracks256(f);
  b.q256??=[];
  prev.slice(7).forEach(([,v,n,m,i],j)=>{if(f.mode>=m&&marks[i]&&v<n)b.q256[j]=v+1});
  amount+=scoreExpert254(b,f)*200;
  b.wins[f.mode]=(b.wins[f.mode]||0)+1;b.maps[f.map]++;b.stars+=f.maxed;
  if(f.mode>=2&&f.hp===f.limit)b.perfect++;
  done=all256(b).filter(([,v,n],i)=>v>=n&&prev[i][1]<n).length;
  amount+=done*100;b.coins=(b.coins||0)+amount;return true
 }))return 'Не удалось сохранить награду';
 f.eventDone=true;
 return (legendNotice258?'🏆 Легенда обороны!<br>':'')+'+'+num(amount)+' Велос-монет'+(done?'<br>Заданий выполнено +'+done:'')+(book253.gold256?'<br>Золотая пушка открыта':'')+(book253.relic&&!old?'<br>✦ Ядро героев':'')
}










let page253='',map253=0;
scheduleDefense261();
window.addEventListener('pageshow',syncDefense261);
document.addEventListener('visibilitychange',syncDefense261);
function menu253(page='lobby',note=''){
 page253=page;
 const b=book253,btn=(s,id)=>button(s,'s253-'+id);
 const unit=k=>'<div class="unit253">'+icon252(k)+'<span>'+builds250[k][0]+'<small style="color:'+colors253[k]+'">'+ranks253[k]+'</small></span></div>';
 let html='';
 if(page==='lobby'){lobby254(b);return}
 if(page==='play'){
  const rows=modes255.slice(4*tier255,4*tier255+4).map(([name,color],j)=>{
   const i=j+4*tier255,n=waves256[i];
   return '<button class="lane248" style="background:linear-gradient('+color+',#112443)" data-id="mode250-'+i+'">' +face256(i)+name+'<i>'+n+' '+(n<5?'волны':'волн')+'</i><span>+'+num(prizes252[i])+' '+coinTD+'</span></button>'
  }).join('');
  ui('defMenu251','<div class="main244 square248"><div class="dock249 lobby253 levels255">'+['Парк','Каньон'].map((s,i)=>button((map253===i?'✓ ':'')+s,'s253-map'+i,map253===i?'active255':'')).join('')+rows+btn('‹ Назад','lobby')+btn(tier255?'‹ Уровни 1–4':'Уровни 5–8 ›','tier')+'</div></div>');return
 }
 const relic='<div class="relic253">✦ Ядро героев · '+(b.relic?'Получено навсегда':'За все 7 заданий')+'<p>+2 жизни и +50 монет в начале каждого боя защиты. Работает и после ивента.</p></div>';
 if(page==='expert')html=expertPage254(b);else if(page==='quests'){
  html='<div class="relic253">Золотая пушка · '+all256(b).filter(([,v,n])=>v>=n).length+' / 55<p>За все задания — пушка навсегда в основной игре. Цена в магазине 600 000 000 очков. За каждое новое задание +100 '+coinTD+'.</p></div>'+relic+'<p>Засчитываются победы. Знак + означает эту сложность или выше.</p>'+all256(b).map(([name,v,n],i)=>([0,7,19,31,43].includes(i)?'<h3>'+['Ядро героев','Разведка','Оборона','Спецотряд','Последний рубеж'][[0,7,19,31,43].indexOf(i)]+'</h3>':'')+'<div class="row253"><span>'+(i+1)+'. '+name+'</span><b>'+(v>=n?'✓ ':'')+Math.min(v,n)+' / '+n+'</b></div>').join('')
 }else if(page==='bag'){
  html='<div class="slots253">'+b.team.map(k=>icon252(k)).join('')+'</div><p>В отряде '+b.team.length+' из 5. Новые бойцы из ящиков появятся вверху списка.</p>'+
  [...new Set(b.owned)].reverse().filter(k=>builds250[k]).map(k=>{const [,cost,desc]=builds250[k];return '<div class="row253"><div>'+unit(k)+'<small>'+desc+' · '+cost+' боевых</small></div>'+(k===0?'Стартовый':btn(b.team.includes(k)?'Убрать':'Взять','team'+k))+'</div>'}).join('')+(b.relic?relic:'')
 }else{
  const count=b[key256()]||0;
  html='<div class="relic253">Осколки ◆ '+b.shards+'<p>'+boxes256.map((name,i)=>btn((i===box256?'✓ ':'')+name,'box'+i)).join(' ')+'</p><p>'+boxes256[box256]+' · в запасе '+count+'</p>'+btn('Купить ящик за '+coinTD+' '+num(costs256[box256]),'crate')+(box256?'':' '+btn('Ящик за ◆ 4','swap'))+'</div>'+
   (count?button('🎁 Открыть ящик','s253-roll','roll253'):'')+
   '<p>В ящике «'+boxes256[box256]+'» один из '+pool256().length+' защитников. В других ящиках они не выпадают. За повтор получишь осколок.</p>'+
   '<details><summary style="cursor:pointer;padding:3cqw;font-weight:800;color:#ffe58a">Что в ящике? · Шансы</summary>'+pool256().map(([k,p])=>'<div class="row253">'+unit(k)+'<b>'+num(p)+'%</b>'+(b.owned.includes(k)?'✓':'')+'</div>').join('')+'</details>'+btn('В инвентарь','bag')
 }
 if(page==='quests'||page==='expert')html=legendCard258(b)+html;
 html='<div class="walletPanelTD"><strong>'+coinTD+' '+num(b.coins||0)+' Велос-монет</strong>'+btn('В бой ›','play')+(page==='shop'?btn('Задания ›','quests'):btn('Магазин ›','shop'))+'</div>'+html;
 ui('store','<div class="season253"><header>'+btn('‹ Назад','lobby')+'<b>'+({expert:'Испытания',shop:'Магазин · Ящики',quests:'Задания',bag:'Инвентарь'})[page]+'</b></header><div class="time253">'+left253(21)+'</div>'+(note?'<div role="status" class="note253">'+note+'</div>':'')+html+'</div>')
}
function action253(s){
 const b=book253;
 if(['lobby','play','shop','bag','quests','expert'].includes(s)){menu253(s);return}
 if(s==='tier'){tier255=1-tier255;menu253('play');return}
 if(/^map[01]$/.test(s)){map253=+s.slice(-1);menu253('play');return}
 if(/^box[0-2]$/.test(s)&&page253==='shop'){box256=+s.slice(-1);menu253('shop');return}let msg='';
 if(s==='roll'&&page253==='shop'){
  const had=b.relic;
  if(!change253(n=>{
   if(!(n[key256()]>0))return false;
   const k=pick253(Math.random()*100),dup=n.owned.includes(k);
   n[key256()]--;n.opened++;if(n.opened===10)n.coins=(n.coins||0)+100;
   if(dup)n.shards++;else{n.owned.push(k);if(n.team.length<5)n.team.push(k)}
   msg='<div class="spin253">'+icon252(k)+'</div>'+builds250[k][0]+' · '+ranks253[k]+'<br>'+(dup?'Повтор · +1 осколок':n.team.includes(k)?'В отряде!':'В инвентаре!');return true
  }))msg='Ящиков нет';
  if(legendNotice258)msg+='<br>🏆 Легенда обороны!';
  if(book253.opened===10)msg+='<br>Задание +100 '+coinTD+'';if(book253.gold256)msg+='<br>Золотая пушка открыта';if(!had&&book253.relic)msg+='<br>✦ Ядро героев · Страж двух миров'
 }else if(/^team[1-9][0-9]?$/.test(s)&&page253==='bag'){
  const k=+s.slice(4);
  if(!change253(n=>{
   if(!n.owned.includes(k))return false;
   if(n.team.includes(k))n.team=n.team.filter(x=>x!==k);else if(n.team.length<5)n.team.push(k);else return false;
   return true
  }))msg='Освободи одну ячейку'
 }else if((s==='crate'||s==='swap')&&page253==='shop'){
  const key=s==='crate'?'coins':'shards',cost=key==='coins'?costs256[box256]:4;
  if(!change253(n=>{if(!(n[key]>=cost))return false;n[key]-=cost;const slot=key==='coins'?key256():'boxes';n[slot]=(n[slot]||0)+1;return true}))msg=key==='coins'?'Не хватает Велос-монет':'Не хватает осколков';
  else msg='Получен ящик!'



 }else return;
 menu253(page253,msg)
}
const winterEnd263=Date.parse('2027-01-02T00:00:00+03:00');
const winterClosed263=()=>Date.now()>=winterEnd263;
function syncWinter263(){
 const closed=winterClosed263(),entry=$('iceGo');
 entry.hidden=closed;entry.style.display=closed?'none':'';
 $('welcome-play').style.gridColumn=closed?'1/-1':'';
 if(!closed){
  const badge=U.querySelector('.winter253');if(badge)badge.textContent=left253(6);
  return false
 }
 if(state==='off'||['film254','def248','defMenu251','defResult251'].includes(state)||(state==='store'&&page253))return false;
 if(R&&!R.training247)persist();
 state='off';D.hidden=true;U.replaceChildren();$('welcome').inert=false;bus?.disconnect();$('welcome-play').focus();
 return true
}
function scheduleWinter263(){
 syncWinter263();
 const now=Date.now();
 if(now<winterEnd263)setTimeout(scheduleWinter263,Math.min(day253,winterEnd263-now,day253-((now-seasonStart253)%day253))+10)
}
function chooseDefense251(){def248=null;try{book253=read253()}catch{}menu253()}
function drawBase251(){
 if(page253!=='lobby'||state!=='defMenu251'||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return drawHQ254();
 const t=clock%10;
 ctx.save();ctx.translate(0,-224);workshop254(t>9.39?0:t);ctx.restore();
 rect(0,312,390,368,grad(312,368,'#06173100','#061731','#030c24'));
 rect(0,0,390,87,grad(0,87,'#04142aff','#04142acc','#04142a00'));
 txt('ЗАЩИТА',195,26,20,gold);txt('Велоса и Педи',195,57,28,white);
 if(t>9.39){ctx.save();ctx.globalAlpha=1-(t-9.39)/.61;ctx.translate(0,-224);workshop254(9.39);ctx.restore()}
}
const upgrade254=lv=>lv===1?75:150;
function sell251(t){return Math.floor((builds250[t.kind][1]+(t.lv>1?upgrade254(1):0)+(t.lv>2?upgrade254(2):0))*.6)}
function range251(t){if(t.kind===0)return 110+t.lv*10;return area255(t.kind)?108+12*t.lv:base256(t.kind)===9?155+15*t.lv:132+10*t.lv}
let road248=[[-20,151],[302,151],[302,291],[85,291],[85,443],[316,443],[316,531]];
let pads248=[];
const spaceTD=62;
function skipOK(f){return f.running&&!f.paused&&f.earlyTD==null&&f.wave<f.total&&f.kills*4>=f.count}
function placeTD(e){
 const f=def248;if(state!=='def248'||f.paused||!live253())return;
 const r=C.getBoundingClientRect(),x=(e.clientX-r.left)*390/r.width,y=(e.clientY-r.top)*680/r.height;
 if(x<22||x>368||y<115||y>550)return;
 const d=pads248.map(([a,b])=>Math.hypot(x-a,y-b)),j=d.findIndex((v,i)=>f.towers[i]&&v<=24);
 if(j>=0){defenseAct248('pad248-'+j);return}
 const warn=s=>{f.selected=-1;f.flash=2;f.note=s;defenseUI248()};
 if(d.some((v,i)=>f.towers[i]&&v<spaceTD))return warn('Слишком близко! Выбери место вне круга');
 if(Math.hypot(x-316,y-507)<57||road248.some(([a,b],i)=>{
 if(!i)return false;
 const [u,v]=road248[i-1];
 return Math.hypot(x-Math.max(Math.min(a,u),Math.min(x,Math.max(a,u))),y-Math.max(Math.min(b,v),Math.min(y,Math.max(b,v))))<39
 }))return warn('Выбери свободное место вне дороги и базы');
 let i=f.towers.findIndex(t=>!t);if(i<0)i=f.towers.length;
 pads248[i]=[x,y];f.selected=i;defenseUI248()
}
function pos248(d){
 for(let i=1;i<road248.length;i++){
  const [x,y]=road248[i-1],[a,b]=road248[i],len=Math.hypot(a-x,b-y);
  if(d<len)return [x+(a-x)*d/len,y+(b-y)*d/len];d-=len
 }
 return null
}
const builds250=[
 ['Бластер',50,'Бьёт по одному',l=>'Урон '+(2+2*l)+' · дальность '+(132+10*l)],
 ['Ледяная пушка',60,'Замедляет',l=>'Урон '+(1+l)+' · замедление '+(38+10*l)+'%'],
 ['Снеговик',75,'Бьёт по площади',l=>'Урон всем рядом '+(2+2*l)+' · радиус '+(108+l*12)],
 ['Щит героев',40,'Ловит удары',l=>'Защита +'+l+' · каждую 3-ю волну ещё +1'],
 ['Плазматрон',95,'Стреляет очередями',l=>'Урон '+(3+2*l)+' · ≈ 3,9 выстрела/с'],
 ['Гроза',105,'Бьёт по площади',l=>'Урон всем рядом '+(5+3*l)+' · радиус '+(108+12*l)],
 ['Дублет',85,'Две цели',l=>'Урон '+(4+3*l)+' по двум целям'],
 ['Вулкан',110,'Огненный залп',l=>'Урон по площади '+(9+6*l)],
 ['Вихрь',125,'Замедляет группу',l=>'Урон '+(3+3*l)+' · замедление '+(35+10*l)+'%'],
 ['Луч рассвета',150,'Против боссов',l=>'Урон '+(9+4*l)+' · боссам ×2']
];
['Иней','Айсберг','Север','Полюс','Близнецы','Лавина','Метель','Полярис','Буревестник','Комета','Пульсар','Фотон','Сверхновая','Орбита','Квазар','Туманность','Звёздный луч','Сингулярность'].forEach((name,j)=>{
 const k=10+j,base=base256(k),[,price,desc,stats]=builds250[base],rank=odds253[j%9][0];
 ranks253[k]=ranks253[rank];colors253[k]=colors253[rank];
 builds250.push([name,price+10*Math.floor(j/9),desc+' · +'+(j<9?35:75)+'%',l=>stats(l).replace(/\d+/,n=>Math.ceil(n*factor256(k)))])
});
builds250.push(
 ['Разведчик',85,'Две цели · разгон при стрельбе',l=>'Урон '+(4+3*l)+' · до 4,9 залпа/с'],
 ['Ледокол',120,'Замедляет группу',l=>'Урон '+(3+3*l)+' · по замедленным ×2'],
 ['Зенит',145,'Каждый третий луч усилен',l=>'Урон '+(9+4*l)+' · боссам ×2 · каждый 3-й ×2']
);colors253.push('#51ffe1','#81baff','#ffcf66');ranks253.push('Элитный','Полярный','Космический');
builds250[0][3]=l=>'Урон '+[0,3,5,8][l]+' · дальность '+(110+10*l);
builds250[1][3]=l=>'Урон '+(1+l)+' · замедление '+(20+10*l)+'%';
builds250[2][3]=l=>'Урон по площади '+(1+2*l)+' · радиус '+(108+12*l);
function defenseUI248(){
 const f=def248,i=f.selected,t=f.towers[i];
 let menu='';
 if(i>=0&&!f.paused){
  const info=t?builds250[t.kind]:null;
  menu='<div class="pick250'+(pads248[i][1]>350?' top251':'')+'"><div style="display:flex;justify-content:space-between;align-items:center">'+
   (t?icon252(t.kind)+info[0]+' · Ур. '+t.lv:'Поставить · '+f.money+' боевых')+button('Закрыть','close250')+'</div>'+
   (t?'<p>'+info[3](t.lv)+'</p>'+(t.lv<3?'<p>Дальше · '+info[3](t.lv+1)+'</p>'+button('Улучшить · '+(upgrade254(t.lv)),'up250'):'Максимальный уровень')+
   '<div class="tools251">'+(single255(t.kind)?button(t.strong?'Цель · сильный':'Цель · первый','target251'):'')+
   button('Продать · +'+sell251(t),'sell251')+'</div>':
    '<div class="choices250">'+f.team.map(k=>{const [name,cost,desc]=builds250[k];return button(icon252(k)+'<span>'+name+'<b>'+cost+' монет</b><small>'+desc+'</small></span>','buy250-'+k)}).join('')+'</div>')+'</div>'
 }
 ui('def248','<div class="def248"><div style="display:flex;justify-content:space-between;height:10cqw">'+button('‹ Меню','leave251')+button(f.paused?'Продолжить':'Ⅱ Пауза','stop248')+'</div>'+
 (f.paused?'':'<button data-id="skipTD" '+(skipOK(f)?'':'hidden')+' style="position:absolute;top:1.7%;left:48%;transform:translateX(-50%);font-size:3.2cqw;background:#145642;color:white;white-space:nowrap">Вызвать волну</button><button aria-label="Выбрать место" data-id="groundTD" style="position:absolute;inset:15% 0 17%;width:100%;height:68%;padding:0;border:none;box-shadow:none;background:transparent;pointer-events:auto;touch-action:manipulation"></button>'+pads248.map(([x,y],j)=>f.towers[j]?'<button aria-label="'+builds250[f.towers[j].kind][0]+' уровень '+f.towers[j].lv+'" data-id="pad248-'+j+'" class="pad248 built248" style="left:'+x/3.9+'%;top:'+y/6.8+'%"></button>':'').join(''))+menu+'</div>')
}
function defenseAct248(id){
 const f=def248;
 if(id==='stop248'){f.paused=!f.paused;defenseUI248();return}
 if(f.paused)return;
 if(id==='skipTD'){if(!skipOK(f))return;f.earlyTD=1;f.note='Следующая волна через 1 с';f.flash=1;defenseUI248();return}
 if(/^pad248-\d+$/.test(id)){const i=+id.slice(7);if(!f.towers[i])return;f.selected=f.selected===i?-1:i}
 else if(id==='close250')f.selected=-1;
 else if(f.selected>=0){
  const t=f.towers[f.selected];
  if(t&&id==='target251'&&(single255(t.kind))){t.strong=!t.strong;defenseUI248();return}
  if(t&&id==='sell251'){
   f.sales++;f.money+=sell251(t);if(t.kind===3)f.armor=Math.max(0,f.armor-shieldTD(t,f));
   delete f.towers[f.selected];f.selected=-1;defenseUI248();return
  }
  const buy=!t&&/^buy250-[0-9]{1,2}$/.test(id)&&f.team.includes(+id.slice(7));
  if(!buy&&!(t&&id==='up250'&&t.lv<3))return;
  const k=buy?+id.slice(7):t.kind,cost=buy?builds250[k][1]:upgrade254(t.lv);
  if(f.money<cost){f.note='Не хватает монет · ещё '+(cost-f.money);f.flash=2;return}
  f.money-=cost;
  if(buy){f.built++;f.types|=1<<k;f.towers[f.selected]={kind:k,lv:1,wait:0,angle:-Math.PI/2}}
  else {f.ups++;t.lv++;if(t.lv===3)f.maxed++}
  if(k===3)f.armor+=buy?shieldTD(f.towers[f.selected],f):1;
  f.selected=-1;f.note=builds250[k][0]+' · уровень '+(buy?1:t.lv);f.flash=1.5
 }else return;
 defenseUI248()
}
function stage256(f){return 1+(f.wave-1)*(2+2*f.mode)/(f.total-1)}
function startWaveTD(f){
 f.start256=f.time;f.running=true;f.wave++;f.earlyTD=null;
 const stage=stage256(f),count=4+2*Math.ceil(stage)+f.mode;
 f.kills=0;f.count=count;
 const w={wave:f.wave,total:f.total,mode:f.mode,stage,left:count,spawn:0};
 (f.groupsTD??=[]).push(w);
 f.armor=f.towers.reduce((a,t)=>a+(t.kind===3?shieldTD(t,f):0),0);
 const b=U.querySelector('[data-id="skipTD"]');if(b)b.hidden=true
}
function shieldTD(t,f){return t.lv+(f.wave>0&&f.wave%3===0?1:0)}
function stepDefense248(dt){
 const f=def248;if(f.paused)return;
 f.time+=dt;f.flash-=dt;
 if(!f.running){
  f.delay-=dt;if(f.delay>1e-7)return;
  startWaveTD(f)
 }else if(f.earlyTD!=null&&(f.earlyTD-=dt)<=1e-7)startWaveTD(f);
 f.left=0;
 for(const w of f.groupsTD){
  if(w.left&&(w.spawn-=dt)<=1e-7){
   const boss=w.wave===f.total&&w.left===1,hp=Math.round((1.2+.08*f.mode+(f.mode<=2?.32:.6)*(w.wave-1)/(f.total-1))*(boss?115+f.mode*75:(4+w.stage*5+f.mode*2)*1.05)*(1+Math.max(0,f.mode-2)*.09));
   if(boss){f.note='Босс на пути к героям!';f.flash=2.6}
   f.foes.push({d:0,hp,max:hp,boss,slow:0,pos:pos248(0),wave:w.wave,speed:boss?49:53+w.stage*9});w.left--;w.spawn=.92-.08*f.mode
  }
  f.left+=w.left
 }
 for(const e of f.foes){
  e.slow-=dt;e.d+=dt*e.speed*(e.slow>0?e.rate:1);e.pos=pos248(e.d);
  if(!e.pos){const damage=e.boss?5:1,blocked=Math.min(damage,f.armor);f.armor-=blocked;f.hp=Math.max(0,f.hp-damage+blocked);e.hp=0}
 }
 f.towers.forEach((t,i)=>{
  if(t.kind===3)return;
  const [x,y]=pads248[i],area=area255(t.kind),range=range251(t);
  t.wait-=dt;
  const near=t.near257??=[];near.length=0;
  let best=null,second=null;
  const multi=base256(t.kind)===6&&t.wait<=0;
  for(const o of f.foes){
   if(o.hp<=0)continue;
   const dx=x-o.pos[0],dy=y-o.pos[1];
   if(dx*dx+dy*dy>=range*range)continue;
   if(area&&t.wait<=0)near.push(o);
   if(!best||((t.strong?o.hp-best.hp:0)||o.d-best.d)>0){second=best;best=o}
   else if(multi&&(!second||((t.strong?o.hp-second.hp:0)||o.d-second.d)>0))second=o
  }
  t.target252=best;if(!best){if(t.kind===28)t.volley=0;return}
  t.angle=Math.atan2(best.pos[1]-y,best.pos[0]-x);
  if(t.wait>0)return;
  if(!area){near.push(best);if(multi&&second)near.push(second)}
  const kind=base256(t.kind);t.volley=(t.volley||0)+1;t.wait=[.43,.55,1.18,0,.25,.8,.38,.93,.65,.31][kind];
   if(t.kind===0)t.wait=[0,.68,.58,.49][t.lv];
   if(t.kind===1)t.wait=.78;
   if(t.kind===2)t.wait=1.5;
   if(t.kind===28)t.wait=Math.max(.2,.4-.04*t.volley);
   t.wait*=(t.kind===0?1.4:t.kind<=2?1.25:1.12)/1.1;
  for(const e of near){
   e.hp-=t.kind===0?[0,3,5,8][t.lv]:t.kind===2?1+2*t.lv:Math.ceil(factor256(t.kind)*((t.kind===29&&e.slow>0)||(t.kind===30&&t.volley%3===0)?2:1)*(kind===9?(9+4*t.lv)*(e.boss?2:1):kind===8?3+3*t.lv:kind===7?9+6*t.lv:kind===6?4+3*t.lv:kind===5?5+3*t.lv:kind===4?3+2*t.lv:kind===1?1+t.lv:2+2*t.lv));
   if(kind===1||kind===8){e.slow=1.3;e.rate=(t.kind===1?.8:kind===1?.62:.65)-.1*t.lv}
   if(!area)f.shots.push({x,y,end:e.pos,range:0,life:.22,c:colors253[t.kind],ray:kind===9})
   if(e.hp<=0){f.money+=2;if(e.wave===f.wave)f.kills++;if(e.boss)f.bossKill=true;
    if(f.kills===Math.ceil(f.count/4)&&skipOK(f)){const b=U.querySelector('[data-id="skipTD"]');if(b)b.hidden=false}}
  }
  if(area)f.shots.push({x,y,end:best.pos,range,life:.22,c:colors253[t.kind]})
 });
 f.shots=f.shots.filter(o=>(o.life-=dt)>0);
 f.foes=f.foes.filter(e=>e.hp>0);
 for(const w of f.groupsTD){
  if(w.left||w.ended||f.foes.some(e=>e.wave===w.wave))continue;
  w.ended=true;
  if(f.hp&&w.wave<f.total){
   const bonus=Math.ceil(400/(f.total-1));f.money+=bonus;
   if(f.earlyTD==null){f.note='Волна '+w.wave+' завершена · +'+bonus+' монет';f.flash=2}
  }
 }
 f.groupsTD=f.groupsTD.filter(w=>!w.ended);
 if(!f.hp||(!f.groupsTD.length&&f.earlyTD==null)){
  f.running=false;f.shots=[];
  if(!f.hp||f.wave===f.total){
   const prize=award253(f);
   ui('defResult251','<div class="iceStack"><strong style="color:white;text-shadow:none;background:#10264c;padding:12px;border-radius:15px">'+(f.hp?'Герои спасены! '+f.total+' / '+f.total+(f.total<5?' волны':' волн')+'<br><span style="color:#ffe082">'+prize+'</span>':'Крокозябры прорвались!')+'</strong>'+button('Повторить','mode250-'+f.mode,'hot')+button('Штаб защиты','def248')+button('Главное меню','leave251')+'</div>');return
  }
  f.delay=12;defenseUI248()
 }
}
const art257=new Map();
function tower257(id,img,k){
 if(!art257.has(id)){
  const tile=document.createElement('canvas');tile.width=tile.height=96;
  const pen=tile.getContext('2d'),base=base256(id);
  if(id>=10||base===4||base===5)pen.filter='hue-rotate('+(id>=10?id*61%360:base===4?265:98)+'deg)';
  pen.drawImage(img,k%2*192,k>1?192:0,192,192,0,0,96,96);
  art257.set(id,tile)
 }
 return art257.get(id)
}
function guardArt250(t,x,y){
 const id=t.kind;
 at(x,y,1,()=>{
  if(t.kind>=10){dot(0,0,30,colors253[t.kind]);t={...t,kind:base256(t.kind)}}const c=['#ff9e35','#53dbff','#fdfdff','#73eebd'][t.kind];
  const img=t.kind>=6?atlas255:atlas252;
  if(img.complete&&img.naturalWidth){
   ctx.save();ctx.scale(1,.33);dot(0,48,24,'#031b3a66');ctx.restore();
   const sz=55+t.lv*3,k=t.kind>=6?t.kind-6:t.kind%4;
   ctx.save();
   if(single255(t.kind)){
    if(cos(t.angle)<0)ctx.scale(-1,1);
    ctx.rotate(Math.asin(sin(t.angle))*.34);
    if(t.wait>(k===0?.33:.45))ctx.translate(-3,0)
   }
   const slot=specialSlot260(id);
   if(slot!==-1&&specialArt260.complete&&specialArt260.naturalWidth){
    const side=specialArt260.naturalWidth/2;
    ctx.drawImage(specialArt260,(slot%2)*side,Math.floor(slot/2)*side,side,side,-sz/2,-sz/2-5,sz,sz)
   }else ctx.drawImage(tower257(id,img,k),-sz/2,-sz/2-5,sz,sz);
   ctx.restore()
  }else{
  dot(0,3,22,navy);dot(0,0,20,'#526ea4');dot(0,0,17,'#1e324f');
  if(single255(t.kind)){
   ctx.save();ctx.rotate(t.angle);
   rect(3,-9,30,18,navy,4);rect(4,-6,26,12,c,2);rect(23,-11,10,22,navy,3);rect(25,-9,5,18,c,1);
   ctx.restore();dot(0,0,14,c);dot(-3,-4,7,white);dot(0,0,6,'#35507a')
  }else if(t.kind===2){
   dot(0,4,15,white);dot(0,-11,11,white);rect(-13,-4,26,6,red,2);
   rect(-12,-21,24,5,navy,2);rect(-8,-29,16,10,navy,2);dot(-4,-12,2,navy);dot(4,-12,2,navy);tri('#ff8829',0,-10,12,-8,0,-6)
  }else{
   tri(c,-14,-12,0,-17,14,-12,11,4,0,14,-11,4);star(0,-3,9,navy)
  }
  }
  rect(-14,16,28,11,navy,5);for(let j=0;j<t.lv;j++)dot((j-(t.lv-1)/2)*8,19,3,gold)
 })
}
function walker250(e,wave){
 const [x,y]=e.pos,next=pos248(e.d+1),walk=sin(e.d*.21);
 const type=e.boss?3+def248.mode%3:(wave-1)%3;
 at(x,y-3+walk*2,e.boss?.57:.31,()=>{
  if(!next||next[0]>=x)ctx.scale(-1,1);
  ctx.rotate(.08*walk);if(e.slow>0)ctx.filter='hue-rotate(145deg)';
  if(!cache256.has(type)){const tile=document.createElement('canvas');tile.width=tile.height=220;drawDragon21(tile.getContext('2d'),{x:110,y:110,type,phase:1,shield:0});cache256.set(type,tile)}
  ctx.drawImage(cache256.get(type),-110,-110)
 });














 if(e.hp<e.max||e.boss){const h=y-(e.boss?51:23);rect(x-14,h,28,4,navy,2);rect(x-14,h,28*e.hp/e.max,4,'#44df80',2)}
}
function scenery257(f){
 rect(0,0,390,680,f.map?grad(0,680,'#281946','#83473e','#c77846','#43254c'):grad(0,680,'#101c43','#215853','#368e6c','#103255'));
 ctx.save();ctx.beginPath();ctx.rect(0,0,390,128);ctx.clip();ctx.scale(1,.69);citySky(ctx,f.map?'autumn':'winter');ctx.restore();
 rect(0,0,390,60,'#081332aa');
 if(!f.map){rect(0,125,390,555,grad(125,555,'#bcdafa','#7faacb','#355b8b'));for(let i=0;i<11;i++)cityPine(ctx,i*39,135,.38+.23*sin(i)*sin(i))}
 for(let i=0;i<52;i++){
  const x=i*79%390,y=125+i*131%430;
  dot(x,y,5+i%7,'#20584366');dot(x-3,y-4,3,'#a3df8a55')
 }
 for(let j=0;j<8;j++){
  let x=j%2?369:23,y=189+j*43;
  if(f.map){tri('#70342b',x-18,y+13,x-9,y-24,x+12,y-14,x+17,y+13);tri('#ffc078',x-9,y-24,x+12,y-14,x-11,y-13);continue}
  cityPine(ctx,x,y+20,.55)
 }
 txt(modes255[f.mode][0]+' · '+f.total+' '+(f.total<5?'волны':'волн'),183,34,15,gold);
 rect(14,61,362,34,'#071b3ac9',15);

 const line=road248.flat();ribbon('#102750',54,...line);ribbon('#db9766',48,...line);ribbon('#ffe0a0',34,...line);
 for(let d=40;d<1130;d+=65){const pos=pos248(d);if(!pos)break;const [x,y]=pos;dot(x,y,3,'#71b7df')}
 rect(265,532,105,16,navy,8);rect(268,533,99,5,gold,2);

}
function drawDefense248(){
 const f=def248;
 if(!f.landscape){
  const surface=document.createElement('canvas'),main=ctx;
  surface.width=C.width;surface.height=C.height;
  try{
   ctx=surface.getContext('2d',{alpha:false});ctx.scale(C.width/390,C.height/680);
   scenery257(f);f.landscape=surface
  }finally{ctx=main}
 }
 ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(f.landscape,0,0);ctx.restore();
  txt('♥ '+f.hp+' / '+f.limit+'    •    Щит '+f.armor+'    •    '+f.money+' боевых',195,84,16);
 actor(true,295,536,62,false,false);actor(false,339,536,50,false,false);
 if(f.armor){ctx.strokeStyle='#79ffdd';ctx.lineWidth=3;ctx.beginPath();ctx.arc(316,507,54,0,7);ctx.stroke()}
 const chosen=f.towers[f.selected];
 if(chosen&&chosen.kind!==3&&!f.paused){
  const [x,y]=pads248[f.selected];ctx.save();ctx.beginPath();ctx.arc(x,y,range251(chosen),0,7);
  ctx.fillStyle='#65eaff33';ctx.fill();ctx.strokeStyle='#bdfbff';ctx.lineWidth=2;ctx.stroke();ctx.restore()
 }
 if(!f.paused){ctx.save();ctx.fillStyle='#ff25321a';ctx.strokeStyle='#ff3849cc';ctx.lineWidth=2;
 f.towers.forEach((t,i)=>{ctx.beginPath();ctx.arc(...pads248[i],spaceTD,0,Math.PI*2);ctx.fill();ctx.stroke()});ctx.restore()}
 pads248.forEach(([x,y],i)=>{
  if(i===f.selected)dot(x,y,29,gold);
  if(f.towers[i])guardArt250(f.towers[i],x,y);
  else if(i===f.selected)dot(x,y,19,'#10cba8')
 });
 for(const e of f.foes){
  if(e===chosen?.target252&&(single255(chosen.kind))){
   ctx.save();ctx.strokeStyle=gold;ctx.lineWidth=2;ctx.beginPath();ctx.arc(e.pos[0],e.pos[1],e.boss?34:20,0,7);ctx.stroke();ctx.restore()
  }
  walker250(e,e.wave)
 }
 const chief=f.foes.find(e=>e.boss);
 if(chief&&f.selected<0){
  rect(65,99,260,20,navy,9);rect(68,102,254*chief.hp/chief.max,14,'#b92a4a',7);
  txt('БОСС · '+chief.hp+' / '+chief.max,195,114,12)
 }
 for(const o of f.shots){
  const a=o.life/.22;
  if(o.range){ctx.save();ctx.globalAlpha=a;ctx.beginPath();ctx.arc(o.x,o.y,1+(1-a)*o.range,0,7);ctx.strokeStyle=o.c;ctx.lineWidth=4;ctx.stroke();ctx.restore()}
  else if(o.ray){ribbon(gold,7*a,o.x,o.y,...o.end);ribbon(white,3*a,o.x,o.y,...o.end)}
  else dot(o.x*a+o.end[0]*(1-a),o.y*a+o.end[1]*(1-a),6,o.c)
 }
 if(f.running&&f.time-f.start256<1.3&&f.selected<0){rect(88,241,214,46,navy,16);txt((f.wave===f.total?"БОСС · ":"ВОЛНА ")+f.wave+" / "+f.total,195,271,22,gold)}rect(15,575,360,79,'#061933cf',18);
 txt(f.paused?'Пауза':f.running?'Волна '+f.wave+' / '+f.total+' · Осталось '+(f.left+f.foes.length):'Волна '+(f.wave+1)+' через '+Math.ceil(f.delay)+' сек.',195,607,21,gold);
 txt(f.flash>0?f.note:'Ставь вне круга · Нажми бойца для улучшения',195,636,13);
 if(f.selected>=0&&!f.paused)txt((f.flash>0?f.note+' · ':'')+(f.running?'Волна '+f.wave:'Старт через '+Math.ceil(f.delay)+' с'),195,118,14,gold)
}

function home(msg=''){
 save.seen=true;save.story240=true;persist();time=0;
 if(news242)msg=[msg,rewardText242()].filter(Boolean).join(' · ');
 const claimed=save.day===today(),target='Этап '+save.stage+' / 50';
 
 ui('home','<div class="main244 square248"><div class="nav244">'+button(icon244('exit')+'Меню','exit','back244')+
 '<span class="next245" aria-label="До бульдозера">Бульдозер '+roofClock245(180-save.roofTime245)+'</span><span class="money244"><span>❄</span>'+num(save.cash)+'</span></div>'+
 '<div class="winter253">'+left253(6)+'</div>'+
 (msg?'<p class="note244" role="status">'+msg+'</p>':'')+
 plaza248(target,claimed))
}
function showLooks244(turn=0){
 if(!turn){big245=false;drafts245=[pedyaChoice243(),velosChoice245()]}
 else big245=turn===2;
 trying244=drafts245[+big245];changed244=clock;
 const current=big245?velosChoice245():pedyaChoice243();
 ui('wardrobe','<div class="closet244"><div class="nav244">'+button(icon244('exit')+'Назад','back244','back244')+
 '<div class="heroes245" role="group" aria-label="Кого переодеть">'+['Педя','Велос'].map((name,i)=>'<button data-id="hero245-'+i+'" aria-pressed="'+(+big245===i)+'">'+name+'</button>').join('')+'</div></div>'+
 '<div class="arrows244"><button data-id="prev244" aria-label="Предыдущий костюм">'+icon244('exit')+'</button><button data-id="next244" aria-label="Следующий костюм">'+icon244('exit')+'</button></div>'+
 '<div class="name244" aria-live="polite"></div><div class="looks244">'+
 looks244.map((item,i)=>'<button data-id="try244-'+i+'" aria-pressed="'+(trying244===i)+'" class="look244'+(i===current?' worn244':'')+'" style="--light244:'+item.accent+'"><canvas width="194" height="164" aria-hidden="true"></canvas><span>'+lookName245(big245,i)+'</span></button>').join('')+
 '</div>'+button('Надеть','wear244','gold244')+
 '<button class="share245" data-id="share245" '+(save.shared245?'disabled':'')+'>'+(save.shared245?'✓ В обычной игре · «Костюмы» → «Зимние»':'Перевести в обычную игру')+'</button></div>');
 select244(trying244);
 U.querySelector?.('[data-id="try244-'+trying244+'"]')?.focus?.({preventScroll:true})
}
function select244(i){
 if(!Number.isInteger(i)||!looks244[i])return;
 trying244=i;changed244=clock;drafts245[+big245]=i;
 if(!U.querySelector)return;
 const same=drafts245[0]===pedyaChoice243()&&drafts245[1]===velosChoice245();
 U.querySelector('.name244').textContent=lookName245(big245,i);
 U.querySelectorAll('.look244').forEach((b,n)=>b.setAttribute('aria-pressed',String(i===n)));
 U.querySelector('[data-id="wear244"]').textContent=same?'Уже надето · К меню':'Надеть'
}
function portrait244(){
 if(!U.querySelectorAll||!(big245?velosFrames:pedyaFrames)[0])return;
 const previous=ctx,saved=trying244;
 try{
  for(const [i,canvas] of Array.from(U.querySelectorAll('.look244 canvas')).entries()){
   if(canvas.dataset.drawn)continue;
   ctx=canvas.getContext('2d');ctx.setTransform(2,0,0,2,0,0);
   trying244=i;actor(big245,46,125,95);
   canvas.dataset.drawn='1'
  }
 }finally{ctx=previous;trying244=saved}
}
function wardrobeView244(){
 portrait244();
 rect(0,0,390,680,grad(0,650,'#0a1942','#255684','#113668','#071936'));
 ctx.save();ctx.beginPath();ctx.rect(0,0,390,326);ctx.clip();
 ctx.translate(0,-27);polarSky(155);summit(130,196,.96);summit(320,218,.7);village(clock*2,296);
 for(let j of [0,1,2,3])cityPine(ctx,[5,56,340,385][j],316,[1.04,.56,.78,1.12][j]);
 rect(0,295,390,64,grad(295,64,'#ade1ff','#e9ffff','#6ba3d2'));
 ctx.restore();
 for(let i=0;i<37;i++)dot((i*157+clock*5+sin(clock+i)*8)%390,(i*57+clock*(17+i%12))%308,1+i%4*.3,'#edfeffac');
 ctx.save();ctx.translate(195,299);ctx.scale(1,.15);
 dot(0,40,119,'#386ba580');dot(0,12,111,'#3588bd');dot(0,-15,111,'#b8eeff');dot(0,-32,107,white);dot(0,-34,61,'#88b3d7aa');ctx.restore();
 const d=clock-changed244,u=cl((d-.04)/.62),hop=4*u*(1-u);
 if(d<.85)for(let j=0;j<16;j++){
  const a=j*Math.PI/8,p=cl(d/.85);
  star(195+cos(a)*(46+55*p),200+sin(a)*(74+42*p),5*(1-p),j%2?white:gold)
 }
 actor(big245,195,296-hop*26,178-hop*20,false,true,hop>.12?3:0);
 rect(0,315,390,40,grad(315,40,'#0a244500','#113968'));
 rect(0,354,390,326,grad(354,326,'#113968','#081936'));
}

function actor(big,x,y,h,move=false,dress=true,pose=0){
const preview=state==='wardrobe',event=dress&&(state==='home'||state==='ready'||state==='run'||state==='roof'||state==='mini'||state==='roofPause');
const p=preview&&!big245?trying244:event?pedyaChoice243():0;
const v=preview&&big245?trying244:event?velosChoice245():0;
const look=big?v:p,palette=p||v?palette245(p,v):'holiday';
if(!move){
 const f=(big?velosFrames:pedyaFrames)[pose];
 if(f){
 const w=h*f.width/f.height;
 at(x-w/2,y-h+1.4*sin(clock*3+Number(big)),h/f.height,()=>{
 if(!dress){ctx.drawImage(f,0,0);return}
 let a=outfitFrame(f,big,pose,false,palette);
 ctx.drawImage(a.tile,0,0);ctx.translate(-a.left,-a.up);ctx.scale(1/a.unit,1/a.unit);
 if(look){(big?velosKit245:wear244)(a.fit,look,pose===3);return}
 const [cx,top,chin,r,waist]=a.fit;
 scarf(big,a.fit);hat(cx+(big?8:3),top+3,r/(big?53:52),big,pose===3?1:0);
 if(big){rect(cx-40,waist-14,110,13,'#231d31',5);rect(cx+16,waist-17,25,18,gold,3);rect(cx+21,waist-13,15,10,'#231d31',2);for(let i=0;i<7;i++)dot(cx-14+i*10,chin+6+6*sin(i*.51),8,white)}
 else{txt('❄',cx+26,waist-10,22)}
 });return
 }
}
let art=big?velosRun100:pedyaRun100;if(!art.naturalWidth)return;
let n=move?Math.floor((state==='run'&&R?R.d*(big?.71:.76):clock*125))%100:0;
at(x,y+(move?sin(clock*15)*2:sin(clock*3)),h/180,()=>{
ctx.translate(-96,-180);
if(dress){
 const a=outfitFrame(art,big,n,true,palette);ctx.drawImage(a.tile,0,0);
 if(look)(big?velosKit245:wear244)(a.fit,look,true);else trim(big,a.fit)
}
else ctx.drawImage(art,n%10*192,Math.floor(n/10)*192,192,192,0,0,192,192)
})}
function pair(){
 const u=cl((clock%3.4-.5)/.84),lift=4*u*(1-u);
 for(const [x,w] of [[86,59-13*lift],[188,37-13*lift]])at(x,455,1,()=>{ctx.scale(1,.15);dot(0,0,w,'#0f4b7738')});
 actor(true,87,456-64*lift,169-21*lift,false,true,lift>.08?3:0);actor(false,188,458-64*lift,131-21*lift,false,true,lift>.08?3:0)
}
function door(x,y,w,h){rect(x,y,w,h,'#562943',5);rect(x+4,y+4,w-8,h-8,grad(y,h,'#aa493a','#6c2339'),4);for(let i=0;i<2;i++){rect(x+10,y+10+i*h/2,w-20,h/2-20,'#ffb454',4);rect(x+13,y+13+i*h/2,w-26,h/2-26,'#8d3041',5)}dot(x+w-14,y+h/2,7,gold)}
function ribbon(c,w,...points){
 ctx.save();ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineJoin=ctx.lineCap='round';ctx.beginPath();
 for(let i=0;i<points.length;i+=2)ctx.lineTo(points[i],points[i+1]);ctx.stroke();ctx.restore()
}
function parcel(x,y,z,c){at(x,y,z,()=>{
 rect(-18,-30,36,30,'#431939',4);rect(-16,-28,32,26,c,3);rect(-19,-31,38,8,c,2);
 rect(-4,-31,8,30,gold);for(let j of [-1,1]){dot(j*6,-34,6,gold);dot(j*7,-34,3,c)}
 star(10,-13,4,white)
})}
function spruce(x,y,z){
 if(!spruce.art){
  const base=ctx,c=document.createElement('canvas'),lights=[];
  c.width=392;c.height=596;
  let seed=713;
  const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
  function pad(x,y,w,h,tone,tilt=0){
   ctx.beginPath();ctx.ellipse(x,y,w,h,tilt,0,7);ctx.fillStyle=tone;ctx.fill()
  }
  try{
   ctx=c.getContext('2d');ctx.scale(2,2);ctx.translate(98,280);ctx.lineCap='round';
   pad(0,0,95,14,'#6791c783');pad(-10,1,68,9,'#40528371');
   rect(-8,-233,16,227,'#563044');
   tri('#053c44',0,-239,-72,-43,-35,-25,24,-21,67,-42);
   // Dense boughs with snow resting on the tops, dark needles beneath.
   for(let i=8;i>=0;i--){
    const h=-211+i*22.3,w=13+i*8.1;
    for(let b=5;b>=0;b--)for(const side of b?[1,-1]:[1]){
     const u=b/5,ex=side*w*u,ey=h-11*u*u+rnd()*5,dx=ex*.67,dy=29-u*5;
     const X=a=>ex-dx*(1-a),Y=a=>ey-dy*(1-a)+4*sin(a*3.14);
     const color=['#0c6e5f','#145b58','#127067','#135556'][i%4];
     ribbon('#053745',15,X(0),Y(0),X(.55),Y(.55),ex,ey);
     for(let n=9;n>=0;n--){
      const a=n*.1,x0=X(a),y0=Y(a);
      for(let k of [-1,1]){
       const tx=x0+side*u*7+k*(4+rnd()*4),ty=y0+5+6*rnd();
       ribbon('#053b41',3.6,x0,y0,tx,ty);
       ribbon(color,2.3,x0,y0,tx,ty-1);
       ribbon(n%2?'#5abb8f':'#32a38b',.85,x0*.55+tx*.45,y0*.55+ty*.45-1,tx,ty-2)
      }
     }
     if(b>0&&(b===5||rnd()>.35)){
      for(let n=0;n<7;n++){
       const a=.36+.097*n,p=6+rnd()*4;
       pad(X(a),Y(a)-4,p,4.2,'#8ac3e2',side*.25);
       pad(X(a),Y(a)-6,p-1,2.9,'#f3fdff',side*.25)
      }
     }
    }
   }
   for(let j=0;j<5;j++){
    const w=17+13*j,y=-216+j*39,n=5+j*3;
    let a0;
    for(let i=0;i<=n;i++){
     const u=2*i/n-1,a=u*w,b=y+(1-u*u)*(10+j*1.8)+u*(j%2?7:-7);
     if(i)ribbon('#563d33',1.8,...a0,a,b);
     a0=[a,b];lights.push([a,b+1,rnd()*6]);cityGlow(ctx,a,b+1,10,'#ffba4c')
    }
   }
   const glass=[['#ffd3ae','#ef234d','#8b0035'],['#fffcc8','#ffb623','#c05705'],['#dafdff','#2198ec','#352281']];
   for(let [a,b,k,size] of [[-7,-190,0,7],[15,-180,1,6],[-17,-156,1,8],[6,-144,2,7],[30,-139,0,8],[-37,-126,0,6],[-13,-111,0,8],[18,-101,1,8],[43,-107,2,7],[-44,-94,2,9],[-24,-74,1,8],[4,-64,0,10],[34,-68,2,7],[53,-76,0,8],[-61,-57,0,8],[65,-42,1,7]]){
    at(a,b,size,()=>{
     ribbon('#ffc965',.11,0,-2,0,-.88);rect(-.3,-1.2,.6,.37,gold,.12);
     dot(.04,.12,1.11,'#031e3c93');
     const g=ctx.createRadialGradient(-.35,-.35,.08,-.21,-.2,1.25);
     glass[k].forEach((c,i)=>g.addColorStop(i*.5,c));dot(0,0,1,g);
     if(k===2)star(.03,.15,.53,white);
     if(!k)for(let j=-4;j<=4;j++)dot(j*.22,.16-j*j*.009,.075,'#fff2ba');
     dot(-.36,-.49,.24,white);dot(.34,.6,.12,'#ffffffbf')
    })
   }
   cityGlow(ctx,0,-249,33,'#ffda57');star(0,-249,22,'#db6c18');star(0,-249,20,'#ffbb27');
   for(let k=0;k<5;k++)at(0,-249,1,()=>{ctx.rotate(k*Math.PI*.4);tri('#fff9ba',0,-19,-5,-6,0,0);tri('#ffe985',0,0,0,-19,5,-6)});
   for(const [dx,dy,v,color] of [[-46,-2,1.14,'#c93359'],[43,-4,1.2,'#1e9fc9'],[-4,1,1.15,'#843bbe'],[17,7,.89,red],[63,3,.77,'#0ca886'],[-62,7,.7,'#2571de']]){
    parcel(dx,dy,v,color);
    at(dx,dy,v,()=>{
     rect(-3,-30,2,29,'#fffcc3');
     for(let k of [-1,1]){star(k*11,-10,3,white);ribbon('#fae78a',2,0,-33,k*11,-21)}
     pad(-11,-31,6,1.8,white)
    })
   }
  }finally{ctx=base}
  spruce.art=c;spruce.lights=lights
 }
 at(x,y,z,()=>{
  ctx.drawImage(spruce.art,-98,-280,196,298);
  for(const [a,b,p] of spruce.lights){
   const u=.5+.5*sin(clock*3.2+p);
   dot(a,b,1.9+u,'#ffb92e');dot(a,b,1.2+u,'#fffad2');if(u>.86)star(a,b,41*(u-.86),white)
  }
  star(0,-249,6+2*sin(clock*3),white)
 })
}
function chalet(open=0){
 const wood='#452335',light='#fff7d0',iceBlue='#badbf4';
 if(!chalet.art){
  const base=ctx,c=document.createElement('canvas'),lights=[];
  c.width=960;c.height=858;
  let seed=9021;
  const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
  function snow(x,y,w,h){
   for(let j=0;j<2;j++){
    ctx.beginPath();ctx.ellipse(x,y-j*h*.32,w,h-j*h*.22,0,0,7);ctx.fillStyle=j?white:iceBlue;ctx.fill()
   }
  }
  function pane(x,y,w,h){
   cityGlow(ctx,x+w/2,y+h/2,w,'#ffac32');
   rect(x-4,y-4,w+8,h+8,wood,4);rect(x-2,y-2,w+4,h+4,'#d48750',3);
   rect(x,y,w,h,grad(y,h,'#ff9643','#fff397','#ffbc38'));
   tri('#af2e39',x,y,x+9,y,x+4,y+h*.57,x+8,y+h,x,y+h);
   tri('#bd3540',x+w,y,x+w-9,y,x+w-5,y+h*.57,x+w-8,y+h,x+w,y+h);
   tri('#ffffe985',x,y+h*.61,x+w*.44,y,x+w*.69,y,x,y+h*.93);
   tri('#ffffed66',x+w*.42,y+h,x+w,y+h*.25,x+w,y+h*.42,x+w*.57,y+h);
   rect(x+w*.5-1.4,y,2.8,h,wood);rect(x,y+h*.47,w,3,wood);
   rect(x-5,y+h+1,w+10,6,wood,2);snow(x+w*.48,y+h+1,w*.66,3.5)
  }
  function garlandLine(ax,ay,bx,by,n,fall){
   let last;
   for(let i=0;i<=n;i++){
    const u=i/n,x=ax+(bx-ax)*u,y=ay+(by-ay)*u+sin(Math.PI*u)*fall;
    if(last)ribbon('#17403a',3,...last,x,y);
    last=[x,y];lights.push([x,y+2,i*.89+x*.1]);dot(x,y+1,2.3,'#3b2741')
   }
  }
  try{
   ctx=c.getContext('2d');ctx.scale(3,3);ctx.translate(42,-147);ctx.lineCap=ctx.lineJoin='round';
   // Recessed wing, dark roof and snow caps.
   rect(151,296,101,99,wood,4);
   for(let i=0;i<11;i++)rect(174,294+i*9,80,8,grad(294+i*9,8,'#ac654f','#754243','#452435'),3);
   tri('#572839',97,193,177,210,265,307,199,304);
   tri('#769ac2',98,187,180,200,266,298,197,295);
   for(let i=0;i<8;i++)ribbon('#c5e4f8',2.5,111+i*9,191+i,200+i*9,295+i*.4);
   ribbon(iceBlue,13,102,190,179,199,265,297);ribbon(white,9,102,186,179,195,265,293);
   pane(212,313,29,47);snow(225,394,50,9);
   // A brick chimney, log ends and the timber front.
   rect(21,197,28,84,wood,2);
   for(let j=0;j<10;j++)for(let i=0;i<2;i++)
    rect(23+i*13,201+j*7,12,6,(i+j)%2?'#ac5743':'#dc8356',1);
   rect(16,192,38,10,'#563046',3);snow(35,192,20,5);
   rect(-5,295,205,107,'#381d34');
   for(let i=0;i<19;i++){
    const y=213+i*10,x=Math.max(-7,96-(y-198)*1.14),w=194-2*x;
    rect(x,y,w,10,grad(y,10,'#ea9b56','#ae5336','#763034','#542839'),4);
    for(let k=0;k<6;k++){
     let p=x+rnd()*w;
     ribbon('#6b293c80',.7,p,y+4,Math.min(x+w,p+16),y+5)
    }
    if(y>300)for(const a of [4,193]){dot(a,y+4,5.4,wood);dot(a,y+4,4,'#db8653');dot(a,y+4,2,'#ae5237')}
   }
   // Scalloped carved gable under a curved, snow-laden eave.
   for(const side of [-1,1]){
    const line=u=>[99+side*119*u,193+115*u+5*sin(3.85*u)-16*u**7];
    for(const [dy,size,color] of [[16,22,wood],[15,15,'#a95337'],[18,1.5,'#f9b05a'],[4,19,'#89b6e4'],[0,17,'#daedff'],[-4,12,white]]){
     let path=[];for(let i=0;i<=36;i++){const [a,b]=line(i/36);path.push(a,b+dy)}
     ribbon(color,size,...path)
    }
    for(let j=1;j<13;j++){
     const u=j/12,[a,b]=line(u);
     snow(a,b-6,7+rnd()*4,4+rnd()*3);
     const h=4+rnd()*14;
     tri('#c5e8ff',a-2.4,b+8,a+2.8,b+9,a,b+9+h);
     ribbon(white,1,a-1,b+9,a,b+7+h);
     dot(a,b+21,2.1,'#facc7c');lights.push([a,b+26,j*.74])
    }
   }
   cityGlow(ctx,99,257,42,'#ffba42');
   for(const [r,c] of [[26,wood],[23,'#de9252'],[21,wood],[18,'#ffe99b']])dot(99,257,r,c);
   ribbon(wood,3,99,238,99,275);ribbon(wood,3,80,257,118,257);
   snow(98,279,20,3);
   for(let side of [-1,1])for(let i=0;i<4;i++)star(99+side*(31+i*8),267+5*i,3.2,'#ffbd72');
   for(const x of [20,145])pane(x,321,37,46);
   // Veranda posts, gates and stepped entrance.
   for(const x of [9,67,138,188]){
    rect(x-5,299,10,98,wood,2);
    rect(x-3,300,5,94,'#b46641');
    for(let y of [309,316,370,381,389])rect(x-7,y,14,4,'#db8d4c',1);
    for(let y of [328,344,359])star(x,y,3.8,'#ffd990')
   }
   rect(0,396,202,9,'#482637',3);snow(27,400,55,5);snow(170,402,45,6);
   for(const x of [6,137]){
    for(let j=0;j<7;j++)rect(x+j*9,372,5,24,'#743740',1);
    ribbon('#c97844',3,x,374,x+53,393);ribbon('#c97844',3,x+53,374,x,393);
    rect(x-5,369,65,7,wood,3);snow(x+24,369,35,4.7)
   }
   for(let j=0;j<3;j++){
    const x=72-j*6,y=395+j*7;
    rect(x,y,208-2*x,8,wood,3);rect(x+1,y,206-2*x,5,iceBlue,2);rect(x+4,y,200-2*x,2,white)
   }
   rect(74,307,60,91,wood,3);rect(77,310,54,85,'#da8644',3);
   rect(80,313,48,82,grad(313,82,'#ffa428','#fff8ba','#ffd869'));
   rect(82,314,5,80,'#9c3d2e');rect(120,314,6,80,'#bd643e');
   rect(89,350,21,31,'#edab45');rect(91,352,17,26,'#fff5bd');
   rect(98,352,2,26,'#c97741');rect(91,364,17,2,'#c97741');
   tri('#fff9cb',91,380,108,380,121,395,83,395);
   rect(-9,290,214,14,wood,4);rect(-7,294,211,5,'#af6639',2);
   for(let j=0;j<13;j++)snow(j*16,290+1.5*sin(j),10+rnd()*5,4+rnd()*4);
   for(const [a,b] of [[5,67],[68,137],[137,190]])garlandLine(a,300,b,300,9,6);
   for(let a of [67,137]){
    cityGlow(ctx,a,321,17,'#ff9939');rect(a-5,314,10,15,wood,2);
    rect(a-3,316,6,10,'#ffffbb',1);tri(wood,a-7,315,a,310,a+7,315)
   }
  }finally{ctx=base}
  chalet.art=c;chalet.lights=lights
 }
 for(let i=0;i<10;i++){
  const u=(clock*.34+i*.1)%1;
  dot(35+19*u*u+4*sin(4*u+clock),192-41*u,3+11*u,'rgba(255,247,238,'+(.29*(1-u))+')')
 }
 ctx.drawImage(chalet.art,-42,147,320,286);
 const u=cl(open);
 if(u>0){
  ctx.save();ctx.globalAlpha*=u;
  tri(grad(394,55,'#ffe989dc','#ffe7a070','#ffdbac00'),81,394,126,394,167,450,41,450);
  cityGlow(ctx,104,368,68,'#ffd25b');ctx.restore()
 }
 // The door swings inward about its left hinge, revealing the lit hall.
 ctx.save();ctx.translate(80,313);ctx.scale(cos(u*1.51),1);
 ctx.transform(1,.13*u,0,1-.08*u,0,0);
 door(0,0,48,82);
 for(let i=0;i<22;i++){
  const a=i*Math.PI/11,x=24+12*cos(a),y=24+12*sin(a);
  dot(x,y,4,i%2?'#095043':'#087057');
  if(i%3===0)dot(x,y,1.6,i%2?red:gold)
 }
 tri(red,24,35,15,31,15,40,24,37,33,41,33,31);dot(24,36,3,gold);
 ctx.restore();
 for(const [x,y,p] of chalet.lights){
  const a=.5+.5*sin(clock*2.57+p);
  dot(x,y,2.3+a*.4,[gold,'#fd6276','#63eee8'][Math.floor(p*11)%3]);dot(x-.3,y-.6,1+a*.8,light)
 }
 for(const x of [67,137])cityGlow(ctx,x,321,12+sin(clock*6+x)*1.6,'#ffca49');
 spruce(298,433,.99)
}

function spruce243(x,y,z,s){
 if(!spruce243.art){
  const old=ctx,art=document.createElement('canvas'),lights=[];
  art.width=420;art.height=918;
  try{
   ctx=art.getContext('2d');ctx.scale(3,3);ctx.translate(70,300);ctx.lineCap='round';
   let seed=243;
   const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
   const stroke=(c,w,x,y,u,v)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.stroke()};
   ctx.save();ctx.scale(1,.14);dot(0,-31,67,'#40162f88');ctx.restore();
   rect(-6,-264,12,250,'#6c3621');
   tri('#07362d',0,-270,-58,-45,-44,-28,5,-19,56,-38);
   // Each bough consists of overlapping, slightly drooping sprays of needles.
   for(let j=10;j>=0;j--){
    const Y=-248+j*21.5,W=9+j*5.25,count=3+Math.ceil(j*.45);
    for(let b=count;b>=0;b--)for(const side of b?[1,-1]:[1]){
     const u=b/count,dx=side*W*u,dy=Y-u*u*12+rnd()*6;
     const reach=24+13*(1-u)+rnd()*6;
     const X=dx*.34,Y0=dy-reach;
     const tx=a=>X+(dx-X)*a,ty=a=>Y0+reach*a+(u*8)*sin(a*Math.PI);
     const angle=Math.atan2(reach,dx-X);
     const green=['#10644a','#0e583c','#187448','#15634a'][Math.floor(rnd()*4)];
     tri('#052f29',X-3,Y0,dx-7,dy-5,dx,dy+5,dx+8,dy-7,X+3,Y0);
     for(let k=16;k>=0;k--){
      const a=k/17,px=tx(a),py=ty(a);
      for(const sign of [-1,1]){
       const t=angle+sign*(.37+rnd()*.68)-side*.28*u;
       const len=(8+rnd()*5)*(1-a*.44)*(j?.98:.71);
       const nx=px+cos(t)*len,ny=py+sin(t)*len;
       stroke('#063c30',3.7,px,py,nx,ny);
       stroke(green,2.2,px,py-1,nx,ny-1);
       stroke(sign===-1&&rnd()<.35?'#86b95d':'#34a166',.78,px*.4+nx*.6,py*.4+ny*.6-1.3,nx+cos(t),ny+sin(t)-1)
      }
     }
    }
   }
   // Thin gold cable through the branches. Lights are animated separately.
   for(let k=0;k<6;k++){
    const w=14+k*8.8,n=4+k*2;
    const h=a=>-241+k*36+(1-a*a)*(8+k*1.4)+a*(k%2?6:-6);
    for(let i=0;i<=n;i++){
     const u=2*i/n-1,v=u-2/n;
     if(i)stroke('#d59b47',1,w*v,h(v),w*u,h(u));
     lights.push([w*u,h(u)+1,rnd()*6]);
     cityGlow(ctx,w*u,h(u),8,'#ffad3c')
    }
   }
   const palettes=[['#ffac8e','#ed2639','#870b2a'],['#fffda2','#ffb31e','#9f4116'],['#c1fffc','#21bdd8','#1f4c9a']];
   for(const [bx,by,size,n] of [[-6,-218,6,0],[12,-206,5,1],[-13,-182,6,2],[9,-165,7,0],[-24,-150,6,1],[27,-139,6,2],[-5,-137,5,1],[-35,-117,7,0],[8,-99,8,2],[32,-109,8,1],[-14,-97,6,0],[-44,-77,6,2],[39,-74,8,0],[-20,-62,8,1],[13,-65,7,0],[49,-50,7,1],[1,-40,6,2],[-52,-43,6,0]]){
    at(bx,by,size,()=>{
     if(n===2)ctx.scale(.81,1.18);
     stroke('#f9d179',.12,0,-1.95,0,-1.1);rect(-.29,-1.18,.58,.37,gold,.09);
     dot(.1,.2,1.05,'#031c2877');
     const g=ctx.createRadialGradient(-.35,-.46,.01,-.18,-.24,1.29);
     palettes[n].forEach((c,i)=>g.addColorStop(i*.5,c));dot(0,0,1,g);
     dot(-.36,-.51,.21,'#fffef7');dot(.42,.55,.095,'#ffffffaf');
     if(n===2)star(.04,.06,.56,white);
     if(n===1)for(let i=-3;i<4;i++)dot(i*.25,.17-.015*i*i,.079,'#fffde8')
    })
   }
   cityGlow(ctx,0,-277,26,'#ffbf38');star(0,-277,19,'#de6e17');star(0,-277,17.5,'#ffe371');
   for(let j=0;j<5;j++)at(0,-277,1,()=>{ctx.rotate(j*Math.PI*.4);tri('#fffbc4',0,0,0,-17,-4.5,-6);tri('#f5ad24',0,0,0,-17,4.5,-6)});
   for(const [x,y,z,c] of [[34,-4,1.09,'#ab2a54'],[-42,-2,.95,'#23999c'],[-6,2,1.2,'#e83137'],[48,4,.72,'#365cbe'],[-25,5,.64,'#8a54ae']]){
    parcel(x,y,z,c);
    at(x,y,z,()=>{
     rect(-16,-20,32,4,'#490c363d');rect(-3,-29,2,28,'#fff7ae');
     ribbon('#ffd064',2,-11,-22,-3,-31,2,-31,10,-22);
     for(let j=-2;j<3;j++)if(j)star(j*6,-8,1.6,'#fff4be')
    })
   }
  }finally{ctx=old}
  spruce243.art=art;spruce243.lights=lights
 }
 at(x,y,z,()=>{
  ctx.drawImage(spruce243.art,-70,-300,140,306);
  for(const [x,y,p] of spruce243.lights){
   const a=.5+.5*sin(s*3.2+p);
   dot(x,y,1.6+a*.84,'#ffba36');dot(x,y,1+a*.7,'#ffffd5');
   if(a>.83)star(x,y,(a-.83)*28,white)
  }
  star(0,-277,4.7+sin(s*3)*1.9,white)
 })
}

function coat243(x,y,big,t=0,lift=0){at(x,y,1,()=>{
 const {path,box,line,disk}=trafficPen(ctx),edge='#351934',berry='#c51b3d',sun='#ffcd50',cream='#fff8da';
 const dark=big?'#740e30':'#003f42',mid=big?'#d51736':'#03795b',light=big?'#ff5942':'#30cd83';
 const silk=grad(6,72,light,mid,dark),metal=grad(40,13,'#fff49d','#ffbb2b','#a44b13');
 ctx.lineJoin=ctx.lineCap='round';
 // Stroke overlapping tufts in three passes to keep a continuous silhouette.
 function fur(pts,r){
  for(let i=0;i<4;i++)pts.forEach(([a,b],j)=>{
   const z=r*(1+.085*sin(j*7.7));
   if(i===0)disk(a,b,z+.94,edge);
   if(i===1)disk(a,b,z,'#c9a995');
   if(i===2)disk(a-.15,b-.62,z*.92,'#fff1d0');
   if(i===3)disk(a-.52,b-z*.46,z*.56,'#fffdf1')
  })
 }
 function mirrored(fn){for(let s of [-1,1]){ctx.save();ctx.scale(s,1);fn(s);ctx.restore()}}
 function snow(x,y,z){at(x,y,z,()=>{
  for(let j=0;j<6;j++){ctx.rotate(Math.PI/3);line(0,0,0,5.5,cream,1.3);ribbon(cream,.98,-1.6,4.5,0,2.9,1.6,4.5)}
 })}
 function bell(a,b,r){
  disk(a,b,r+.7,'#6c321b');disk(a,b,r,'#d67913');disk(a-.17,b-.45,r*.81,sun);disk(a-.5,b-.94,r*.33,'#fffdd7')
 }
 mirrored(s=>{
  ctx.translate(14.35,10);ctx.rotate(-(.012+.017*sin(3*t+s)+lift*(.15+.07*sin(t*7+s))));
  path([[-3,-3],[7,-4,11,6],[16,15,19,31],[21,34,19,37],[9,41,7,38],[4,28,1,24],[-5,10,-3,-3]],silk,edge,1.75);
  path([[7,1],[13,9,17,28],[13,20,10,13],[8,10,7,1]],'#ffffff47');
  path([[2,13],[9,27,15,28],[8,27,12,35],[4,28,2,13]],dark);
  path([[8,24],[11,23,14,23]],null,light,1.1);
  ribbon(sun,1.45,8,34,13,32,18,31);
  for(let j=0;j<4;j++)disk(9+2.6*j,31-j*.65,.65,cream);
  fur([[9,39],[11.6,38],[14.5,37.2],[17.5,36],[19,35.6]],3.1)
 });
 const hem=big?25:23;
 path([[-9,5],[-19,5,-21,12],[-23,21,-19,40],[-19,50,-hem,72],[-14,80,0,77],[13,80,hem,72],[19,49,19,40],[23,19,21,12],[18,5,10,5]],silk,edge,2);
 const cloth=ctx.createLinearGradient(-24,0,24,0);
 for(const [p,c] of [[0,dark],[.18,mid],[.34,light],[.49,mid],[.54,dark],[.65,mid],[.75,light],[1,dark]])cloth.addColorStop(p,c);
 path([[-16,10],[-20,18,-18,36],[-16,46,-23,72],[0,79,23,72],[16,45,18,36],[20,18,16,10]],cloth);
 mirrored(()=>{
  path([[16,14],[12,23,16,33],[21,39,18,41],[14,47,20,71]],null,dark,1.1);
  for(let j=0;j<7;j++)line(16-j*.24,18+j*3,15.8-j*.24,19+j*3,'#ffedbaad',.65);
  path([[18,32],[16,38,8,39],[15,39,17,37]],dark);
  line(6,17,6,69,'#ffb541',.95);
  snow(10.8,27,big?.72:.83);star(10,35,1.9,cream);
  ribbon(sun,1,4,72,9,68,13,71,17,67,21,69);
  for(let j=0;j<4;j++)disk(6+j*4,73-.41*j,.72,sun)
 });
 if(big)fur(Array.from({length:19},(_,i)=>[.28*sin(i),16+i*3.25]),3.15);
 else{
  box(-3.4,11,6.8,65,2,'#971b31',edge,1.1);
  for(let j=0;j<2;j++)line(-2+j*4,18,-2+j*4,75,sun,.85)
 }
 for(let y of [23,31,39,56,64])bell(0,y,2.15);
 // Striped candy cane and a tiny plush bear in lined pockets.
 ribbon(edge,4,-10,61,-14,50,-17,49,-18,52);
 ribbon(cream,2.9,-10,61,-14,50,-17,49,-18,52);
 for(let i=0;i<3;i++)line(-14.3+i,52+i*2.9,-12.4+i,51.2+i*2.9,berry,1.47);
 for(let a of [9,16]){disk(a,51,2.5,edge);disk(a,51,1.8,'#e29147')}
 disk(12.5,54,5.25,edge);disk(12.5,54,4.45,'#d28643');disk(12.5,55.4,2.2,'#ffdda3');
 for(let a of [10.5,14.5])disk(a,53,.7,edge);
 disk(12.5,54.7,.85,edge);
 mirrored(()=>{
  path([[7,58],[18,56],[19,63],[14,67],[8,65]],mid,edge,1.05);
  ribbon(sun,.92,9,64,14,65,18,62);line(7,58,18,56,edge,3.5);line(7,58,18,56,cream,2.1);star(13,61.5,2.45,sun)
 });
 const band=big?'#382235':'#623329';
 path([[-19.8,39],[0,43,19.8,39],[20.5,48],[0,52,-20.5,48]],band,edge,1.3);
 for(let j=-5;j<=5;j++){let a=j*3.28,b=44.7-j*j*.056;disk(a,b,.87,'#d69c58');line(a-1,b-2.5,a+.65,b-2.5,'#e5a567',.62)}
 box(-7,39,14,12,2,metal,edge,1.35);box(-4.3,41.6,8.6,6.9,1,band,'#a14914',.75);line(-5,45,1,45,sun,1.65);line(-5,40,4,40,cream,1.15);
 const sparkle=Math.max(0,sin(t*4))**5;
 if(sparkle>.1)star(5,40,3.7*sparkle,white);
 fur(Array.from({length:15},(_,i)=>[(i-7)*hem/7,78-(i-7)**2*.079]),3.8);
 path([[-14,5],[0,-1,14,5],[9,17,0,18],[-8,15,-14,5]],dark,edge,1.4);
 mirrored(()=>{
  fur([[9,4.8],[13,5.4],[16,7.6],[15,10.5],[12,12.2],[9,14.2],[6,15.4],[3,16.4]],3.6)
 });
 if(!big)for(let s of [-1,1]){tri(berry,0,16,7*s,13,8*s,20);star(6*s,16,1.5,sun)}
 bell(0,16.2,3.25);
})}

function wardrobe243(s,f,clothes){
 const {path,box,line}=trafficPen(ctx);
 const ink='#3b1728',oak='#83352a',brass='#ffcc63',rim='#ec9450',cut='#562136',glint='#fff2a6';
 ctx.save();ctx.lineJoin=ctx.lineCap='round';
 const rod=grad(246,7,'#a85124',glint,'#9a4b22');
 const rail=grad(183,15,'#ffbe6b','#b44f2d','#62202a');
 const wood=grad(194,253,'#bb5534','#dd7d38','#ac4c26','#622029');
 // Feet and the shadow fall on the floor behind the actors.
 at(282,459,1,()=>{ctx.scale(1,.105);dot(0,0,104,'#33122b94')});
 for(const x of [206,358]){
  box(x-9,434,18,25,4,oak,ink,2);box(x-11,452,22,6,2,rim,ink,1.5)
 }
 box(188,184,189,263,8,wood,ink,4);
 box(199,196,166,237,3,grad(196,240,'#4e1b32','#9a402d','#6c2331','#361829'),ink,2);
 for(let i=0;i<11;i++){
  let x=201+i*15;
  line(x,198,x,429,'#340e2744',1.6);line(x+1,199,x+1,431,'#ffb46830',.9);
  path([[x+6,198],[x+2,230,x+12,275,x+5,350],[x+3,360,x+8,406,x+4,427]],null,'#ffdb9c1c',1.5)
 }
 for(const x of [194,370]){
  box(x-5,191,10,247,3,wood,ink,1.7);line(x-2,198,x-2,435,rim,1.4);
  for(let y of [202,423])box(x-6,y,12,5,1.8,brass,cut,1.3)
 }
 for(let y of [240,360]){
  box(198,y,168,7,2,grad(y,7,'#ffe490','#bd5e30','#76232c'),ink,1.6);
  rect(199,y+7,166,5,'#330f2340',1)
 }
 for(let x of [241,325]){cityGlow(ctx,x,253,54,'#ffb93c');cityGlow(ctx,x,315,57,'#ffad28')}
 box(201,248,162,4,2,rod,ink,1);
 for(const x of [241,325]){
  at(x,251,1,()=>{
   path([[-4,0],[-4,-6,4,-6,4,-1],[4,3,0,3],[0,10]],null,brass,2);
   path([[-26,22],[0,9],[26,22],[0,26],[-26,22]],'#9e472d',ink,3);
   ribbon(brass,2,-26,22,0,9,26,22)
  })
 }
 for(let j=0;j<3;j++)parcel(226+55*j,423,[1.05,1.28,.98][j],['#1c9480','#cf3540','#824b9a'][j]);
 clothes(false);clothes(true);
 // The door plane turns around the brass hinge. Leave the cupboard visible edge-on.
 const angle=f*1.756+.035*sin(cl((s-4.24)/.47)*Math.PI),a=cos(angle),b=sin(angle);
 for(const side of [-1,1])at(282.5+side*92.5,194,1,()=>{
  if(side>0)ctx.scale(-1,1);
  box(-2,-1,5,244,2,oak,ink,1.5);
  if(Math.abs(a)>.008)at(0,0,1,()=>{
   ctx.transform(a,-.115*b,0,1,0,0);
   box(0,0,92.5,243,4,grad(0,243,'#b8542d','#df833d','#913827'),ink,2.3);
   box(4,6,84,231,3,null,rim,1.65);
   for(let [y,h] of [[13,145],[167,62]]){
    box(10,y,72,h,7,cut,ink,1.5);
    box(12,y+2,68,h-4,6,'#ffc060',oak,1.4);
    box(14,y+3,64,h-7,5,grad(y,h,'#75312a','#ba5228','#a3432b'),oak,1.3);
    for(let j=0;j<8;j++) {
     const x=20+7.4*j;
     path([[x,y+6],[x+sin(j*4)*7,y+h*.33,x-3,y+h*.62,x,y+h-9]],null,j%2?'#5d162636':'#ffbe6138',1.1)
    }
    for(const x of [18,74])for(const v of [y+8,y+h-9])dot(x,v,1.5,brass)
   }
   at(46,81,1,()=>{
    path([[0,-45],[25,0],[0,45],[-25,0],[0,-45]],'#8d352a',rim,1.5);
    for(let i=0;i<6;i++){
     ctx.rotate(Math.PI/3);
     ribbon(brass,2,0,0,0,21);ribbon(brass,1.7,-5,12,0,17,5,12);dot(0,22,1.8,glint)
    }
    dot(0,0,5,brass);dot(-1,-1,2,white)
   });
   for(let j=-1;j<=1;j++)star(46+j*16,198,10-5*Math.abs(j),brass);
   box(76,114,11,33,5,cut,ink,1.4);
   for(let y of [119,141]){dot(81.5,y,4.1,brass);dot(80.5,y-1,1.5,glint)}
   box(79,119,5,22,2,brass,ink,1);line(80.5,121,80.5,138,glint,1.3)
  });
  for(let y of [21,198]){box(-4,y,8,23,3,grad(y,23,brass,oak,brass),ink,1.4);rect(-2.3,y+1,1.2,20,glint)}
 });
 box(184,435,197,12,4,grad(435,12,'#f1a451','#823128'),ink,2);
 box(183,183,199,13,4,rail,ink,2.4);line(189,186,375,186,brass,2);
 path([[188,184],[212,167,241,184,264,170],[275,160,291,160,302,170],[325,184,354,167,377,184]],'#963e29',ink,2.6);
 path([[202,181],[232,173,239,189,269,171],[280,164,286,164,297,171],[326,189,337,173,365,181]],null,brass,1.7);
 for(let side of [-1,1])for(let i=0;i<5;i++){
  let x=282+side*(12+i*7);tri(i%2?'#207051':'#164c43',x,182,x+side*9,173+i%2*2,x+side*8,181,x+side*15,186);
  if(i%2===0)dot(x,182,2.3,'#ff484d')
 }
 dot(282,177,12,ink);dot(282,177,10,brass);dot(282,177,8,'#a12b2c');star(282,177,7,glint);
 if(f>.18)for(let i=0;i<15;i++){
  let y=356-((s*29+i*47)%147),r=(1.75+sin(s*6+i))*f;
  star(208+i*43%151,y,r,i%2?glint:white)
 }
 ctx.restore()
}

function medals240(){
 const log=save.log240,items=Object.keys(tiers);
 const rows=[
 ['Первый снег','Поймай снежинку на трассе',log.flakes,1],
 ['Метель','Поймай 25 снежинок',log.flakes,25],
 ['Снова в строю','Встань после падения',log.rises,1],
 ['Мастерская','Улучши любой предмет',items.filter(i=>rank(i)>0).length,1],
 ['На максимуме','Улучши три предмета до уровня 4',items.filter(i=>rank(i)===3).length,3],
 ['Коллекционер','Собери все предметы с прокачкой',items.filter(i=>save.own.includes(+i)).length,items.length],
 ['Под ёлкой','Купи любой зимний пак',log.packs+Number(save.pack),1],
 ...Array.from({length:11},(_,j)=>[j===10?'Секрет гор':'Вершина №'+(j+1),j===10?'Победи секретного босса':'Победи новогоднюю Крокозябру №'+(j+1),Number(log.wins.includes(j+1)),1])
 ]
 return save.winterGift49?rows.map(([name,desc,v,t])=>[name,desc,Math.max(v||0,t),t]):rows
}
function roofBadge246({wins,metal,edge,ribbon}){
 return `<svg viewBox="0 0 64 68" class="medal246" aria-hidden="true">
 <g stroke="#0c193b" stroke-width="2.5" stroke-linejoin="round">
 <path fill="${ribbon}" d="M21 35 8 64l13-5 5 7 6-19 7 19 5-7 13 5-14-29Z"/>
 <path stroke="#fff" opacity=".55" d="m17 57 6-14m24 14-6-14"/>
 <circle cx="32" cy="29" r="26" fill="${edge}"/>
 <circle cx="32" cy="26" r="24" fill="${metal}" stroke="#fff6d5" stroke-width="2"/>
 <circle cx="32" cy="26" r="18.6" fill="#142f53" stroke="${edge}"/>
 <path d="M13 17Q20 4 34 5" stroke-linecap="round" fill="none" stroke="#fffce5"/>
 <path fill="#fff8cd" stroke="none" d="m50 4 2.5 7 6.5 2-6.5 2-2.5 7-2.5-7-6.5-2 6.5-2Z"/>
 </g><text x="32" y="35" text-anchor="middle" style="font:900 26px system-ui;fill:${metal}">${wins}</text></svg>`
}
function roofAwards246(){
 const n=save.winterGift49?Math.max(5,save.roofWins246):save.roofWins246;
 return '<section class="roster246" aria-labelledby="title246">'+
  '<div class="sky246"><h3 id="title246">Прятки на крыше</h3><b>Побед в забеге · '+num(n)+'</b>'+
  '<svg viewBox="0 0 130 64" aria-hidden="true"><circle cx="91" cy="25" r="21" fill="#fff1ae"/>'+
  '<path d="M0 64 35 34l22 19 38-27 35 26v12Z" fill="#163355"/><path d="M70 41V16h13v18" fill="#bd5755" stroke="#542e49" stroke-width="2"/>'+
  '<path d="M66 16q0-6 6-5 9-4 14 1l1 5-21 2M1 63l34-33 21 17 38-26 36 23v9L94 31 57 57 34 40 7 64Z" fill="#dff7ff"/>'+
  '<path fill="#ffd26b" d="M88 43h6v7h-6zm8 0h6v7h-6zm-8 9h6v7h-6zm8 0h6v7h-6zM32 49h7v8h-7z"/>'+
  '<path d="m28 3 2 7 7 2-7 2-2 7-2-7-7-2 7-2zm23 16 1 4 4 1-4 1-1 4-1-4-4-1 4-1z" fill="#fff8ae"/></svg></div>'+
  '<ol>'+roofMedals246.map(m=>{
   const earned=!!save.paid242[m.id];
   const label=m.wins===1?'1 победа':m.wins===3?'3 победы':'5 побед';
   return '<li class="'+(earned?'earned246':'')+'">'+roofBadge246(m)+
    '<div><b>'+m.name+'</b><small>'+label+' · '+(earned?'✓ Получено':'Бонус')+' +'+num(m.reward)+' ❄</small></div>'+
    '<strong>'+Math.min(n,m.wins)+' / '+m.wins+'</strong></li>'
  }).join('')+'</ol><p>Бонус за медаль выдаётся один раз. Тренировки не в счёт.</p></section>'
}
function roofWin246(m){
 const next=roofMedals246.find(a=>a.wins>save.roofWins246);
 const medal=m.medal246;
 return '<b class="prize245">+'+num(roofPrize246)+' ❄</b>'+
  (medal?'<div class="won246" role="status">'+roofBadge246(medal)+'<div><small>Новое достижение</small><b>'+medal.name+'</b><strong>+'+num(medal.reward)+' ❄ за медаль</strong></div></div>':'')+
  (next?'<p class="nextMedal246">Медаль «'+next.name+'» · '+save.roofWins246+' / '+next.wins+'</p>':'<p>Все три медали за прятки у тебя!</p>')
}
function awards240(){
 const a=medals240(),got=a.filter(([, ,n,t])=>n>=t).length;
 const season=season247();
 ui('store','<header class="panel-top">'+button('‹ Назад','home','panel-back')+'<h2>Достижения · '+season.got+' / '+season.total+'</h2></header>'+
  awardPanel247(season)+roofAwards246()+
  '<div class="allWinter242"><b>Основные достижения · '+got+' / '+a.length+'</b><strong>+'+num(collectionPrize242)+' ❄</strong><small>'+(save.complete242?'Все 18 собраны! Приз получен.':'Собери все 18 основных достижений. Остальные медали считаются отдельно.')+'</small><progress aria-label="Основные достижения" max="'+a.length+'" value="'+got+'"></progress></div>'+
  '<div class="list213">'+a.map(([name,note,v,target],i)=>'<div class="row213"><b>'+(v>=target?'🏅':'❄')+'</b><div><span>'+name+'<strong>'+Math.min(v,target)+' / '+target+'</strong></span><small>'+note+'</small><small class="award242">'+(v>=target?'✓ Получено ':'Награда ')+'+'+num(rewards242[i])+' ❄</small></div></div>').join('')+'</div>')
}
const bundles240=[
 ['Снежный старт',4500,[5,2,0]],
 ['Штурм вершины',99000,[10,10,2]],
 ['Полярный экспресс',450000,[30,30,10]],
 ['Новогодний пак',1000000,null]
];
function contents240(j){
 const counts=bundles240[j][2];
 const rows=counts?treats.map(([name,,note],k)=>[name,'×'+counts[k],note]).filter((_,k)=>counts[k]):[['Велос и Педя','2 костюма','Праздничные шапки и наряды в обычной игре'],['Скины','Все','Зимнее оформление всех карточек обычного магазина']];
 return '<div class="list213">'+rows.map(([title,count,note])=>'<div class="row213"><div><span>'+title+'<strong>'+count+'</strong></span><small>'+note+'</small></div></div>').join('')+'</div>'
}
function pack240(j){
 const [name,cost,counts]=bundles240[j],owned=j===3&&save.pack;
 return '<article class="pack213 tier'+(j%3)+'"><header><div><img width="115" src="pack'+(j%3+1)+'.svg" alt=""></div><div><h3>'+name+'</h3><b>'+(counts?(log247.packs[j]?'✓ Уже в коллекции · запас: '+counts.map((n,k)=>n?treats[k][0]+' ×'+num(Number(save.stock[k])||0):'').filter(Boolean).join(' · '):'В запас · за забег по 1 каждого вида'):'Образы навсегда')+'</b></div></header>'+contents240(j)+'<footer><strong>'+(owned?'Куплено':num(cost)+' ❄')+'</strong><button data-id="'+(owned?'9':'pack'+j)+'" '+(!owned&&save.cash<cost?'disabled':'')+'>'+(owned?save.wear?'Снять':'Надеть':'Купить')+'</button></footer></article>'
}
function offerPack240(j){
 const [name,cost]=bundles240[j];
 if(cost>save.cash||j===3&&save.pack)return;
 offer240={pack:j,y:U.scrollTop};
 ui('store','<div class="deal240" role="dialog" aria-modal="true"><article><h2>'+name+'</h2>'+contents240(j)+'<strong class="cost240">'+num(cost)+' ❄</strong><p>Останется '+num(save.cash-cost)+' ❄</p><footer>'+button('Отмена','cancel240','cancel240')+button('Купить','ok240','confirm240')+'</footer></article></div>')
}
function takePack240(j){
 const [name,cost,counts]=bundles240[j];
 if(cost>save.cash||j===3&&save.pack){shop();return}
 if(j===3){buy(9);return}
 const previous={cash:save.cash,stock:{...save.stock},purchases:save.log240.packs,packs:log247.packs.slice(),treats:log247.treats.slice()};
 save.cash-=cost;save.log240.packs++;log247.packs[j]=true;counts.forEach((n,k)=>{if(n)log247.treats[k]=true});
 counts.forEach((n,k)=>save.stock[k]=(Number(save.stock[k])||0)+n);
 try{localStorage.setItem(K,JSON.stringify(save))}catch{save.cash=previous.cash;save.stock=previous.stock;save.log240.packs=previous.purchases;log247.packs=previous.packs;log247.treats=previous.treats;shop('Покупка не сохранена. Снежинки не списаны.');return}
 persist();tab='treats';detail242=null;
 shop('✓ '+name+' куплен! Получено: '+counts.map((n,k)=>n?treats[k][0]+' ×'+n:'').filter(Boolean).join(' · ')+'. Ниже — весь запас.');U.scrollTop=0
}
function mountainRail240(d,y){
 const shift=d*.24%62;
 for(let i=0;i<8;i++){
  const x=i*62-shift;
  rect(x,y,8,40,'#56547c');rect(x,y,62,6,'#56547c');
  ctx.beginPath();ctx.arc(x+35,y+34,29,Math.PI,2*Math.PI);ctx.strokeStyle='#56547c';ctx.lineWidth=5;ctx.stroke()
 }
 rect(0,y-4,390,6,'#343555');rect(0,y-5,390,2,white);
 let x=(clock*41+d*.19+290)%810-100;
 for(let i=0;i<4;i++)at(x-i*70,y-8,1,()=>{
  for(let j of [-19,18])dot(j,1,4,navy);
  rect(-34,-23,68,23,'#89213b',5);rect(-34,-22,68,18,'#ef4352',5);
  rect(-34,-24,67,4,white,2);rect(-34,-7,68,2,gold);
  for(let j=-3;j<=2;j++)rect(j*10+1,-18,8,9,j===2&&!i?navy:'#ffe6a0',1);
  if(i===0){dot(31,-6,3,white);tri('#fff7ae70',33,-6,76,-14,76,-1)}
 })
}
function globe240(t){
 const a=smooth(t/1.35);
 rect(0,0,390,680,grad(0,680,'#0d1038','#51315c','#c47150'));
 for(let i=0;i<35;i++)dot(i*161%390,(i*57+t*35)%680,4+i%7,'#ffe79835');
 at(195,326,1+3*a,()=>{
  rect(-118,101,236,42,'#772530',13);rect(-124,132,248,14,gold,6);
  dot(0,0,144,'#fff9d9');dot(0,0,141,'#78d8ff');
  ctx.save();ctx.beginPath();ctx.arc(0,0,138,0,7);ctx.clip();
  at(-195,-346,1,()=>{skiWorld(0,true);chalet()});
  for(let j=0;j<70;j++)dot(124*sin(j+t*.9),((j*47+t*105)%280)-140,1+j%3,'#efffffda');
  ctx.restore();ctx.beginPath();ctx.arc(0,0,128,3.55,4.47);ctx.lineWidth=9;ctx.strokeStyle='#ffffffaa';ctx.stroke();
  star(-100,-96,12+4*sin(t*6),white);star(98,71,8,gold)
 });
 ctx.globalAlpha=1-a;txt('Снежный экспресс',195,558,28,white);ctx.globalAlpha=1
}
function polarSky(y){
 rect(0,0,390,420,grad(y-110,230,'#2e2164','#ae548e','#ff9670','#ffd591','#fff5de'));
 for(let i=0;i<56;i++)dot(i*149%390,y-109+i*71%152,1+.7*sin(clock*2+i),'#fffdedcc');
 for(let j=0;j<2;j++){
  const c=j?'#66ffd5':'#ce93ff',g=grad(y-85,146,c+'00',c+'60',c+'00');
  ctx.beginPath();
  for(let i=0;i<=40;i++)ctx.lineTo(i*10,y-72+24*sin(i*.18+clock*.35+j*2));
  for(let i=40;i>=0;i--)ctx.lineTo(i*10,y+19+28*sin(i*.18+clock*.35+j*2)+5*sin(i*.9));
  ctx.closePath();ctx.fillStyle=g;ctx.fill()
 }
 cityGlow(ctx,302,y+11,75,'#ffe4a8');dot(302,y+11,28,'#fff9d8');
 for(let i=0;i<3;i++){const t=(clock*.24+i*.34)%1;if(t>.32)continue;
  const x=356-t*400-i*68,h=y-65+180*t;
  ribbon('#fffbc278',1,x,h,x+48,h-22);star(x,h,4,white)}
}
function village(d,y){
 for(let i=0;i<9;i++){
  let x=457-(i*61+d*.25)%549;
  at(x,y+sin(i*3.7)*7,.78+(i%3)*.09,()=>{
   rect(-26,-35,52,36,'#45294d');rect(-24,-33,48,31,i%2?'#995356':'#544774');
   rect(10,-59,7,20,'#482a46');rect(9,-61,9,4,white,1);
   tri('#30294b',-34,-30,0,-59,34,-30);
   ribbon('#beddf9',8,-33,-30,0,-59,33,-30);ribbon(white,4,-33,-32,0,-61,33,-32);
   dot(0,-41,5,gold);
   for(let w of [-16,0,16]){
    rect(w-5,-23,10,16,'#35213c',2);rect(w-4,-22,8,13,grad(-22,13,'#fffbc7','#ff9837'),1);
    rect(w-1,-22,1,13,'#81464e');rect(w-4,-16,8,1,'#81464e');rect(w-6,-9,12,3,white,1)
   }
   for(let j=0;j<7;j++)dot(j*8-24,-28,1.4,[mint,gold,red][j%3]);
   rect(-30,-3,60,6,'#def2ff',3)
  })
 }
}
function foyer(){
 polarSky(166);
 rect(0,0,390,223,grad(0,223,'#060e31','#182456bf','#56267442','#ffa56000'));
 for(let i=0;i<47;i++){
  const x=i*241%390,y=9+i*73%169,z=.72+.61*sin(clock*2+i);
  if(i%7===0)star(x,y,1.2+2*z,'#ffffce');else dot(x,y,z,'#fff5dcdb')
 }
 for(let i=0;i<5;i++){let x=i*115-10,y=210+(i%3)*34;tri('#36588c',x-134,376,x,y,x+129,376);tri('#bddcff',x-52,y+64,x,y,x+56,y+73,x+10,y+45,x-15,y+58,x-24,y+41)}
 for(let i=0;i<9;i++)tree(i*56,395,.45+i%4*.12);
 summit(209,201,.88);mountainRail240(0,325);village(0,363);lifts(247,0);
 rect(0,387,390,293,grad(387,293,'#92afdb','#ecffff','#9ec9f1','#19457a','#081735'));
 chalet();
 for(let i=0;i<48;i++)dot((i*89+24*sin(clock+i)+390)%390,140+(i*113+clock*(18+i%27))%318,i%3+.6,'#ffffffc9');
 at(76,38,.81,()=>pair());
 rect(0,452,390,228,grad(452,205,'#11427700','#1a498278','#0e2859','#081a3e'));
 ctx.save();ctx.textAlign='center';ctx.lineJoin='round';ctx.font='900 42px system-ui,sans-serif';
 const title='Зимняя площадь';
 for(const [tone,width,y] of [['#0b1544',10,126],['#5484bd',6,123],['#122252',5,121]]){
  ctx.strokeStyle=tone;ctx.lineWidth=width;ctx.strokeText(title,195,y,342)
 }
 ctx.fillStyle=grad(91,34,'#fffef2','#ffffff','#a6e8ff');ctx.fillText(title,195,121,342);
 for(let j of [-1,1]){
  ribbon('#ffd780',1.5,195+j*94,70,195+j*122,70);star(195+j*132,70,5+sin(clock*2),gold)
 }
 txt('В Е Л О С   И   П Е Д Я',195,76,15,'#ffe598');
 for(let [x,y] of [[35,103],[342,91],[245,129]])star(x,y,3+sin(clock*3+x)*2,white);
 ctx.restore()
}

function flight238(t){
 const u=cl(t/5.8),x=-110+285*smooth(u*3)+360*smooth((u-.68)/.32),y=412-99*sin(u*3.14)+18*sin(t*2.65)-137*smooth((u-.72)/.28);
 for(let j=0;j<42;j++){
  let k=(t*1.34+j/42)%1;
  star(x-64-k*232,y+28+sin(k*8-t*4)*k*26+k*38,5*(1-k),[gold,mint,white][j%3])
 }
 at(x,y,.65+.44*sin(u*3.14),()=>{
 ctx.rotate(-.09+.13*cos(t*2.65)-.21*smooth((u-.72)/.28));
 ribbon('#512044',10,-96,45,80,45,105,39,115,24);
 ribbon(gold,6,-96,44,80,44,105,38,115,23);
 ribbon(gold,6,-54,40,-54,16);ribbon(gold,6,54,40,54,16);
 parcel(-86,0,1.3,'#39c69c');parcel(-71,-36,.78,red);
 actor(true,-28,23,135);actor(false,42,20-6*sin(t*4),112,false,true,0);
 for(let [c,k] of [['#501635',1.05],[gold,1.02],['#bc1e43',1]])at(0,0,k,()=>{
 ctx.beginPath();ctx.moveTo(-105,-37);ctx.bezierCurveTo(-58,-32,56,19,98,-39);ctx.bezierCurveTo(95,25,76,30,47,30);ctx.lineTo(-57,30);ctx.quadraticCurveTo(-89,28,-105,-37);ctx.fillStyle=c;ctx.fill()
 });
 ribbon(gold,4,-98,-34,-59,-23,-12,-11,27,-8,63,-13,97,-36);
 dot(98,-37,8,gold);dot(96,-39,3,white);
 for(let i=-2;i<=2;i++)star(32*i,10-Math.abs(i)*3,i?6:12,i?gold:white)
 });
 for(let j=0;j<25;j++)dot(430-(j*97+t*166)%480,290+(j*53+t*36)%390,j%3+1,'#ffffffaf');
 if(t>1&&t<5){
 ctx.save();ctx.globalAlpha=smooth(t-1)*smooth(5-t);
 rect(43,514,304,64,'#091a41de',20);txt('Велос и Педя',195,538,15,gold);txt('С Новым годом!',195,565,24);ctx.restore()
 }
}
function wreath238(x){
 at(x,246,1,()=>{
 for(let j=0;j<32;j++){
  let a=j*Math.PI/16;
  dot(53*cos(a),53*sin(a),15,j%2?'#0a5147':'#087667');
  if(j%2===0){dot(53*cos(a),53*sin(a),6,j%4?gold:red);dot(53*cos(a)-2,53*sin(a)-2,2,white)}
 }
 for(let k of [-1,1])tri(red,0,49,k*31,31,k*30,65,0,55,k*21,87,k*7,84);
 star(0,50,13,gold);star(0,0,26,gold);star(0,-3,14,white)
 })
}
function story(s){
if(s< -3){globe240(s+4.4);return}
if(s<0){arrival(s+3);return}
if(s<8){
ctx.save();
const push=smooth((s-2.68)/1.71)-smooth((s-5.27)/1.44),zoom=1+.29*push+.055*smooth((s-6.5)/1.4);
ctx.translate(195-72*push,364+50*push);ctx.scale(zoom,zoom);ctx.translate(-195,-364);
lodge(s);
const f=smooth((s-3.24)/1.13);
let vx=315-34*smooth((s-2)/1.5),px=-42+163*smooth((s-.3)/1.8)+44*smooth((s-3.2)/.9);
const hop=sin(Math.PI*cl((s-2.06)/.65)),celebrate=sin(Math.PI*cl((s-6.93)/.76));
function costume(big,flying=false){
 const start=big?5.25:4.95,u=smooth((s-start)/1.33),arc=sin(u*Math.PI);
 if(u>=1||flying!==(u>0))return;
 const from=big?325:241,to=big?vx:px,head=big?345:389,shoulder=big?418:447;
 const x=from+(to-from)*u,sign=big?1:-1,cy=268+(shoulder-268)*u-32*arc;
 const cx=x+sign*36*arc;
 if(flying)for(let j=0;j<15;j++){
  let a=j*2.4+u*7;star(cx+cos(a)*arc*39,cy+19+sin(a)*arc*63,arc*(2+j%4),j%2?gold:white)
 }
 at(cx,cy,1+(big?.21:-.05)*u,()=>{
  ctx.rotate(sign*(.32*arc+.035*f*sin(4.7*s+sign)*(1-u)));
  coat243(0,0,big,s,arc)
 });
 at(x+4+sign*14*arc,224+(head-224)*u-59*arc,1,()=>{
  ctx.rotate(-sign*arc*.42);hat(0,0,.51+u*(big?.33:.29),big)
 })
}
wardrobe243(s,f,costume);
function cast(big,x,y,h,run,dressed,pose){
 at(x,y,1,()=>{if(big)ctx.scale(-1,1);actor(big,0,0,h,run,dressed,pose)})
}
for(let x of [vx,px])at(x,524,1,()=>{ctx.scale(1,.18);dot(0,0,44,'#33183166')});
if(s>=4.95){costume(false,true);costume(true,true)}
cast(true,vx,518-26*celebrate,174-20*celebrate,false,s>=6.58,celebrate>.1?3:s>3.2&&s<4.75?5:0);
cast(false,px,531-38*hop-48*celebrate,142-23*(hop+celebrate),s<2.06||s>3.2&&s<4.1,s>=6.28,hop+celebrate>.1?3:s>4.12&&s<5.68?5:0);

if(s>2&&s<3.3)txt('!',px,362-32*hop,46,gold);
for(let j=0;j<2;j++){let u=cl((s-6.04-j*.3)/.86);if(u>0&&u<1)for(let i=0;i<15;i++)star((j?vx:px)+cos(i*2.4)*u*95,427+sin(i*2.4)*u*120,9*sin(u*Math.PI),i%2?gold:white)}
for(let [t,x] of [[6.28,px],[6.58,vx]]){const u=(s-t)/.54;if(u>0&&u<1){for(let j=0;j<16;j++){let a=j*Math.PI/8+u;star(x+cos(a)*u*72,437+sin(a)*u*95,7*(1-u),j%2?gold:mint)}}}
if(s>6.4){for(let j=0;j<19;j++){let a=j*2.4+s*5,u=cl((s-6.4)/1.45);star(208+cos(a)*u*210,517-u*246+sin(a)*u*85,2+j%5,j%2?gold:white)}}
if(s>7.73){ctx.globalAlpha=smooth((s-7.73)/.27);rect(0,0,390,680,white);ctx.globalAlpha=1}
ctx.restore();let speaker=s<2?'':s<3.7?'Педя':s<5.8?'Велос':'Вместе';
ctx.save();ctx.globalAlpha=cl((7.8-s)*4);rect(14,73,362,76,'#ffda85',20);rect(16,75,358,72,'#32182f',18);
if(speaker){let x=s<3.7?108:s<5.8?282:195;tri(gold,x-10,149,x+10,149,x,161)}
star(38,94,7,gold);star(352,94,7,gold);
if(speaker)txt(speaker,195,98,14,gold);
txt(s<2?'Дом Велоса':s<3.7?'Ого! Велос, ты здесь живёшь?!':s<5.8?'Педя, загляни в шкаф!':'С Новым годом!',195,s<2?119:132,19,white);ctx.restore();if(s<.45){ctx.globalAlpha=1-smooth(s/.45);rect(0,0,390,680,"#fff0c1");ctx.globalAlpha=1}
}else{
if(s>14)foyer();else{skiWorld((s-8)*590,true);if(s<8.25){ctx.globalAlpha=1-smooth((s-8)/.25);rect(0,0,390,680,white);ctx.globalAlpha=1}}
for(let i=0;i<10;i++){let rise=(s-8-i*.53+.44)/.44;
if(rise>0&&rise<1){let x=66+i*131%260,y=88+i*61%152;for(let k=0;k<9;k++){let a=cl(rise-k*.018);dot(x+12*sin(a*3.14),413-(413-y)*a,3-k*.3,gold)}}
let u=(s-8-i*.53)/1.6;if(u<0||u>1)continue;let x=66+i*131%260,y=88+i*61%152;ctx.globalAlpha=1-u*u;for(let j=0;j<26;j++){let a=j*2.4,r=Math.sqrt(u)*(50+j%4*15);star(x+r*cos(a),y+r*sin(a)+43*u*u,4-u*3,[gold,mint,'#ff74b8',white][i%4])}ctx.globalAlpha=1}
if(s<=14){
 for(let j=0;j<4;j++){
  let t=(s-8.35-j*1.15)/1.42;if(t<=0||t>=1)continue;
  ctx.save();ctx.globalAlpha=1-t*t;
  at(j%2?285:95,160+40*sin(j)+28*t*t,Math.sqrt(t),()=>{
   for(let k=0;k<6;k++)at(0,0,1,()=>{
    ctx.rotate(k*Math.PI/3+t*.44);ribbon(j%2?gold:ice,3,0,0,0,-97);
    for(let d of [-1,1])ribbon(white,2,d*23,-83,0,-59,d*18,-57,0,-41);
    star(0,-97,7,white)
   })
  });ctx.restore()
 }
 flight238(s-8)
}
if(s>13.4){let p=s<14?smooth((s-13.4)/.6):1-smooth((s-14.25)/1.35);for(let j=0;j<2;j++)at(j*390,0,1,()=>{if(j)ctx.scale(-1,1);door(195*p-195,0,196,680);wreath238(195*p-97);garland(195*p-193,25,194,15,42)})}
}}
function bells(){
if(!audio||!bus)return;
let t=audio.currentTime;
bus.gain.setValueAtTime(.2,t);bus.gain.setValueAtTime(.2,t+4);bus.gain.linearRampToValueAtTime(0,t+7.2);
for(let [i,n] of [4,4,4,null,4,4,4,null,4,7,0,2,4,null,null,null,5,5,5,5,5,4,4,4,4,2,2,4,2,null,7].entries())if(n!==null)for(let h of [1,2.01,3.97]){
let o=audio.createOscillator(),v=audio.createGain(),a=t+i*.204;o.frequency.value=523.25*2**(n/12)*h;v.gain.setValueAtTime(.0001,a);v.gain.linearRampToValueAtTime(.42/h,a+.009);v.gain.exponentialRampToValueAtTime(.0001,a+1.1);o.connect(v).connect(bus);o.start(a);o.stop(a+1.2)}
}
// Wooden sleigh with two curved metal runners and warm carved wood.
function rideSled247(x,y,scale=1,passenger=null){
 ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
 const stroke=(pts,color,width)=>{ctx.beginPath();ctx.moveTo(...pts[0]);for(const p of pts.slice(1)){if(p.length===6)ctx.bezierCurveTo(...p);else ctx.lineTo(...p)}ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineCap='round';ctx.lineJoin='round';ctx.stroke()};
 const runner=[[-40,17],[15,17],[34,17,43,10,43,1],[43,-3,46,-5,48,-5]];
 const rail=(dx,dy)=>{ctx.save();ctx.translate(dx,dy);stroke(runner,'#24384a',5);stroke(runner,'#a97737',3.2);stroke(runner,'#ffe3a6',1.15);ctx.restore()};
 rail(-5,-5);
 for(const p of [-24,23]){stroke([[p,-1],[p+3,12]],'#382c2d',5);stroke([[p,-1],[p+3,12]],'#c78e49',2.7)}
 const wood=ctx.createLinearGradient(0,-15,0,8);wood.addColorStop(0,'#d99c60');wood.addColorStop(.42,'#a55433');wood.addColorStop(1,'#6e3529');
 ctx.beginPath();ctx.moveTo(-39,-10);ctx.bezierCurveTo(-42,-22,-34,-23,-30,-14);ctx.lineTo(-24,-3);ctx.lineTo(28,-3);ctx.bezierCurveTo(32,-3,36,-8,39,-11);ctx.lineTo(38,0);ctx.bezierCurveTo(34,7,28,8,18,8);ctx.lineTo(-32,8);ctx.closePath();ctx.fillStyle=wood;ctx.fill();ctx.strokeStyle='#392b31';ctx.lineWidth=2;ctx.stroke();
 stroke([[-37,-10],[-29,2],[21,2],[34,-5]],'#f3bd72',1.8);
 stroke([[-30,5],[24,5]],'#733c30',1);
 rect(-27,-8,51,5,'#803f35',2);rect(-27,-8,51,1.7,'#e2bc92',1);
 for(const p of [-23,18,30]){dot(p,2,1.35,'#523334');dot(p-.3,1.65,.65,'#ffdc98')}
 rail(0,0);
 if(passenger){
  passenger();
  // Front sideboard conceals the seated passenger's lower legs.
  ctx.beginPath();ctx.moveTo(-38,-13);ctx.quadraticCurveTo(-22,-5,26,-8);ctx.quadraticCurveTo(36,-10,39,-16);ctx.lineTo(37,2);ctx.quadraticCurveTo(25,10,-32,7);ctx.closePath();ctx.fillStyle=wood;ctx.fill();ctx.strokeStyle='#392b31';ctx.lineWidth=2;ctx.stroke();
  stroke([[-37,-12],[-20,-5],[26,-7],[38,-14]],'#ffe0a1',2);
 }
 ctx.restore()
}
function seatedSled247(x,y,big,drawBody){
 rideSled247(x,y,big?1.15:1.04,()=>{
  ctx.save();ctx.beginPath();ctx.rect(-75,-140,150,123);ctx.clip();
  drawBody(-9,18,big?105:94,0);ctx.restore();
  for(const off of [0,6]){
   ribbon('#172534',13,-10+off,-19,12+off,-21,21+off,-6);
   ribbon('#426d9d',9,-10+off,-19,12+off,-21,21+off,-6);
   rect(15+off,-10,16,8,'#263647',3);
  }
 });
}
let gear=null;
window.snow23={
 reset(){
 gear=null;if(save.transfer===false)return;
 const list=loadout(true);
 gear={list,sec:0,shield:shieldStart(list),shot:0,frozen:0};init259(gear,list);
 },
 on(i){return !practiceMode&&!expired(i)&&gear?.list.includes(i)&& (i!==8||gear.sec<power(8))&&['run','fight'].includes(mode)},
 tick(dt){
 if(!gear||practiceMode||!['run','fight'].includes(mode))return;
 let a=gear;tick259(a,dt);if(this.on(1004)&&a.shield<power(1004)&&Math.floor(a.sec/5)<Math.floor((a.sec+dt)/5))addShield260(a);a.sec+=dt;a.frozen-=dt;
 if(this.on(2)&&a.sec<power(2)&&mode==='run'){
  // Suspend sled lift on the approach to a low gate. Normal gravity brings
  // Pedya down in time to hold Prone, and flight resumes only after clearance.
  const gate=closestGate24();
  const landing=gate&&!gate.passed&&gate.x<=P.x+175&&gate.x+gate.w>=P.x-25;
  if(!landing){P.y=V.y=141;P.v=V.v=0;P.ground=V.ground=false}
 }
 },
 jumps(){return 1},fast(){return this.on(0)&&gear.sec<power(0)},
 shield(){if((!this.on(1)&&!this.on(7)&&!this.on(1000)&&!this.on(1004))||!gear.shield)return false;absorb259(gear);return true},
 hit(){if(!this.on(1002)&&!this.on(5))return;gear.shot++;if(this.on(1002)&&gear.shot%5===0)gear.frozen=2;else if(this.on(5)&&gear.shot%power(5)===0)gear.frozen=Math.max(.3,gear.frozen)},
 frozen(){return (this.on(5)||this.on(1002))&&gear.frozen>0},
 drawRider(g,h,big){
  if(!gear||practiceMode||mode!=='run'||(h!==P&&h!==V))return false;
  const sled=this.on(2)&&gear.sec<power(2)&&h.y>100&&!h.ground;
  const board=this.on(8)&&!isDucking();
  if(!sled&&!board)return false;
  const prev=ctx;ctx=g;
  try{
   const body=(x,y,height,pose)=>{
    const frame=(big?velosFrames:pedyaFrames)[pose]||(big?velosFrames:pedyaFrames)[0];
    if(frame){const width=height*frame.width/frame.height;dressFrame(frame,big,pose,false,x-width/2,y-height,width,height)}
    else actor(big,x,y,height,false,false,0);
   };
   if(sled)seatedSled247(h.x,G-h.y+2,big,body);
   else winterGlide247(h.x,G-h.y+5,big,'board',h.v,0,body);
   return true;
  }finally{ctx=prev}
 },
 show(g){
 if(!gear||practiceMode||!['run','fight'].includes(mode))return;
 const prev=ctx;ctx=g;g.save();
 let y=G-P.y;
 if(this.on(7))for(let i=0;i<4;i++)rect(P.x-89,y-38+i*4,82,4,[mint,gold,ice,red][i]);
 // Vehicles are rendered together with their passengers in drawRider.
 if(gear.shield)txt('☃ '+gear.shield,P.x,y-106,15,ice);
 if(this.frozen()&&boss){g.strokeStyle=ice;g.lineWidth=2.5;g.beginPath();g.ellipse(boss.x,boss.y,43,47,0,0,7);g.stroke()}
 g.restore();ctx=prev
 }
};
const goods=[
['⛸ Коньки',2000,'3 секунды ускорения'],
['☃ Щит-снеговик',3500,'Поглощает один удар'],
['🛷 Сани',50000,'1 секунда полёта'],
['🧲 Магнит',7500,'Собирает снежинки весь забег'],
['🎁 Мешок',2500,'Случайный бонус в начале'],
['🧊 Ледяная пушка',15000,'Каждое 20-е попадание замораживает на 0,3 с'],
['🎄 Волшебная ёлка',75000,'Сбор ×1,2 на 10 секунд'],
['🌌 Северное сияние',7000,'Разноцветный след'],
['🏂 Сноуборд',24000,'Двойной прыжок первые 12 секунд'],
['⭐ Новогодний пак',1000000,'Все праздничные образы в обычной игре']];
const treats=[
 ['Какао Санты',750,'+1 защита от удара.','#b35a31'],
 ['Морозный заряд',2500,'Каждый 4-й выстрел наносит двойной урон.','#2983ee'],
 ['Звёздный пряник',50000,'Награда за босса +25%.','#dd692d']
];
const legends={
 1003:['👑 Корона Полярной звезды',5000000,'Каждая пойманная снежинка приносит ещё 500 ❄ в зимнем забеге.'],
 1004:['🔔 Колокол Санты',7500000,'Каждые 5 секунд возвращает одну защиту, до 10. Начинаешь с 10 дополнительными защитами.'],
 1000:['🛡 Ледяная крепость',500000,'Ещё 15 защит от ударов в каждом забеге.'],
 1001:['💎 Сердце метели',1500000,'Снежинки летят к тебе и дают в 10 раз больше. Бонус ёлки тоже работает.'],
 1002:['⚡ Посох Мороза',3000000,'Заморозка на 2 секунды каждые 5 попаданий. В зимнем забеге ещё и тройной урон.']
};
const num=x=>x.toLocaleString('ru-RU'),today=()=>new Date().toDateString(),cash=()=>num(save.cash)+' ❄',has=i=>!expired(i)&&save.equip.includes(i),prize=n=>n>11?(n===50?2000000:n*30000):n===11?250000:n===10?1000000:500*2**(n-1);
const tiers={
 0:[[3,4,5,6],'Ускорение · # с'],
 1:[[1,2,3,4],'Защита · ударов: #'],
 2:[[1,1.5,2,3],'Полёт · # с'],
 3:[[0,50,100,250],'Автосбор · +# ❄ за снежинку'],
 4:[[1,2,3,4],'Бонусы · #. Повторы дают щит.'],
 5:[[20,18,16,14],'Попаданий до заморозки на 0,3 с · #'],
 6:[[1.2,1.3,1.4,1.5],'Сбор ×# на 10 с'],
 7:[[0,1,2,3],'Цветной след · +# защиты'],
 8:[[12,16,20,24],'Двойной прыжок · # с'],
 1000:[[15,25,40,60],'Защита · # ударов'],
 1001:[[10,15,25,40],'Автосбор · снежинки ×#'],
 1002:[[3,5,8,12],'Урон в ивенте ×# и заморозка на 2 с каждые 5 попаданий'],
 1003:[[500,1000,2000,5000],'+# ❄ за снежинку'],
 1004:[[10,15,20,30],'+# защиты на старте. Восстанавливает по одной каждые 5 с до #.']
};
const rank=i=>save.ranks[i]||0,power=i=>tiers[i][0][rank(i)];
function effect(i,n){return tiers[i][1].replaceAll('#',num(tiers[i][0][n]))}
function priceUp(i){return (legends[i]||goods[i])[1]*[2,5,10][rank(i)]}
function improve(i){
 if(!tiers[i]||!save.own.includes(i)||rank(i)>=3)return;
 const cost=priceUp(i),y=U.scrollTop;
 if(save.cash<cost){shop('Не хватает '+num(cost-save.cash)+' ❄');return}
 save.cash-=cost;save.ranks[i]=rank(i)+1;persist();shop('Уровень '+(rank(i)+1)+' из 4');U.scrollTop=y
}
const headings240=['Секунд ускорения','Защит от ударов','Секунд полёта','Бонус за снежинку','Бонусов за забег','Попаданий до заморозки','Множитель снежинок','Дополнительная защита','Секунд двойного прыжка'];
function winterArt(i){
 if(legends[i])return trophy(i);
 const shapes=[
 '<path fill="#4084e5" d="M15 8H42L45 34L70 44V55H12Z"/><path d="M16 55V65M55 55V65M7 66H63Q73 66 74 59M29 23H44M29 30H44M29 37H46"/><path stroke="#fff" stroke-width="8" d="M14 11H42"/>',
 '<path fill="#2781cb" d="M40 5L71 16V40Q69 60 40 76Q11 60 9 40V16Z"/><circle fill="white" cx="40" cy="46" r="15"/><circle fill="white" cx="40" cy="23" r="12"/><path stroke="#e23a56" stroke-width="6" d="M28 34H54"/><path stroke="#12213b" d="M36 21V22M45 21V22M40 45V46M40 52V53"/>',
 '<path stroke="#ffd565" stroke-width="6" d="M8 62H64Q75 62 75 51M20 48V60M56 48V60"/><path fill="#e83455" d="M5 14Q24 38 71 24L60 50H17Z"/><path stroke="#ffde73" d="M9 25Q35 44 65 35"/>',
 '<path stroke="#d93157" stroke-width="19" d="M17 16V43A23 23 0 0 0 63 43V16"/><path stroke="white" stroke-width="18" d="M17 13V25M63 13V25"/><path stroke="#ffdc79" d="M40 4V26M30 10L50 21M50 10L30 21"/>',
 '<path fill="#db3047" d="M31 22L21 6H59L49 22C85 55 69 71 40 71S-5 55 31 22Z"/><path stroke="#ffe25b" stroke-width="7" d="M28 23H52"/><path stroke="white" d="M40 34V61M28 40L52 55M28 55L52 40"/>',
 '<path fill="#3078d2" d="M8 24H59V48H38L31 68H15L20 48H8Z"/><path fill="#61edff" d="M54 17H65V55H54ZM65 25H76V46H65Z"/><path stroke="#fff369" d="M20 30L15 40M32 30L27 40M44 30L39 40"/>',
 '<path fill="#26b693" d="M40 9L17 36H25L10 53H20L6 68H74L60 53H70L55 36H63Z"/><path stroke="#ffe16b" d="M19 36L55 48M56 31L23 57"/><circle fill="#ff5165" cx="39" cy="9" r="7"/>',
 '<path fill="#3856bd" d="M4 55L24 22L39 42L54 28L76 55L43 72Z"/><path stroke="#57ffcd" stroke-width="7" d="M6 32Q20 2 38 19T74 9"/><path stroke="#f39aff" d="M6 21Q20 -1 38 9T74 3"/>',
 '<g transform="rotate(34 40 40)"><rect x="25" y="2" width="30" height="76" rx="15" fill="#9753e9"/><path stroke="#ffdf5b" stroke-width="6" d="M28 28L52 19M28 56L52 47"/><path stroke="#62eafa" stroke-width="6" d="M29 37L51 29M29 66L51 57"/></g>'
 ];
 return '<svg viewBox="0 0 80 80" fill="none" stroke="#c9faff" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+shapes[i]+'</svg>'
}
function art240(i){if(i===1000)return '<img width="160" src="fortress241.svg" alt="">';return '<img width="126" height="126" alt="" src="data:image/svg+xml;charset=utf-8,'+encodeURIComponent(winterArt(i).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '))+'">'}
function permanent240(i,name,note,cost,featured=false){
 const own=save.own.includes(i),n=rank(i),max=n===3,price=own?priceUp(i):cost;
 const heading=headings240[i]||['Защит от ударов','Множитель снежинок','Множитель урона','Бонус за снежинку','Запас защиты'][i-1000];
 const cells=tiers[i][0].slice(1).map((v,j)=>{
  const fee=cost*[2,5,10][j],pretty=fee>=1e6?prettyPrice214(fee/1e6):num(fee);
  return levelCell240(j<n,own&&j===n,effect(i,j+1)+' · '+num(fee)+' ❄',([6,1001,1002].includes(i)?'×':'')+v,pretty+' ❄')
 });
 const label=own?'Уровень '+(n+1)+' из 4':'После покупки';
 const toggle=expired(i)?'<button type="button" class="wear240" data-id="renew259-'+i+'">Продлить на 120 с · '+num(cost)+' ❄</button>':own?'<button type="button" class="wear240" data-id="'+i+'">'+(has(i)?'✓ Надето · Снять':'Надеть')+'</button>':'';
 const style=featured?'armor-shop241'+(own?' owned212':''):'relic213 '+['tier0','tone2','tone0','tone1','wings214'][i%5];
 const badge=featured?'<span class="rare212">Навсегда</span>':'';
 const action=(featured?'buy-armor241 ':'')+(max?'max214':'');
 return '<article class="'+style+'">'+art240(i)+'<div>'+badge+'<h3>'+name+'</h3><p>'+(n?effect(i,n):note)+' · '+duration(i)+([1,4,7,1000,1004].includes(i)?' · Общий предел — 10 щитов.':'')+'</p>'+toggle+'</div><div class="progress214">'+levelTrack240(heading,label,cells)+'</div><footer><div><strong class="'+(featured?'armor-cost241':'')+'">'+(max?'Все улучшения куплены':num(price)+' ❄')+'</strong><small class="'+(featured?'armor-state241':'')+'">'+(max?'Максимальный уровень':price>save.cash?'Не хватает '+num(price-save.cash)+' ❄':'Останется '+num(save.cash-price)+' ❄')+'</small></div><button type="button" data-id="'+(own?'up':'take')+i+'" '+(max||price>save.cash?'disabled ':'')+'class="'+action+'">'+(max?'Максимум':own?'Улучшить':'Купить')+'</button></footer></article>'
}
let offer240=null;
function preview240(i){
 const own=save.own.includes(i),n=rank(i),[title,base,note]=legends[i]||goods[i],cost=own?priceUp(i):base;
 if(!tiers[i]||n>=3||save.cash<cost)return;
 const name=title.slice(title.indexOf(' ')+1),verb=own?'Улучшить':'Купить';
 offer240={i,own,n,y:U.scrollTop,cost};
 ui('store','<div class="deal240" role="dialog" aria-modal="true" aria-labelledby="title240"><article><div class="shine213">'+art240(i)+'</div><h2 id="title240">'+name+' · уровень '+(own?n+2:1)+'</h2><p>'+(own?effect(i,n+1):note)+'</p><strong class="cost240">'+verb+' за '+num(cost)+' ❄</strong><p class="balance240">Останется '+num(save.cash-cost)+' ❄</p><footer>'+button('Отмена','cancel240','cancel240')+button(verb,'ok240','confirm240')+'</footer></article></div>');
 U.querySelector?.('[data-id="cancel240"]')?.focus()
}
function close240(ok){
 const a=offer240;offer240=null;if(!a)return;
 if(ok&&a.pack!=null){takePack240(a.pack);return}
 if(ok&&a.n===rank(a.i)&&a.own===save.own.includes(a.i)&&save.cash>=a.cost){
  if(a.own)improve(a.i);else buy(a.i)
 }else shop();
 U.scrollTop=a.y
}
function loadout(regular=false){
 const list=save.equip.filter(i=>!expired(i)&&(i<9||legends[i])&&(!regular||![3,6,1001,1003].includes(i)));
 if(list.includes(4)){
  const pool=(regular?[0,1,2]:[0,1,2,6]).filter(i=>!list.includes(i));
  for(let j=0;j<power(4);j++)list.push(pool.length?pool.splice(Math.floor(Math.random()*pool.length),1)[0]:1)
 }
 return list
}
const shieldCap260=10;
function shieldStart(list){return Math.min(shieldCap260,[1,7,1000,1004].reduce((v,i)=>v+list.filter(k=>k===i).length*power(i),0))}
function addShield260(a){
 if(a.shield>=shieldCap260)return;
 a.shield++;
}
function flakes(mult,on){return 50*mult*(on(1001)?power(1001):1)+(on(1003)?power(1003):0)+(on(3)?power(3):0)}
const skins=[...document.querySelectorAll('#shop-panel article')];
function skin247(e,j){
 const pic=e.querySelector('img'),svg=e.querySelector('.shop-art svg');
 const name=e.querySelector('h3')?.textContent.trim()||relicOffers213.find(r=>e.querySelector('#name-'+r.id))?.name||packs213[j-5]?.name||'Предмет '+(j+1);
 const art=pic?'<img alt="" src="'+pic.getAttribute('src')+'">':svg?'<img alt="" src="data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg.outerHTML.replace(/^<svg(?![^>]*xmlns=)/,'<svg xmlns="http://www.w3.org/2000/svg"'))+'">':'❄';
 return {name,art}
}
const winterWrap247=art=>'<span class="frostPairArt247">'+art+'</span>';
window.frostItem247=(i,raw)=>save.transfer!==false&&(save.pack&&save.wear||has(i+10))?winterWrap247(raw):raw;
window.winterBag247=()=>{
 const result=[];
 if(adventCrown2026())result.push({name:'Корона Педи',art:'<span style="font-size:36px">👑</span>',note:'Навсегда · Надето',detail:'В зимнем забеге +5 жизней, ледяное сияние и защита от первого удара босса.'});
 for(const k of Object.keys(tiers)){
  const i=+k;if(!save.own.includes(i))continue;
  const title=(legends[i]||goods[i])[0];
  result.push({name:title.slice(title.indexOf(' ')+1),art:art240(i),note:duration(i)+' · Ур. '+(rank(i)+1)+(has(i)?' · Надето':''),detail:effect(i,rank(i))})
 }
 treats.forEach(([name,,detail],i)=>{
  if(save.stock[i])result.push({name,note:'В запасе · '+num(save.stock[i]),detail,art:'<img alt="" src="'+['cocoa241','frost241','cookie241'][i]+'.svg">'})
 });
 bundles240.forEach(([name,,contents],i)=>{
  if(i===3?save.pack:log247.packs[i])result.push({name,art:'<img alt="" src="pack'+(1+i%3)+'.svg">',note:contents?'Куплено · Пак':'Навсегда · Все скины',detail:contents?'Содержимое добавлено в запас.':'Новогоднее оформление предметов обычной игры.'})
 });
 skins.forEach((e,j)=>{
  if(!save.pack&&!save.own.includes(j+10))return;
  const {name,art}=skin247(e,j);
  const active=save.transfer!==false&&(save.pack&&save.wear||has(j+10));
  result.push({name,art:winterWrap247(art),note:active?'Скин · Надето':'Скин · В коллекции',detail:'Оформление для обычной игры. Сама вещь приобретается отдельно.'})
 });
 return result
};
function skinShop247(){
 return '<div class="comparisons247">'+skins.map((e,j)=>{
  const {name,art}=skin247(e,j),id=j+10,own=save.own.includes(id),all=save.pack&&save.wear;
  const action=all?'Весь пак надет':own||save.pack?has(id)?'Снять':'Надеть':'Купить · 250 ❄';
  return '<article class="skinCard247"><h3>'+name+'</h3><div class="skinPair247"><div><span class="plainArt247">'+art+'</span>Обычный</div><div>'+winterWrap247(art)+'Новогодний</div></div>'+
  '<button data-id="'+id+'" '+(all||!own&&!save.pack&&save.cash<250?'disabled':'')+'>'+action+'</button></article>'
 }).join('')+'</div>'
}

function styleItems(){
 skins.forEach((e,i)=>{
  const festive=save.transfer!==false&&(save.wear&&save.pack||has(i+10));
  e.classList.toggle('frost23',!!festive);
  const img=e.querySelector?.('img');
  if(!img||img.closest('.shop-art'))return;
  if(festive&&!img.parentElement.classList.contains('frostWrap247')){
   const wrap=document.createElement('span');wrap.className='frostWrap247';
   img.replaceWith(wrap);wrap.append(img)
  }else if(!festive&&img.parentElement.classList.contains('frostWrap247'))img.parentElement.replaceWith(img)
 })
}
function button(label,id,c=''){return '<button class="'+c+'" data-id="'+id+'">'+label+'</button>'}
function ui(s,html){state=s;wake();U.className=s;U.innerHTML=html;U.scrollTop=0;if(s==='run'||s==='ready')$('winterStage').scrollTop=0}
let tab='items',detail242=null,top242=0;
function tile242(i){
 const [title,base]=legends[i]||goods[i],name=title.slice(title.indexOf(' ')+1);
 const own=save.own.includes(i),wear=own&&has(i),level=rank(i)+1,max=own&&level===4;
 const cost=max?0:own?priceUp(i):base;
 const kind=legends[i]?'legend242':'gear242';
 const tone=['blue','violet','green','berry','gold'][i%5];
 const tag=own?'<span class="level242">Ур. '+level+'</span>':legends[i]?'<span class="rare242" aria-label="Легендарный">★</span>':'';
 return '<button type="button" class="tile242 '+kind+' '+tone+'242'+(wear?' worn242':'')+'" data-id="detail242-'+i+'">'+
  '<span class="art242">'+art240(i)+tag+(wear?'<span class="equipped242" aria-label="Надето">✓</span>':'')+'</span>'+
  '<span class="name242">'+name+'</span>'+
  '<span class="price242'+(cost<=save.cash?' can242':'')+'">'+(timed(i)?duration(i)+(own?'':' · '+num(cost)+' ❄'):max?'Максимум':(own?'Улучшить · ':'')+num(cost)+' ❄')+'</span></button>'
}
function transfer242(){
 const on=save.transfer!==false;
 return '<div class="transfer242"><button class="send23" data-id="transfer" aria-pressed="'+on+'">Снаряжение и скины в обычной игре <b>'+(on?'Вкл':'Выкл')+'</b></button>'+
  '<p>Снежинки и бонусы к их сбору действуют только в зимнем забеге.</p></div>'
}
function shop(msg=''){
 if(news242)msg=[msg,rewardText242()].filter(Boolean).join(' · ');
 const tabs=[['items','Вещи'],['treats','Товары'],['packs','Паки'],['skins','Скины']];
 const detail=tab==='items'&&detail242!==null;
 let html='<header class="panel-top shopTop242">'+button(detail?'‹ Все вещи':'‹ Назад',detail?'all242':'home','panel-back')+'<h2>Зимний магазин</h2><span class="version241">24.7</span></header>';
 html+='<div class="shop-wallet wallet242"><span><button class="bagJump247" data-id="bag247">Рюкзак</button></span><strong>'+cash()+'</strong></div>';
 if(detail){
  const i=detail242,[title,base,note]=legends[i]||goods[i];
  const info=[3,6,1001,1003].includes(i)?'Бонус к сбору снежинок работает только в зимнем забеге.':'';
  html+='<div class="shelf240 detail242">'+permanent240(i,title.slice(title.indexOf(' ')+1),note,base,i===1000)+'</div>';
  if(msg||info)html+='<p role="status" class="status241">'+(msg||info)+'</p>';
  ui('store',html+transfer242());return
 }
 html+='<nav class="tabs240" aria-label="Отделы зимнего магазина">'+tabs.map(([k,title])=>'<button data-id="'+k+'" aria-pressed="'+(tab===k)+'">'+(k==='packs'?'<img src="pack3.svg" alt="" width="23" height="23">':'')+title+'</button>').join('')+'</nav>';
 html+='<p role="status" class="status241">'+(msg||(tab==='treats'?'В начале забега расходуется по одному усилению каждого вида из запаса.':tab==='items'?'Вещи с таймером действуют 120 с, пока надеты в игре. Продление сохраняет уровень.':tab==='packs'?'В каждом паке указан точный состав.':'Сравни оба вида. Скин меняет оформление, сам предмет покупается отдельно.'))+'</p>';
 if(tab==='items'){
  const order=[1000,0,3,1003,1001,1,2,1004,1002,5,6,4,7,8];
  ui('store',html+'<div class="catalog242">'+order.map(tile242).join('')+'</div>'+transfer242());return
 }
 if(tab!=='treats')html+=transfer242();
 if(tab==='packs'){ui('store',html+'<div class="packs240">'+bundles240.map((_,i)=>pack240(i)).join('')+'</div>');return}
 if(tab==='skins'){ui('store',html+skinShop247());return}
 html+='<div class="shop-grid goods240">';
 if(tab==='treats'){
 const [title,price,note]=legends[1000];
 html+=permanent240(1000,title.slice(title.indexOf(' ')+1),note,price,true);
 treats.forEach(([name,cost,note],i)=>{
 html+='<article class="shop-item"><div class="shop-art winter-art241 art241-'+i+'"><img alt="" src="'+['cocoa241','frost241','cookie241'][i]+'.svg"></div><div><h3>'+name+'</h3><p>'+note+'</p><small>В запасе: '+num(save.stock[i]||0)+(log247.treats[i]?' · ✓ Куплено':'')+'</small></div><div class="shop-actions"><span class="shop-price">'+num(cost)+' ❄</span><div class="bulk-control"><label for="qty240-'+i+'">Количество</label><div class="bulk-line"><input type="number" id="qty240-'+i+'" inputmode="numeric" min="1" step="1" value="1" data-q="'+i+'">'+button('Макс','max'+i)+'</div><small data-total="'+i+'">Всего '+num(cost)+' ❄</small></div><button data-id="get'+i+'" '+(cost>save.cash?'disabled':'')+'>Купить</button></div></article>'
 });ui('store',html+'</div>');return
 }
 ui('store',html+'</div>')
}
function quantity(i,value){
 const q=U.querySelector('[data-q="'+i+'"]');
 if(value!=null)q.value=value;
 const n=Math.max(1,Math.min(Number.MAX_SAFE_INTEGER,Math.floor(+q.value)||1));
 U.querySelector('[data-total="'+i+'"]').textContent='Всего '+num(n*treats[i][1])+' ❄';return n
}
U.oninput=e=>{if(e.target.dataset.q!=null)quantity(+e.target.dataset.q)};
function order(i,n){
 const total=n*treats[i][1],y=U.scrollTop;
 if(!Number.isSafeInteger(n)||n<1||total>save.cash){shop('Не хватает снежинок');return}
 save.cash-=total;log247.treats[i]=true;save.stock[i]=(save.stock[i]||0)+n;persist();shop('Куплено ×'+n);U.scrollTop=y
}
function buy(i){if(expired(i))return;let y=U.scrollTop;if(i>=10&&!legends[i]&&save.wear)return;
if(save.pack&&i>=10&&!legends[i]){
 save.equip=has(i)?save.equip.filter(x=>x!==i):[...save.equip,i];
 persist();styleItems();shop('Скин сохранён');U.scrollTop=y;return
}
if(!save.own.includes(i)){let cost=(legends[i]||goods[i])?.[1]||250;if(save.cash<cost){shop('Не хватает '+num(cost-save.cash)+' ❄');U.scrollTop=0;return}
save.cash-=cost;save.own.push(i)}
if(i===9){save.pack=true;save.wear=!save.wear}
else save.equip=has(i)?save.equip.filter(x=>x!==i):[...save.equip,i];
persist();styleItems();shop(i===9?'Образы для обычной игры обновлены':'Сохранено');U.scrollTop=y}
// A single 180-second meter spans stages. The interrupted run is frozen until the player returns.
const roofSpots245=[60,150,240,330],ends245=[6.1,11.9,17.4,22.6,27.6,32.4,36.9,41.1,45];
let roof245=null;
save.roofTime245=Number.isFinite(save.roofTime245)?Math.max(0,Math.min(180,save.roofTime245)):0;
function roofClock245(n){const s=Math.max(0,Math.ceil(n));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
function countRoof245(dt){
 const old=save.roofTime245;
 save.roofTime245+=dt;
 if(save.roofTime245>=180-1e-8){
  save.roofTime245=0;persist();startRoof245(false);return true
 }
 if(Math.floor(old/5)!==Math.floor(save.roofTime245/5))persist();
 return false
}
function startRoof245(practice){
 if(!practice){R.held=R.duck247=false;R.tap=0;R.duckPointer247=R.attackPointer247=null}
 roof245={practice,mode:'board',overlay:'brief',ended:false,won:false,elapsed:0,attempt:1,truckX:470,v:0,y:0,ride:0,
  x:195,t:0,face:1,dir:-1,duck:0,hidden:false,gaze:0,phase:'move',goal:Math.random()<.5?1:2,round:0,run:false,axis:0,notice:0};
 roofUI245()
}
function roofUI245(){
 const m=roof245,ride=m.mode==='board';
 m.axis=0;m.pointer=null;m.run=false;
 let h='';
 if(m.overlay){
  const practice=m.practice;
  const title=m.ended?(m.won?'Педя спрятался!':'В этот раз не вышло'):m.overlay==='pause'?'Пауза':'Прятки на крыше';
  const note=practice?'Тренировка · без награды и медалей':m.won?'Прятки на крыше · Победа №'+num(save.roofWins246):'За победу '+num(roofPrize246)+' ❄';
  let body;
  if(m.ended){
   body='<p>'+m.reason+'</p>'+(m.won&&!practice?roofWin246(m):'')+
    (practice?button('Ещё раз','again245','go245')+button('В меню','return245'):button('Продолжить забег','return245','go245'))
  }else if(m.overlay==='pause'){
   body=button('Продолжить','go245','go245')+button(practice?'В меню':'Вернуться в забег','return245')
  }else{
   body='<p>Нажми «Прыжок» на зелёный сигнал. Педя сам попадёт на кабину. У тебя две попытки.</p><p>Беги к трубе со звездой и спрячься до того, как Велос посмотрит вверх. Как только он отвернётся, вставай!</p><p>Продержись <b>45 секунд</b>.</p>'+
    button('Поехали!','go245','go245')+button(practice?'В меню':'Пропустить','return245')
  }
  h='<div class="screen245"><div class="card245"><span>'+note+'</span><h2>'+title+'</h2>'+body+'</div></div>'
 }else{
  h='<div class="top245">'+button('Ⅱ','pause245','stop245')+'<b>'+(m.practice?'Тренировка':ride?'На бульдозер!':'Прятки на крыше')+'</b><span id="time245"></span></div>'+
  '<div id="prompt245" role="status"></div><div class="track245"><i></i></div>'+
  '<div class="pad245">'+(ride?button('↑ Прыжок','jump245','go245'):
   '<button aria-label="Бежать влево" data-id="left245">◀</button>'+button('Спрятаться','hide245','go245')+'<button aria-label="Бежать вправо" data-id="right245">▶</button>')+'</div>'+
  '<p class="foot245">'+(ride?'Прыгай на крышу кабины по сигналу':'Удерживай стрелку, чтобы бежать')+'</p>'
 }
 ui('roof',h);m.nodes=null;
 if(!m.overlay&&U.querySelector){
  m.nodes=['#time245','#prompt245','.track245 i','[data-id="hide245"]'].map(q=>U.querySelector(q));
  updateRoof245()
 }
}
function jumpWindow245(m){return m.truckX<=248&&m.truckX>=155}
function cue245(m){
 if(m.mode==='board'){
  if(m.ride)return 'На крыше! Держись!';
  if(m.truckX<87)return m.attempt===1?'Ещё одна попытка!':'Бульдозер уехал';
  if(m.y>0)return 'Целься на крышу кабины';
  return jumpWindow245(m)?'Прыгай сейчас!':'Жди сигнала для прыжка'
 }
 if(m.phase==='rise')return m.hidden?'Вставай!':'Отлично! Жди новую цель';
 if(m.phase==='look')return 'Велос смотрит! Не вставай';
 if(m.hidden)return 'Тихо! Жди, пока он отвернётся';
 if(Math.abs(roofSpots245[m.goal]-m.x)<=38)return 'Здесь! Прячься!';
 return (m.x<roofSpots245[m.goal]?'Беги вправо →':'← Беги влево')+(m.phase==='warn'?'  ·  Быстрее!':'  ·  К звезде')
}
function updateRoof245(){
 const m=roof245;
 if(!m.nodes||m.overlay)return;
 const [counter,cue,bar,hide]=m.nodes,ride=m.mode==='board';
 const set=(n,s)=>{if(n&&n.textContent!==s)n.textContent=s};
 set(counter,ride?m.attempt+' / 2':roofClock245(45-m.t));
 set(cue,cue245(m));set(hide,m.hidden?'Встать':'Спрятаться');
 cue.dataset.tone=ride?(jumpWindow245(m)?'rise':'move'):m.phase;
 bar.style.transform='scaleX('+cl(ride?(470-m.truckX)/360:(45-m.t)/45)+')'
}
function endRoof245(won,reason){
 const m=roof245;if(!m||m.ended)return;
 m.ended=true;m.won=won;m.overlay='result';m.reason=reason;
 if(won&&!m.practice){
  m.medal246=creditRoof246();
  // Commit base prize, counter and optional milestone together, before showing the result.
  persist();applause=clock
 }
 roofUI245()
}
function pauseRoof245(){
 if(roof245&&!roof245.overlay){roof245.overlay='pause';roofUI245()}
}
function roofAct245(id){
 const m=roof245;if(!m)return;
 if(id==='return245'&&m.overlay){
  roof245=null;
  if(m.practice){home();return}
  controls();return
 }
 if(id==='again245'&&m.ended&&m.practice){startRoof245(true);return}
 if(m.ended)return;
 if(id==='go245'&&m.overlay){m.overlay='';roofUI245();return}
 if(m.overlay)return;
 if(id==='pause245'){pauseRoof245();return}
 if(m.mode==='board'){
  if(id==='jump245'&&!m.ride&&m.y===0&&!m.v){
    // Match the cab to the descending part of the jump during the green cue.
    m.approach=jumpWindow245(m)?(m.truckX-110)/.786:143;
    m.v=550
   }
  return
 }
 if(id!=='hide245')return;
 if(m.hidden){
  m.hidden=false;
  if(m.phase==='look')endRoof245(false,'Велос заметил тебя! Вставай только по зелёному сигналу.');
  return
 }
 if(m.phase==='rise')return;
 const target=roofSpots245[m.goal];
 if(Math.abs(target-m.x)<=38){
  m.hidden=true;m.axis=0;m.run=false;m.x=target
 }
}
function stepRoof245(dt){
 const m=roof245;
 if(!m||m.overlay||m.ended)return;
 m.elapsed+=dt;
 if(m.mode==='board'){
  if(m.ride){
   m.ride+=dt;m.truckX-=dt*51;
   if(m.ride>=.67){m.mode='seek';roofUI245()}
  }else{
   const oldY=m.y;
   m.truckX-=(m.y||m.v?m.approach:jumpWindow245(m)?103:143)*dt;m.y+=m.v*dt-580*dt*dt;m.v-=1160*dt;
   if(m.y<=0)m.y=m.v=0;
   if(oldY>=74&&m.y<=74&&m.v<0&&m.truckX>=76&&m.truckX<=132){
    m.y=74;m.v=0;m.ride=.001;m.onCab=110-m.truckX
   }else if(m.truckX< -72){
    if(m.attempt===2){endRoof245(false,'Обе попытки прошли. Прыгай, когда появится зелёный сигнал.');return}
    m.attempt++;m.truckX=453;m.v=0;m.y=0
   }
  }
  updateRoof245();return
 }
 m.t=Math.min(45,m.t+dt);
 const left=ends245[m.round]-m.t;
 const rise=1.10,look=rise+1.25-m.round*.04;
 m.phase=left>look+.81?'move':left>look?'warn':left>rise?'look':'rise';
 m.gaze=smooth((look+.78-left)/.74)*smooth((left-rise+.22)/.22);
 const target=roofSpots245[m.goal];
 m.dir=(m.phase==='look'||m.phase==='warn'?1:-1)*(target>195?1:-1);
 m.duck=Math.max(0,Math.min(1,m.duck+(m.hidden?1:-1)*dt*7.5));
 m.run=!!m.axis&&!m.hidden&&m.duck<.4;
 if(m.run){m.face=m.axis;m.x=Math.max(30,Math.min(360,m.x+m.axis*dt*250))}
 if(m.phase==='look'&&!m.hidden){endRoof245(false,'Велос тебя заметил. Добеги до звезды и нажми «Спрятаться».');return}
 if(left<1e-8){
  if(m.hidden){endRoof245(false,'Не успел встать! Когда Велос отвернётся, сразу нажми «Встать».');return}
  if(++m.round===ends245.length){endRoof245(true,'Все девять раз обхитрил Велоса за 45 секунд!');return}
  m.goal=(m.goal+1+Math.floor(Math.random()*3))%4;m.phase='move'
 }
 updateRoof245()
}
function renderRoof245(){
 const m=roof245;
 if(m.mode==='board'){
  rect(0,0,390,680,grad(0,660,'#132149','#28568e','#0c1a40'));
  ctx.save();ctx.beginPath();ctx.rect(0,140,390,355);ctx.clip();
  raceView({d:m.elapsed*112});
  const x=m.overlay==='brief'?278:m.truckX,y=446-m.y;
  at(x,422,1,()=>prop('dozer',{x,t:m.elapsed,d:m.elapsed*95}));
  const px=m.ride?x+m.onCab:110;
  if(m.y<2)at(px,447,1,()=>{ctx.scale(1,.16);dot(0,0,32,'#26457364')});
  actor(false,px,y,m.y&&!m.ride?81:100,!m.y&&!m.overlay,true,m.y&&!m.ride?3:0);
  if(!m.ride)at(x+4,331+sin(clock*7)*4,1,()=>{
   cityGlow(ctx,0,0,25,'#ffd94b');tri('#44274c',-15,-4,15,-4,0,14);tri(gold,-12,-3,12,-3,0,10);star(0,-13,8,white)
  });
  ctx.restore();
  txt('Запрыгни на бульдозер',195,536,20,white)
 }else{
  drawRoof245(m);
  if(m.won)fireworks()
 }
}
function keyRoof245(e,type){
 const m=roof245,down=type==='keydown';
 if(e.code==='Escape'&&down&&!e.repeat){
  e.preventDefault();if(!m.overlay)pauseRoof245();else if(m.overlay==='pause')roofAct245('go245');else roofAct245('return245');return
 }
 if(m.overlay)return;
 const axis=['ArrowLeft','KeyA'].includes(e.code)?-1:['ArrowRight','KeyD'].includes(e.code)?1:0;
 if(axis){e.preventDefault();if(down)m.axis=axis;else if(m.axis===axis)m.axis=0;return}
 if(['Space','ArrowDown','ArrowUp','KeyS'].includes(e.code)){
  e.preventDefault();if(down&&!e.repeat)roofAct245(m.mode==='board'?'jump245':'hide245')
 }
}
function roofDown245(e){
 if(!roof245||roof245.overlay)return;
 const key=e.target.closest('button')?.dataset.id;
 if(key!=='left245'&&key!=='right245')return;
 roof245.axis=key==='left245'?-1:1;roof245.pointer=e.pointerId;e.target.setPointerCapture?.(e.pointerId)
}
function roofUp245(e){
 if(roof245?.pointer===e.pointerId){roof245.axis=0;roof245.pointer=null}
}

// Rooftop hide-and-seek. The roof ledge is the same plane the player stands on.
function drawRoof245(m){
 const {line,box,path}=trafficPen(ctx), t=m.t, focus=roofSpots245[m.goal], duck=m.duck, watch=m.gaze;
 const edge='#172141',snow='#fffdf5',fog='#accff5',amber='#ffd45f';
 const ellipse=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,2*Math.PI);ctx.fill()};
 const colours=['#ffdb61','#65f2db','#ff4d61','#95c4ff','#ff9ecd'];
 ctx.save();ctx.lineJoin=ctx.lineCap='round';
 if(!drawRoof245.back){
  const main=ctx,c=document.createElement('canvas'),chimney=document.createElement('canvas');
  c.width=780;c.height=1360;chimney.width=152;chimney.height=166;
  const bulbs=[];
  let seed=245;
  const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
  try{
   ctx=c.getContext('2d');ctx.scale(2,2);ctx.lineJoin=ctx.lineCap='round';
   const {path,box,line}=trafficPen(ctx);
   rect(0,0,390,680,grad(0,675,'#08112d','#131d46','#172451','#0b1a40'));
   rect(0,0,390,307,grad(0,300,'#050b25','#0d1742','#284f96','#7067ac','#db96ae'));
   for(let j=0;j<132;j++)dot(rnd()*390,rnd()*247,.38+rnd()*.85,'#f9fbffb9');
   for(let i=0;i<2;i++){
    const tint=i?'#55ffc8':'#9683ff';
    for(let j=0;j<130;j++){
     const u=3*j,v=130+21*i+sin(j*.034+i*2)*19+sin(j*.083)*8;
     const a=grad(v-63,98,tint+'00',tint+'28',tint+(rnd()<.5?'4c':'57'),tint+'00');
     rect(u,v-63,3.05,98,a)
    }
   }
   cityGlow(ctx,298,151,65,'#ffe690');dot(298,151,22,'#fffbd8');dot(295,148,18,'#fffde9');
   for(const [x,y,k] of [[311,152,4],[292,138,2],[304,165,1.8]])dot(x,y,k,'#ffe5a577');
   for(let j=0;j<6;j++)at(j*80,216+sin(j*4)*16,.53+.2*rnd(),()=>{summit(0,0,.89)});
   rect(0,194,390,106,grad(194,106,'#26397400','#203d89c4','#143065'));
   for(let j=0;j<74;j++){
    const x=j*5.5,y=255+sin(j/8)*6,h=7+rnd()*18;
    tri('#1b3462',x-6,y+9,x,y-h,x+6,y+9)
   }
   for(let j=0;j<14;j++){
    const x=j*31+4,y=246+sin(j*2.7)*10;
    rect(x-15,y,31,45,'#262952');
    tri('#272349',x-20,y+1,x,y-18,x+20,y+1);
    ribbon('#b9e4ff',3,x-18,y,x,y-17,x+16,y);
    for(let k=-1;k<2;k++){
     rect(x+k*9-2,y+5,4.5,7,rnd()>.29?'#ffc77d':'#5571a7',.8);
     if(k===0)cityGlow(ctx,x,y+7,11,'#ffab55')
    }
   }
   for(let x of [-8,114,275,385])cityPine(ctx,x,293,.55+rnd()*.38);
   // Blue timber, amber windows and striped curtains.
   rect(0,328,390,227,'#0b2547');
   for(let j=0;j<12;j++){
    const y=345+j*16;
    rect(0,y,390,15,grad(y,16,'#415c8e','#2f476d','#263654','#192d4a'),3);
    for(let i=0;i<19;i++)rect(rnd()*390,y+2+rnd()*10,9+22*rnd(),.7,'#13284675');
    for(let x of [115,269])line(x,y,x,y+15,edge,2)
   }
   for(let x of [13,106,281,375]){
    rect(x-5,349,11,174,grad(349,174,'#1b1c40','#614854','#2f2546'),3);
    line(x-3,356,x-3,517,'#a17168',1.3);
    for(let y of [370,482]){rect(x-7,y,15,8,'#2a203b',2);rect(x-6,y,13,2,'#c38550')}
   }
   for(const x of [60,330]){
    cityGlow(ctx,x,440,88,'#d47d3a');
    box(x-39,383,78,105,8,'#723b33',edge,3);box(x-35,387,70,99,6,'#d18b47','#42243b',2);
    box(x-31,391,62,91,5,grad(391,91,'#ff9d50','#ffdf7b','#fff4ae','#ff9952'),edge,2);
    for(let k of [-1,1]){
     const a=x+30*k;
     path([[a,392],[a-18*k,392],[a-14*k,417,a-6*k,426],[a-16*k,448,a-13*k,480],[a,480]],'#b73d44');
     line(a-4*k,428,a-11*k,425,'#ffd06b',2);
     line(a-5*k,450,a-7*k,480,'#e95b46',2);
    }
    for(let j=-1;j<2;j++){
     const a=x+15*j,h=17-6*Math.abs(j);
     rect(a-3,479-h,6,h,'#ffefcb',1);dot(a,476-h,2.6,white)
    }
    rect(x-2.5,390,5,93,'#633434');rect(x-30,426,60,5,'#703635');
    line(x-2,391,x-2,478,'#a65735',1.3);
    rect(x-43,482,86,10,'#402941',3);rect(x-41,477,82,8,fog,4);
    for(let j=-4;j<=4;j++)ellipse(x+8*j,478,10,3+rnd()*3,white);
    rect(x-45,378,90,9,'#42213e',4);rect(x-43,378,86,3,'#af633f',2);
    for(let j=-4;j<=4;j++){ellipse(x+8*j,378,10,3+rnd()*3,white);dot(x+8*j,388+(4-Math.abs(j))*2,3.5,'#15534c')}
    star(x,396,7,'#ffe079')
   }
   for(let i=0;i<2;i++){
    const x=i?238:137;
    line(x,355,x,391,'#1c1833',2.2);cityGlow(ctx,x,394,30,'#ff9843');
    box(x-7,391,14,18,3,grad(391,18,'#ec6641','#ffed81','#ff9942'),edge,2);
    tri(edge,x-10,392,x,384,x+10,392);ribbon(edge,1.5,x,392,x,407);dot(x,410,2.6,amber)
   }
   for(let i=0;i<2;i++){
    const y=505+i*13;
    rect(0,y,390,80,grad(y,66,i?'#fffaf7':'#91bae6','#a5cafa','#6283bc'));
    for(let j=0;j<15;j++)ellipse(j*31,y,25,3+rnd()*9,i?white:'#91bae6');
   }
   for(let a of [-1,1])at(a===-1?35:355,534,.85,()=>{
    parcel(-16,0,1.17,'#ce3545');parcel(18,0,.86,'#128a77');parcel(-8,9,.65,'#486ed4')
   });
   rect(0,542,390,138,grad(542,80,'#12386100','#142344','#101e40'));
   // Roof snowpack, blue glazed tiles, heavy cornice and dangling icicles.
   rect(0,285,390,50,grad(285,50,'#9eeaff','#ecfaff','#8bb9e9','#225486'));
   for(let y of [305,318])for(let j=0;j<16;j++){
    const x=j*29-(y===305?14:0);
    box(x-1,y,29,17,5,grad(y,15,'#314a86','#536da4','#2e4472'),edge,1.2);
    line(x+4,y+3,x+18,y+3,'#81afe1',1)
   }
   for(let j=0;j<35;j++)ellipse(j*12,286,15,3+rnd()*3,white);
   rect(0,286,390,22,grad(286,22,'#ffffff','#d7eaff','#9dc9f9'));
   for(let j=0;j<35;j++)ellipse(j*12,305,12,2+rnd()*3,'#b7d9ff');
   rect(0,333,390,15,'#192444');rect(0,334,390,8,'#563456');rect(0,334,390,2,'#a66f68');
   for(let j=0;j<42;j++){
    const x=rnd()*390,h=8+rnd()*16;
    tri(grad(343,h,'#b1e1ff','#a7dcff99'),x-4,344,x+4,344,x,344+h);
    line(x,345,x-.5,344+h*.7,white,1)
   }
   for(let j=0;j<38;j++)ellipse(j*11,334,11,2+rnd()*4,white);
   for(let j=0;j<=78;j++){
    const x=j*5,y=343+17*Math.abs(sin(Math.PI*x/97.5));
    dot(x,y,4.5,'#0b3646');dot(x,y-1.5,2.5,'#146757');
    if(j%3===0){const c=colours[(j/3)%5];rect(x-1.5,y+2,3,5,edge,1);bulbs.push([x,y+9,c]);cityGlow(ctx,x,y+8,10,c)}
   }
   ctx=chimney.getContext('2d');ctx.scale(2,2);ctx.translate(38,75);
   ctx.lineJoin=ctx.lineCap='round';
   const pen=trafficPen(ctx);
   pen.box(-27,-56,54,59,3,'#52263f',edge,2);
   for(let j=0;j<6;j++){
    const y=-54+j*9;
    for(let k=-1;k<4;k++){
     const x=-26+k*18+(j%2)*9,X=Math.max(-26,x),w=Math.min(26,x+17)-X;
     if(w<=0)continue;
     rect(X,y,w,8,grad(y,8,'#ef9671',rnd()>.5?'#bc5044':'#ac4b4b','#933943'),1.3)
    }
   }
   rect(11,-55,15,56,'#39234466');pen.line(11,-55,11,0,'#f7a4737a',1.6);
   pen.box(-31,-60,62,12,2,grad(-60,12,'#e4985f','#9d4834','#552536'),edge,1.5);
   rect(-33,-64,66,9,'#a0caf0',4);rect(-33,-65,66,7,white,4);
   for(let j=-3;j<=3;j++)ellipse(j*8,-64,9,2+rnd()*3.6,white);
   for(let k of [-26,-21,19,26])rect(k,-61,4,5+rnd()*11,fog,2);
   for(let j=-3;j<=3;j++){ellipse(j*8,1,10,4,fog);ellipse(j*8,-1,10,4,white)}
  }finally{ctx=main}
  drawRoof245.back=c;drawRoof245.front=chimney;drawRoof245.lights=bulbs
 }
 ctx.drawImage(drawRoof245.back,0,0,390,680);
 for(let i=0;i<19;i++)star((i*137+19)%390,117+i*47%81,1.25+1.25*sin(t*3+i),white);
 for(let i=0;i<58;i++)dot((i*151+12*sin(t+i)+390)%390,105+(t*(15+i%26)+i*83)%190,.6+i%3*.41,'#eeffffc0');
 for(const [x,y,c] of drawRoof245.lights){
  const z=.5+.5*sin(t*4+x*.053);dot(x,y,2.7+z,c);dot(x-.7,y-.7,.7+z,white)
 }
 const vx=195+41*sin(t*.72),vy=540,dir=m.dir;
 if(watch>.025){
  const eye=vx+dir*15,scan=focus+cos(t*5)*61;
  ctx.save();ctx.globalAlpha*=watch;
  tri(grad(169,265,'#fff8a905','#ffec7e85','#ffffb8a1'),eye,427,scan-58,169,scan+58,169);
  ellipse(scan,287,47,6,'#fff89e9f');ctx.restore()
 }
 // A crouch drops Pedya behind the brickwork, never through the roof.
 const hidden=roofSpots245.findIndex(x=>Math.abs(m.x-x)<=18&&duck>.29);
 function chimney(x,i){
  ctx.drawImage(drawRoof245.front,x-38,227,76,83);
  if(i!==m.goal)return;
  ctx.save();
  ctx.strokeStyle=amber;ctx.lineWidth=2.5;
  ctx.beginPath();ctx.roundRect(x-33,233,66,73,7);ctx.stroke();
  cityGlow(ctx,x,273,24,'#ffb13c');dot(x,273,13,edge);dot(x,273,11,amber);dot(x,273,9,'#9c4423');star(x,273,8,'#fff485');
  ctx.restore()
 }
 for(let i=0;i<4;i++){
  const x=roofSpots245[i];
  ellipse(x+3,304,38,5,'#456ea768');
  for(let j=0;j<6;j++){
   const u=(t*.51+j/6+i*.347)%1;
   dot(x+5+u*19+3*sin(u*6+i),235-u*49,3.5+8*u,'rgba(239,251,255,'+.31*(1-u)+')')
  }
  if(i!==hidden)chimney(x,i)
 }
 ellipse(m.x,298,23,4,'#21467969');
 if(m.run)for(let j=0;j<8;j++){
  const u=(t*3+j/8)%1;dot(m.x-m.face*(8+u*34),297-u*16*(1-u)*3,2.4-1.8*u,white)
 }
 at(m.x,298,1,()=>{
  ctx.scale(m.face,1);
  actor(false,0,0,93-duck*42,m.run&&duck<.1,true,duck>.42?4:0)
 });
 if(hidden>=0)chimney(roofSpots245[hidden],hidden);
 const marker=154+sin(t*(m.phase==='warn'?11:4))*4;
 at(focus,marker,1,()=>{
  cityGlow(ctx,0,0,25,'#ffd02e');
  path([[-16,-2],[-8,-2],[-8,-14],[8,-14],[8,-2],[16,-2],[0,13],[-16,-2]],grad(-14,27,'#ffff9f','#ffd42a','#f88317'),'#552048',2.5);
  ribbon('#fffed7',2,-5,-7,-5,-11,4,-11)
 });
 // Velos turns on his feet. His far arm bends at the elbow and the palm
 // travels to the lower edge of his hat, just above the eyebrows.
 ellipse(vx,vy-3,55,8,'#21366b59');
 at(vx,vy,1,()=>{
  ctx.scale(dir,1);
  ctx.rotate(-.09*watch);
  actor(true,0,0,146);
  if(watch>.025){
   const a=smooth(watch),ink='#361d30';
   const x=23+9*a,y=-66-54*a+1.4*sin(clock*3+1),ex=23+20*a,ey=-68-17*a;
   ctx.save();ctx.globalAlpha*=cl(watch*4);
   const color=typeof velosColors245==='undefined'?[215,25,63]:velosColors245[velosChoice245()];
   const tint=(factor,add=0)=>'rgb('+color.map(c=>Math.min(255,Math.round(c*factor+add))).join(',')+')';
   for(const [w,c] of [[21,ink],[17,tint(.7)],[14,tint(1.05,6)]])ribbon(c,w,21,-68,26,-66,ex,ey,x,y);
   ribbon(tint(.85,79),2.4,ex+4,ey-3,x+4,y);
   const theta=Math.atan2(y-ey,x-ex)+Math.PI/2;
   at(x,y,1,()=>{
    ctx.rotate(theta);
    box(-10,-1,20,9,3,'#fff5de',ink,1.5);ribbon('#c5cfe6',2,-7,6,7,6)
   });
   at(x,y,1,()=>{
    ctx.rotate(.12+1.48*(1-a));
    path([[3,1],[7,-2,4,-8],[-2,-13,-11,-12],[-24,-10],[-30,-9,-30,-6],[-30,-4,-27,-3],[-16,-4],[-20,-2,-17,0],[-9,0],[-3,5,3,1]],grad(-13,16,'#ffd494','#ffa353','#df6838'),ink,1.65);
    path([[-26,-3],[-11,-6,-8,-4]],null,'#b4552b',1.3);
    ribbon('#ffe7ab',1.6,-24,-8,-11,-10,-4,-9)
   });
   ctx.restore()
  }
 });
 for(let j=0;j<29;j++){
  const y=110+(t*(23+j%9*3)+j*157)%449;
  dot((j*153+399+sin(t+j)*13)%407,y,1+j%4*.41,'#ffffff88')
 }
 ctx.restore()
}

function stickers245(hp){
 return [0,1,2,3,4].map(i=>'<svg aria-hidden="true" class="heart245'+(hp<=i?' lost245':'')+'" viewBox="0 0 36 34"><path d="M18 30C14 27 2 19 2 11 2 1 13-1 18 7 24-1 34 2 34 11 34 19 23 27 18 30Z" fill="#ef3458" stroke="#fffbef" stroke-width="2.2" stroke-linejoin="round"/><path fill="#b21246" d="M6 17Q16 26 32 12Q31 18 18 28Q9 21 6 17"/><path d="M7 12Q7 6 13 8" stroke="white" stroke-width="3" stroke-linecap="round" fill="none"/></svg>').join('')
}
// Winter catalogue history is cumulative. Equipment, permanent unlocks and stock
// already present in older saves count even if the user later consumes or unequips them.
const log247=save.log247??={};
log247.mini??=[0,0];log247.perfect??=[false,false];
log247.treats??=treats.map((_,i)=>!!save.stock[i]);
log247.packs??=[false,false,false];
log247.high??=0;log247.low??=0;
const count247=xs=>xs.filter(Boolean).length;
const stageWins247=()=>save.log240.wins;
const lastStage247=50;
const unlocked247=()=>Math.min(lastStage247,Math.max(save.stage,1,...stageWins247().map(n=>n+1)));
if(!log247.expanded){
 if(save.stage===1&&stageWins247().includes(11))save.stage=12;
 log247.expanded=true
}
function catalogue247(){
 const rows=[
  ['Вещи',Object.keys(tiers).map(k=>save.own.includes(+k))],
  ['Товары',log247.treats],
  ['Паки',[...log247.packs,save.pack]],
  ['Скины',skins.map((_,i)=>save.pack||save.own.includes(i+10))]
 ];
 const flags=rows.flatMap(row=>row[1]);
 return {rows,got:count247(flags),total:flags.length}
}
const peaks247={12:'Снежный барон',25:'Капитан Морж',50:'Ледяной дракон'};
function chapter247(n){return ['Снежная долина','Замок барона','Ледяная бухта','Полярная ночь','Вершина дракона'][Math.floor((n-1)/10)]}
function goals247(shop){
 const l=log247,w=n=>Number(stageWins247().includes(n));
 const rows=[
  ['baron','Снежный барон','Победи барона на этапе 12',w(12),1,15000,'boss'],
  ['captain','Капитан Морж','Выиграй бой на этапе 25',w(25),1,25000,'boss'],
  ['summit','За облаками','Пройди этап 40',w(40),1,40000,'boss'],
  ['dragon','Ледяной дракон','Победи дракона на этапе 50',w(50),1,100000,'boss'],
  ['duck','Ниже льда','Присядь под пятью ледяными дисками',l.high,5,1500,'boss'],
  ['jump','Выше снега','Перепрыгни пять красных снежков',l.low,5,1500,'boss'],
  ['gifts','Лови подарки','Выиграй в «Лови подарки»',l.mini[0],1,2000,'mini'],
  ['perfectGifts','Ни одной потери','Поймай все 12 подарков и избегай угля',+l.perfect[0],1,5000,'mini'],
  ['beat','Ледяной ритм','Выиграй в «Ледяной ритм»',l.mini[1],1,2000,'mini'],
  ['perfectBeat','Точно в такт','Попади в цель 12 раз без промаха',+l.perfect[1],1,5000,'mini'],
  ['shop','Всё куплено','Собери всё в четырёх отделах зимнего магазина',shop.got,shop.total,50000,'shop'],
  ['secret','Тень дракона','Победи Ледяного дракона на этапе 50 без единого попадания, даже по щиту',Number(!!l.secret),1,250000,'secret']
 ]
 if(save.winterGift49)for(const row of rows)row[3]=Math.max(row[3]||0,row[4]);
 return rows
}
function season247(){
 const shop=catalogue247(),goals=goals247(shop);
 const got=medals240().filter(([, ,v,t])=>v>=t).length+roofMedals246.filter(m=>save.paid242[m.id]).length+goals.filter(([id])=>save.paid242[id]).length;
 const total=rewards242.length+roofMedals246.length+goals.length;
 return {shop,goals,got,total}
}
function syncWinter247(){
 const {got,total,shop}=season247();
 return window.winterMedal247?.(got,total,shop.got,shop.total)
}
function winMini247(index,perfect){
 log247.mini[index]++;
 if(perfect)log247.perfect[index]=true;
 persist();return rewardText242()
}
function bonusCard247([id,name,desc,v,t,prize,type]){
 const earned=!!save.paid242[id],secret=type==='secret'&&!earned;
 const icon={boss:'✦',mini:'◆',shop:'★',secret:'?'}[type];
 return '<li class="goal247 '+type+' '+(earned?'done247':'')+'"><i aria-hidden="true">'+(earned?'✓':icon)+'</i><div><b>'+(secret?'Секретное достижение':name)+'</b><small>'+(secret?'Подсказка — на вершине дракон должен промахнуться каждый раз. Щит не поможет.':desc)+'</small><em>'+(earned?'✓ Получено ':'')+'+'+num(prize)+' ❄</em></div><strong>'+(secret?'?':Math.min(v,t)+' / '+t)+'</strong></li>'
}
function awardPanel247({shop,goals,got,total}){
 const full=got===total&&(save.winterGift49||shop.got===shop.total);
 const parts=shop.rows.map(([name,flags])=>'<span>'+name+' <b>'+count247(flags)+' / '+flags.length+'</b></span>').join('');
 const missing=bundles240.filter((_,i)=>!shop.rows[2][1][i]).map(([name])=>name).concat(treats.filter((_,i)=>!log247.treats[i]).map(([name])=>name));
 const group=(title,kind,action,id)=>'<h3>'+title+(action?button(action,id):'')+'</h3><ul>'+goals.filter(g=>g[6]===kind).map(bonusCard247).join('')+'</ul>';
 return '<div class="goals247"><div class="champ247"><b>'+(full?'Ивент пройден!':'Хозяин зимы')+'</b><p>'+(full?'Медаль открыта в обычной игре.':'Открой все зимние достижения и собери весь магазин, чтобы получить медаль в обычной игре.')+'</p><div><strong>Медали '+got+' / '+total+'</strong><strong>Покупки '+shop.got+' / '+shop.total+'</strong></div><progress value="'+(got+shop.got)+'" max="'+(total+shop.total)+'" aria-label="Ивент"></progress></div>'+
 group('Боссы и атаки','boss','Этапы','map247')+group('Мини-игры','mini','Играть','minis247')+
 group('Зимний магазин','shop','В магазин','store')+
 '<div class="ledger247">'+parts+'<p>Каждый вид нужен один раз. Содержимое купленного пака тоже идёт в зачёт. Улучшения не нужны.</p>'+(missing.length?'<p>Ещё нужны — '+missing.join(', ')+'.</p>':'')+'</div>'+
 group('Секрет','secret')+'</div>'
}
function map247(){
 const top=unlocked247();
 let tiles='';
 for(let i=1;i<=lastStage247;i++){
  const done=stageWins247().includes(i),locked=i>top;
  if(i%10===1)tiles+='<h4>'+chapter247(i)+'<span>'+i+' – '+(i+9)+'</span></h4>';
  tiles+='<button data-id="level247-'+i+'" '+(locked?'disabled ':'')+'class="'+(done?'cleared247 ':'')+(i===save.stage?'current247 ':'')+(peaks247[i]?'peak247':'')+'" aria-label="Этап '+i+(peaks247[i]?' · '+peaks247[i]:'')+(done?', пройден':locked?', закрыт':', открыт')+'">'+i+'<small>'+(done?'✓':locked?'•':'▶')+'</small></button>'
 }
 ui('store','<header class="panel-top">'+button('‹ Назад','home','panel-back')+'<h2>Этапы · '+stageWins247().length+' / 50</h2></header><div class="map247">'+(save.winterGift49?'<div class="relic253">Все 33 зимние медали открыты</div>'+button('Играть · Этап 50 · Ледяной дракон','level247-50','hot'):'')+'<h3>'+chapter247(save.stage)+'</h3><p>Выбери открытый этап. Золотые отметки — новые боссы.</p><div class="grid247">'+tiles+'</div><div class="line247">12 · Снежный барон<br>25 · Капитан Морж<br>50 · Ледяной дракон</div>'+button('Тренировка с боссами','bossPractice247')+'</div>')
}
function practiceMenu247(){
 ui('store','<header class="panel-top">'+button('‹ Назад','home','panel-back')+'<h2>Тренировка</h2></header><div class="map247"><h3>Бой с боссом</h3><p>Красный снежок перепрыгивай. Под голубым диском присядь. Когда щит упадёт, удерживай «Удар».</p><p>Здесь не тратятся запасы и не выдаются награды.</p>'+Object.entries(peaks247).map(([n,name])=>button(n+' · '+name,'spar247-'+n)).join('')+'</div>')
}

const widths247={ski:23,board:25,snow:16,ice:21,gift:25,fence:25,drum:21,puck:21,timber:25,tube:29,groomer:33,penguin:20,roller:21};
const width247=o=>widths247[o.kind]||18;
const runSpeed247=r=>(r.fast>r.t?225:162)+Math.min(r.n*4,42)+Math.max(0,r.n-11)*1.12;
const squatting247=r=>r.duck247&&r.y<=0;
function duck247(down){
 const r=R;
 if(state!=='run'||!r||r.down)return;
 r.duck247=down;
 const b=U.querySelector?.('[data-id="duck247"]');
 if(b)b.setAttribute('aria-pressed',String(down))
}
function jump247(){
 if(R.down||R.fly>R.t)return;
 duck247(false);
 if(R.j<((has(8)&&R.t<power(8))?2:1)){R.j++;R.v=550;R.onTop247=null}
}
function pickBoss247(n){
 if(n===50)return 14;
 if(n===25||n>25&&n%4===1)return 13;
 if(n===12||n>12&&n%4===0)return 12;
 return 1+(n-1)%11
}
function guard247(r){
 r.guard247=r.guardMax247=2+Number(r.n>12)+Number(r.n>32)+Number(r.n>=47);
 r.volley247=0;r.open247=0;r.enemy=0;
}
function startBoss247(r){
 r.boss=r.max;r.list=r.list.filter(o=>o.flake);r.onTop247=null;
 r.damage247=0;r.cycle247=0;guard247(r)
}
function phase247(r){
 if(r.open247>0)return 'open';
 if(r.cast247)return r.cast247.high?'high':'low';
 return 'guard'
}
function fightStep247(r,dt){
 if(r.ice>0)return;
 if(r.open247>0){
  r.open247-=dt;
  if(r.open247<=0){r.cycle247++;guard247(r)}
  return
 }
 if(r.list.some(o=>o.ball))return;
 const k=(r.n-1)/49;
 if(!r.cast247){
  if((r.enemy-=dt)>0)return;
  const v=r.volley247++;
  // Every sequence starts with opposite throws. Later bosses can repeat or reverse.
  const first=(r.cycle247+(r.n>=12?r.n:0))%2===0;
  const high=v===0?first:v===1?!first:r.n<21?v%2===0:Math.random()<.5;
  r.cast247={high,left:.79-k*.43+(r.n>25&&v%3===2?.22:0)};
 }else if((r.cast247.left-=dt)<=0){
  const {high}=r.cast247;
  r.list.push({x:258,y:high?82:19,ball:true,high,speed:186+k*97});
  r.cast247=null;r.enemy=.15-.08*k
 }
}
function dodge247(r,o){
 if(!r.guard247)return;
 if(!r.training247&&(!o.high||squatting247(r))){
  const k=o.high?'high':'low';
  if(log247[k]<5){
   log247[k]++;
   persist();if(news242){r.toast=rewardText242();r.until=r.t+1.5}
  }
 }
 if(!--r.guard247){
  r.open247=2.7-r.n*.014;r.cast247=null;
  spray(265,349,gold)
 }
}
function bossTip247(r){
 const o=r.list.find(o=>o.ball)||r.cast247;
 if(r.open247>0)return 'Щит разбит! Удерживай «Удар»';
 if(!o)return 'Уклонись, чтобы разбить щит босса';
 if(o.high)return squatting247(r)?'Не вставай, пока диск не пролетит!':'Голубой диск · Присядь!';
 return o.ball?'Красный снежок · Прыгай!':'Снежок · Жди броска'
}
function drawFight247(r,y){
 const id=pickBoss247(r.n),p=phase247(r),special=({12:peaks247[12],13:peaks247[25],14:peaks247[50]})[id];
 const tone=r.open247>0?mint:r.cast247?.high?ice:'#ffb2a4';
 rect(10,179,370,29,'#061936e8',10);
 txt(special||'Крокозябра №'+r.n,106,198,15,white);
 txt(r.training247?'Тренировка':num(prize(r.n))+' ❄',290,198,14,gold);
 if(r.guard247){
  ctx.save();ctx.beginPath();ctx.ellipse(300,y,83,85,0,0,7);
  ctx.strokeStyle='#a1edffce';ctx.lineWidth=2;ctx.fillStyle='#b9f4ff30';ctx.fill();ctx.stroke();ctx.restore()
 }
 if(id>=12)drawBoss247(id,300,y,r.t,p);
 else{drawDragon21(ctx,{x:300,y,type:id-1,phase:1,shield:0});hat(301,y-56,1)}
 const bolt=r.cast247||r.list.find(o=>o.ball);
 const label=r.open247>0?'УДАР  ×3   '+Math.ceil(r.open247)+' с':bolt?(bolt.high?'↓  ПРИСЕСТЬ':bolt.ball?'↑  ПРЫЖОК':'БРОСОК НИЗОМ'):'ЩИТ БОССА';
 const c=r.open247>0?mint:bolt?.high?ice:tone;
 rect(14,220,175,35,'#082043ec',11);txt(label,101,243,17,c);
 if(r.guard247){
  rect(223,218,153,33,'#0a2545e8',11);txt('Щит  '+r.guard247,300,240,16,ice);
  if(r.cast247){
   const by=442-(r.cast247.high?82:19);
   for(let x=112;x<246;x+=13)rect(x,by-1,7,2,r.cast247.high?'#1c81b3':red);
   at(256,by,.85,()=>drawBolt247(r.cast247.high,r.t))
  }
 }
}
function wonBoss247(r){
 if(r.training247){practiceResult247(true);return}
 const amount=Math.round(prize(r.n)*(r.snacks[2]?1.25:1));
 adventTick2026('bosses');
 if(r.damage247===0)adventTick2026('perfect',r.n);
 if(!stageWins247().includes(r.n))stageWins247().push(r.n);
 if(r.n===lastStage247&&r.damage247===0)log247.secret=true;
 save.cash+=amount;
 save.stage=r.n===lastStage247?lastStage247:Math.max(r.n+1,unlocked247());
 applause=clock;
 if(r.lane248){laneWin248(r);return}
 home('Победа! +'+num(amount)+' ❄')
}
function practiceResult247(won){
 ui('store','<div class="map247"><h3>'+(won?'Победа!':'Попробуй ещё!')+'</h3><p>Тренировка завершена. Запасы и награды не изменились.</p>'+button('Повторить','spar247-'+R.n)+button('Другой босс','bossPractice247')+button('В меню','home')+'</div>')
}
function hitBolt247(r,o){
 // Projectiles have real width and height. Ignore scarf, antlers, hat and snow trails.
 const height=squatting247(r)?52:r.y>0?76:87;
 const cy=o.y+4;
 const dx=Math.max(0,Math.abs(o.x-110)-12),dy=Math.max(0,cy-(r.y+height),r.y+5-cy);
 return dx*dx+dy*dy<14*14
}
function collisions247(r,prev,dt,speed){
 r.onTop247=null;
 for(const o of r.list){
  const before=o.x;
  o.x-=dt*(o.ball?o.speed||195:speed+(o.extra||0));
  if(o.flake){
   if(has(3)||has(1001)){if(o.x<250){o.y+=(r.y+45-o.y)*dt*10;o.x-=dt*75}}
   if(Math.abs(o.x-110)<29&&Math.abs(o.y-r.y-44)<50){
    spray(o.x,442-o.y,gold);o.x=-90;
    const amount=flakes(r.twice>r.t?power(6):1,has);
    save.log240.flakes++;if(!r.training247)adventTick2026('flakes');save.cash+=amount;persist();r.toast='+'+num(amount)+' ❄'+(news242?'  ·  '+rewardText242():'');r.until=r.t+1.6
   }
   continue
  }
  if(o.ball){
   if(hitBolt247(r,o)){
    spray(o.x,442-o.y,r.shield?ice:red);o.x=-90;r.damage247++;
    if(r.inv<=0){
     r.inv=.96;
     if(r.guard248){r.guard248=false;r.toast='Корона защитила!';r.until=r.t+1.6}else if(r.shield)absorb259(r);else if(!--r.hp){
      if(r.training247)practiceResult247(false);
      else{persist();ui('home','<div class="iceStack"><strong>Попробуй ещё! Этап '+r.n+'</strong>'+button('Ещё раз','run','hot')+button('Назад','home')+'</div>')}
      return true
     }
    }
   }else if(o.x<83){dodge247(r,o);o.x=-90}
   continue
  }
  const hw=width247(o),h=o.height||39;
  if(o.x-hw>122||before+hw<=98)continue;
  // Resolve a descending foot crossing as a landing before checking the side.
  if(prev>=h-.5&&r.y<=h&&r.v<=0&&o.x+hw>98){
   r.y=h;r.v=0;r.j=0;r.onTop247=o;continue
  }
  if(r.y>=h-2||o.x+hw<=98)continue;
  if(r.shield){absorb259(r);spray(o.x,442-o.y,ice);o.x=-90;continue}
  o.x=122+hw;r.down={t:0,up:0,rise:false,obs:o};
  r.held=r.duck247=false;r.tap=r.y=r.v=r.j=0;
  controls();return true
 }
 return false
}

// Winter challengers. Origin at the torso, facing the player on the left.
function drawBoss247(n,x,y,t,phase){
 const {path,line,box}=trafficPen(ctx),k='#211e3c',cream='#fff3c9',sun='#ffbd34',shine='#fff',blue='#366def';
 const high=phase==='high',low=phase==='low',cast=high||low,open=phase==='open';
 const sway=sin(t*3.6+n),breath=cos(t*3.6+n),tilt=open?.16*sin(t*8):high?.12:low?-.1:.03*sway;
 const aim=high?-6:low?6:open?3:0,glow=high?'#7af9ff':'#ff7651';
 const blink=open||cos(t*2.3+n)>.991;
 const p=(a,c,s=k,w=2.4)=>path(a,c,s,w),l=(a,c=k,w=2.5)=>path(a,null,c,w);
 function oval(a,b,w,h,c,border=k,bw=2.4,angle=0){
  ctx.beginPath();ctx.ellipse(a,b,w,h,angle,0,Math.PI*2);
  if(c){ctx.fillStyle=c;ctx.fill()}
  if(border){ctx.lineWidth=bw;ctx.strokeStyle=border;ctx.stroke()}
 }
 function eye(a,b,z=1,iris='#7ec8ff'){
  at(a,b,z,()=>{
   if(blink){l([[-6,1],[0,-4,6,1]],k,3.5);return}
   oval(0,0,7,9,'white',k,1.7);
   oval(-2,aim*.36,4.7,6.7,iris,k,1.4);
   oval(-3,aim*.36,2.9,4.9,k,null);dot(-4,aim*.36-3.1,1.85,shine);
   l(a<-16?[[-7,-13-breath],[-2,-12,7,-8+(cast?1:0)]]:[[-9,-10+(cast?2:0)],[-3,-8,8,-13-breath*2]],k,3.8)
  })
 }
 function gem(a,b,r,c=sun){
  at(a,b,r,()=>{
   p([[0,-1],[.73,-.16],[.5,.55],[0,1],[-.67,.37],[-.73,-.24]],c,k,.19);
   tri('#ffffffb5',0,-.92,-.61,-.21,0,.03);tri('#35188459',0,.91,0,.06,.62,-.12)
  })
 }
 at(x,y,1,()=>{
  ctx.lineJoin=ctx.lineCap='round';
  oval(3,74+2*sway,52,6,'#21386455',null);
  if(n===12){
   const snowy=()=>grad(-36,74,'#fff','#e5faff','#80c7ee','#6793d9');
   const red=()=>grad(-15,30,'#ff8464','#eb2d43','#a11543');
   // Birch arms, leather mittens and ribbed cuffs.
   function branch(f){
    at(34*f,16+sway,1,()=>{
     ctx.scale(f,1);ctx.rotate((f<0?aim*.09:.06*sway)+(open?.52:0));
     l([[-12,8],[13,-4],[19,-17]],k,8);l([[-12,8],[13,-4],[19,-17]],'#a65232',4);
     at(21,-23,1,()=>{
      ctx.rotate(.19+.06*breath);
      p([[-9,10],[-19,0,-17,-6,-10,-3],[-10,-24,15,-20,11,1],[10,10],[3,15,-9,10]],red());
      l([[-6,-7],[-3,-13,3,-11]],'#ffa69b',2.2);
      box(-11,7,23,8,3,sun,k,2);line(-6,10,4,10,cream,1.6)
     })
    })
   }
   branch(-1);branch(1);
   at(3,34,1,()=>{
    ctx.scale(1-.015*breath,1+.02*breath);
    oval(0,0,46,39,snowy(),k,3);
    p([[-42,9],[-13,39,44,-3],[37,42,-28,56,-42,9]],'#5085d355',null);
    for(let i=0;i<3;i++){const a=-14+2*i*i,b=-9+16*i;oval(a,b,5.3,5.5,k,'#82a2c4',1);dot(a-1.5,b-2,1.6,shine)}
   });
   at(-4,3+sway,1,()=>{
    const d=5*sin(t*4);
    p([[32,-7],[43,-19,54,-1,70,-11+d],[67,0+d],[73,6+d],[53,14+d,48,0,30,10]],red());
    l([[55,-7+d*.45],[54,3+d*.4]],sun,4);
    for(let i=0;i<3;i++)line(69,i*4-7+d,76,i*4-8+d,red(),2);
    at(-3,-24,1,()=>{
     ctx.rotate(tilt);
     oval(0,0,38,33,snowy(),k,3);
     oval(-30,9,5,3,'#ffa9ad',null);oval(16,9,7,3,'#ffa9ad',null);
     eye(-24,-3,.89);eye(4,-3,1.08);
     for(let i=-2;i<3;i++)dot(-10+i*6,19-i*i*(open?-.55:1.15),2.2,k);
     p([[-12,1],[-51,7+aim, -53,14+aim,-14,12],[-6,11,-6,3,-12,1]],'#ff7d19',k,2);
     line(-32,7+aim*.6,-15,4,cream,1.6);
     line(-20,6,-19,11,'#bc4921',1.5);
     at(0,-23,1,()=>{
      ctx.rotate(.09);
      p([[-25,-2],[-30,-28],[-22,-34,18,-35,27,-29],[23,-1]],grad(-32,32,'#43486a','#171c36'),k,2.8);
      p([[-27,-16],[3,-19,24,-13],[24,-3],[-25,-4]],'#d92b46',k,1.6);
      oval(0,0,40,6,'#37436c');l([[-32,-1],[-16,-6,13,-4]],'#8dbee8',1.4);
      p([[-29,-27],[-30,-34,-19,-34],[-18,-41,2,-39,6,-34],[15,-37,28,-34,28,-28],[6,-30,0,-25],[-8,-18,-9,-31,-17,-27],[-24,-24,-29,-27]],'#f0ffff',k,1.9);
      gem(12,-10,7);p([[16,-15],[19,-25,25,-27],[27,-21],[32,-20],[28,-14,16,-15]],'#23bd84',k,1.5);
      dot(18,-13,3,'#ff3a62')
     })
    });
    p([[-32,-2],[-16,5,16,3,35,-6],[45,-2,41,9,34,12],[10,21,-17,20,-34,13],[-42,11,-41,-4,-32,-2]],red());
    for(let i=-28;i<=19;i+=14)l([[i,4-i*i*.005],[i+3,15-i*i*.004]],sun,3);
    gem(30,6,9)
   })
  }else if(n===13){
   const fur=()=>grad(-30,67,'#c6724a','#914532','#5b2a30');
   const coat=()=>grad(-10,78,'#2d68ab','#21376e','#132449');
   for(const f of [-1,1]){
    at(f*21,64+2*sin(t*5+f),1,()=>{
     ctx.scale(f,1);ctx.rotate(.16*f*sway);
     p([[-14,0],[2,-16,31,-3,31,8],[24,7,21,10],[6,14,-15,11,-14,0]],fur());
     for(let j=0;j<2;j++)l([[10+j*6,2],[15+j*6,7]],'#552831',1.7)
    })
   }
   at(4,breath*2,1,()=>{
    oval(0,25,48,41,coat(),k,3);
    for(let f of [-1,1])at(39*f,14,1,()=>{
     ctx.scale(f,1);ctx.rotate(f<0?aim*.12+.4:open?.6:-.02+.12*breath);
     p([[-6,0],[12,-18,32,25,17,38],[7,45,-16,10,-6,0]],fur());
     for(let j=0;j<2;j++)l([[12+j*5,24],[14+j*4,33]],'#592332',1.7);
     box(-11,-5,29,12,4,sun,k,2);
     for(let i=-8;i<18;i+=5)line(i,3,i,10,'#ed8d24',2);
     l([[-8,-1],[12,-1]],cream,2)
    });
    p([[-34,10],[-13,16],[15,9],[-6,43]],cream);
    for(let i=0;i<3;i++)line(-22+i*5,22+i*6,4-i*3,20+i*6,blue,3);
    p([[-37,12],[-26,35],[-30,38],[-6,51],[-29,13]],'#3a75b8',k,2);
    p([[24,7],[15,32],[19,36],[-6,51],[14,12]],'#3a75b8',k,2);
    for(let f of [-1,1])for(let j=0;j<2;j++){const a=-5+f*21,b=44+11*j;oval(a,b,3.7,3.7,sun,k,1.4);dot(a-1,b-1,1.2,cream)}
    gem(31,23,7);
    at(-9,-14,1,()=>{
     ctx.rotate(tilt);
     oval(0,2,43,35,fur(),k,3);
     at(0,-21,1,()=>{
      p([[-30,0],[-41,-4,-40,-16,-23,-21],[-6,-34,25,-28,34,-16],[46,-8,38,0,27,3]],grad(-29,30,'#fff','#bfe8ff'),k,3);
      p([[-30,-7],[2,-13,30,-6],[27,3],[-31,4]],'#1c3870');
      p([[-30,-2],[-52,6,-46,11,-28,10],[-13,10,6,5,24,2],[6,-4,-12,-4,-30,-2]],'#162746',k,2);
      l([[-37,5],[-26,1,-4,1]],sun,2);
      oval(0,-13,10,10,'#213052',sun,1.5);oval(0,-18,2.2,2.2,null,sun,1.6);
      l([[0,-16],[0,-7]],sun,1.8);l([[-6,-12],[0,-2,6,-12]],sun,2);line(-3,-14,3,-14,sun,1.6)
     });
     eye(-26,-3,.81,'#57ded6');eye(7,-3,1,'#57ded6');
     for(let f of [-1,1]){
      at(-10+f*16,16,1,()=>{
       ctx.scale(f,1);ctx.rotate(breath*.045);
       p([[-6,0],[8,1],[11,16,3,26,-4,31],[-2,20,-5,10,-6,0]],grad(0,28,'#ebc593',cream,shine),k,2.4)
      });
     }
     at(-11,12+1.1*sin(t*7),1,()=>{
      for(let f of [-1,1])at(0,0,1,()=>{
       ctx.scale(f,1);
       p([[-2,0],[10,-15,23,-10,30,3],[37,9,40,3,41,0],[43,18,25,21,17,14],[9,18,2,11,-2,6]],grad(-10,28,'#fff3ca','#f7c28b','#c67953'),k,2.2);
       for(let j=0;j<3;j++){dot(8+j*5,1+j%2*3,1.35,'#8a4c3c');l([[16+j*3,5+j*3],[26+j*3,4+j*3,40+j*3,8+j*6]],'#844236',1.35)}
      });
      oval(0,-5,11,6,'#361f33',k,2);oval(-3,-7,5,1.6,'#be8578',null)
     })
    })
   })
  }else{
   const scales=()=>grad(-25,73,'#67f5fb','#2690d3','#4353b1','#443780');
   const icicle=(a,b,dx,dy,w)=>{
    at(a,b,1,()=>{
     ctx.rotate(Math.atan2(dx,-dy));let len=Math.hypot(dx,dy);
     p([[-w,0],[-w*.7,-len*.55],[0,-len],[w*.8,-len*.36],[w,0]],'#80e8ff',k,2.1);
     tri('#f3ffff',0,-len+3,-w*.7,-len*.48,-2,-3);
     tri('#357eeb',0,-len+5,w*.8,-len*.3,w*.91,-1,0,-1)
    })
   };
   at(19,20+3*breath,1,()=>{
    ctx.rotate(.14*sin(t*4));
    p([[0,25],[30,31,42,17,45,0],[72,46,11,57,-2,38]],scales());
    icicle(44,4,6,-21,7)
   });
   // Folded ice sails open when winding up a shot.
   for(const f of [-1,1])at(f*19,4,1,()=>{
    ctx.scale(f,1);ctx.rotate((cast?-.2:.04)+.15*sin(6*t+f));
    p([[0,14],[-7,-13,15,-50,52,-54],[37,-35,48,-22,57,-16],[44,-17,48,-2,57,10],[30,4,21,12,18,22]],grad(-52,64,'#a2f7ff','#7e86ff','#473caa'),k,2.6);
    for(let [a,b] of [[48,-50],[52,-18],[50,7]]){
     l([[6,11],[10,-19,27,-24],[a,b]],'#244678',4);
     l([[6,9],[10,-19,27,-25],[a,b]],ice,1.6)
    }
    icicle(24,-23,7,-10,3)
   });
   at(1,23+breath*2,1,()=>{
    oval(3,5,34,34,scales(),k,3);
    oval(-8,6,21,30,grad(-16,56,'#fff9e0','#cceffe','#74bcdb'),k,2);
    for(let b=-1;b<27;b+=8)l([[-26+(b>18?3:0),b],[-12,b+9,10,b]],'#5083b5',1.6);
    for(let f of [-1,1]){
     at(f*22,25+2*sin(t*5+f),1,()=>{
      oval(0,0,15,17,scales(),k,2.5);
      for(let i=0;i<3;i++)p([[-11+i*8,5],[-17+i*8,9,-18+i*8,18],[-4+i*8,15,-3+i*8,8]],cream,k,1.8)
     });
     at(f*23,-14,1,()=>{
      ctx.scale(f,1);ctx.rotate(f<0?.7+.09*aim:.1*sway);
      oval(3,10,10,18,scales(),k,2.3,-.24);
      for(let i=-1;i<=1;i++)p([[2+i*6,19],[i*6,28,6+i*6,32],[9+i*6,23]],cream,k,1.6)
     })
    }
   });
   at(-11,-21+breath*2,1,()=>{
    ctx.rotate(tilt);
    icicle(-9,-21,-9,-29,9);icicle(9,-23,8,-34,10);
    icicle(24,-17,20,-32,11);icicle(31,-6,20,-9,10);icicle(27,9,18,1,8);
    p([[-34,-2],[-29,-39,20,-42,34,-11],[41,7,24,24,-7,21],[-13,31,-39,36,-48,17]],scales(),k,3);
    const jaw=open?7:cast?5:1;
    p([[-48,12],[-36,26+jaw,-16,32+jaw,-2,11],[-30,9]],'#451c46',k,2);
    p([[-44,18+jaw],[-30,29+jaw,-11,26+jaw,-4,15],[-10,32+jaw,-37,37+jaw,-44,18+jaw]],'#b5f8ff',k,2);
    for(let i=-1;i<=1;i++)p([[-28+i*10,12],[-25+i*10,22+jaw*.4],[-21+i*10,12]],shine,k,1.4);
    eye(-25,-5,.86,'#ffd24d');eye(3,-7,1.37,'#ffd24d');
    p([[-9,-16],[11,-25,23,-24],[21,-17,1,-15,-9,-13]],'#8afcff',k,2);
    p([[-5,11],[-14,19,-33,20,-49,12],[-59,0,-49,-11,-32,-6],[-15,-8,-13,4,-5,11]],grad(-7,23,'#bbfbff','#44cddf','#3269bd'),k,2.3);
    oval(-45,1,3,2,k,null);oval(-28,3,4,2.7,k,null,0,.2);
    l([[-46,-3],[-39,-6,-34,-4]],shine,1.8);
    for(let i=0;i<3;i++)gem(17+i*5,8-4*i,3.8,'#a7ffff');
    gem(-10,-22,7,'#ffc349')
   });
   if(!open)for(let i=0;i<6;i++){
    let d=(i/6+t*.95)%1;
    oval(-56-d*21,-10+aim-d*9+3*sin(i),3+d*4,1.5+d*3,'rgba(186,249,255,'+(.68-d*.65)+')',null)
   }
  }
  if(open)for(let i=0;i<3;i++){
   let a=t*5+i*Math.PI*2/3;
   star(42*sin(a),-75-7*cos(a),6+2*cos(a),sun);
   star(42*sin(a),-75-7*cos(a),3+cos(a),cream)
  }
  if(cast)at(-64,high?-13:39,.74+.09*sin(14*t),()=>{
   dot(0,0,21,high?'#64faff72':'#ff633b72');
   drawBolt247(high,t);
   for(let i=0;i<3;i++)star(25*cos(i*2.1+t*8),25*sin(i*2.1+t*8),4,glow)
  })
 })
}
function drawBolt247(high,t){
 const {path,line}=trafficPen(ctx),edge=high?'#142f66':'#6a143a',base=high?'#00afff':'#ff3140';
 ctx.save();ctx.lineCap=ctx.lineJoin='round';
 for(let j=0;j<3;j++){
  const y=(j-1)*8;
  path([[0,y-5],[35-j*5+8*sin(t*21+j*4),y],[0,y+5]],high?'#4dd9ffa1':'#ff8534b8')
 }
 dot(0,0,17,edge);dot(0,0,15,high?'#d3ffff':'#ffbb60');dot(0,0,13,grad(-14,28,base,high?'#175ecd':'#df0733'));
 ctx.rotate(t*(high?3:-5));
 if(high){
  for(let j=0;j<6;j++){
   line(0,0,0,10,'#f6ffff',1.9);
   line(-3,8,0,5,'#9dffff',1.5);line(3,8,0,5,'#9dffff',1.5);ctx.rotate(Math.PI/3)
  }
 }else{
  star(0,0,10,gold);star(-1,-1,5,'#fff8cf')
 }
 ctx.restore();
 dot(-9,-9,2.4,'#fff');
}

// Two short winter challenges with independent controls and a shared score display.
let mini247=null;
const namesMini247=['Лови подарки','Ледяной ритм'];
function miniMenu247(){
 mini247=null;
 const pick=(icon,title,detail,id)=>button(icon+'<span>'+title+'<small>'+detail+'</small></span>',id,'choice247');
 ui('mini','<div class="choose247"><h2>Мини-игры</h2>'+
  pick(icon244('gift'),namesMini247[0],'Поймай 10 подарков из 12','gift247')+
  pick(trophy(1004),namesMini247[1],'Попади в такт 10 раз из 12','beat247')+
  pick(icon244('awards'),'Прятки на крыше','Тренировка без награды','train247')+
  button('Боссы · тренировка','bossPractice247')+button('В зимнее меню','exitMini247')+'</div>')
}
function panelMini247(){
 const m=mini247;
 let head=namesMini247[m.game],play='Начать',content='';
 if(m.mode==='play'){
  ui('mini','<div class="barMini247">'+button('Ⅱ Пауза','pauseMini247')+'<b>'+head+'</b></div>'+
   '<div class="keysMini247">'+(m.game?button('В такт!','hitMini247','shine247'):button('◀ Влево','leftMini247','shine247')+button('Вправо ▶','rightMini247','shine247'))+'</div>'+
   '<p class="tipMini247">'+(m.game?'Нажми в зелёной зоне · Пробел':'Коснись дорожки или нажимай стрелки')+'</p>');
  return
 }
 if(m.mode==='brief'){
  content=m.game?'Нажимай «В такт!» или пробел, когда звезда в зелёной зоне. Один удар за проход.':'Перемещай Педю между дорожками. Лови подарки и не подбирай уголь.';
  content+='<br><br>Для победы нужно 10 из 12. За все 12 без ошибок — особая медаль.'
 }else if(m.mode==='pause'){
  head='Пауза';play='Продолжить';content=namesMini247[m.game]+' · '+m.hits+' / 12'
 }else{
  head=m.hits===12?'Без ошибок!':m.hits>=10?'Победа!':'Почти получилось!';
  content=namesMini247[m.game]+' · '+m.hits+' / 12'+(m.note?'<br><br>'+m.note:m.hits<10?'<br>Нужно хотя бы 10 из 12.':'');
  play='Ещё раз'
 }
 ui('mini','<div class="veil247"><div class="panelMini247"><h2>'+head+'</h2><p role="status">'+content+'</p>'+
  button(play,'startMini247','shine247')+button('К мини-играм','listMini247')+'</div></div>')
}
function pickMini247(game){
 mini247={game,mode:'brief',round:0,hits:0,marks:[],lane:1,x:195,face:1,t:0,flash:0};
 panelMini247()
}
function roundMini247(m){
 m.t=0;m.judged=false;
 if(m.game){
  m.duration=1.68-m.round*.054;
  m.goal=142+Math.random()*106;
  m.pos=m.round%2?350:40;m.radius=39-m.round*.97
 }else{
  m.duration=1.82-m.round*.068;
  const previous=m.gift??1;
  m.gift=(previous+1+Math.floor(Math.random()*2))%3;
  m.coal=(m.gift+1+Math.floor(Math.random()*2))%3
 }
}
function markMini247(m,ok,why){
 if(m.judged)return;
 m.judged=true;m.correct=ok;m.marks.push(ok);
 if(ok)m.hits++;
 m.flash=.44;m.feedback=ok?'+1':why;
 // Optional bells use the existing game audio context, never autoplay on page load.
 if(!audio||audio.state!=='running')return;
 try{
  const note=audio.createOscillator(),gain=audio.createGain(),now=audio.currentTime;
  note.frequency.value=ok?523.25*2**([0,4,7,12,7,4][m.round%6]/12):164.81;
  gain.gain.setValueAtTime(.0001,now);gain.gain.linearRampToValueAtTime(.095,now+.01);
  gain.gain.exponentialRampToValueAtTime(.0001,now+.26);
  note.connect(gain);gain.connect(audio.destination);note.start(now);note.stop(now+.28)
 }catch{}
}
function pauseMini247(){
 if(mini247?.mode==='play'){mini247.mode='pause';panelMini247()}
}
function miniAct247(id){
 if(!id)return;
 if(id==='exitMini247'){mini247=null;home();return}
 if(id==='listMini247'){miniMenu247();return}
 if(!mini247){
  if(id==='train247')startRoof245(true);
  if(id==='gift247'||id==='beat247')pickMini247(Number(id==='beat247'));
  return
 }
 let m=mini247;
 if(id==='startMini247'&&m.mode!=='play'){
  try{audio??=new AudioContext();audio.resume().catch(()=>{})}catch{}
  if(m.mode==='result'){pickMini247(m.game);m=mini247}
  if(m.mode==='brief')roundMini247(m);
  m.mode='play';panelMini247();return
 }
 if(m.mode!=='play')return;
 if(id==='pauseMini247'){pauseMini247();return}
 if(!m.game){
  if(id==='leftMini247')m.lane=Math.max(0,m.lane-1);
  if(id==='rightMini247')m.lane=Math.min(2,m.lane+1)
 }else if(id==='hitMini247'){
  markMini247(m,Math.abs(m.pos-m.goal)<=m.radius,'Мимо')
 }
}
function miniKey247(e,type){
 if(type!=='keydown'||e.repeat)return;
 const m=mini247;
 if(e.code==='Escape'){
  e.preventDefault();
  if(m?.mode==='play')pauseMini247();
  else if(m?.mode==='pause')miniAct247('startMini247');
  else if(m)miniMenu247();else miniAct247('exitMini247');
  return
 }
 if(m?.mode!=='play')return;
 const id=({ArrowLeft:'leftMini247',KeyA:'leftMini247',ArrowRight:'rightMini247',KeyD:'rightMini247',Space:'hitMini247',Enter:'hitMini247',KeyP:'pauseMini247'})[e.code];
 if(id){e.preventDefault();miniAct247(id)}
}
function miniPointer247(e,type){
 const m=mini247;
 if(m?.mode!=='play'||type!=='pointerdown'||e.button>0||e.target.closest?.('button'))return;
 const box=U.getBoundingClientRect(),y=(e.clientY-box.top)/box.height;
 if(y<.17||y>.81)return;
 if(m.game)miniAct247('hitMini247');
 else m.lane=Math.max(0,Math.min(2,Math.floor(3*(e.clientX-box.left)/box.width)))
}
function stepMini247(dt){
 const m=mini247;if(m?.mode!=='play')return;
 m.t+=dt;m.flash=Math.max(0,m.flash-dt);
 const u=cl(m.t/m.duration);
 if(m.game){
  m.pos=40+310*(m.round%2?1-u:u);
  if(!m.judged&&u===1)markMini247(m,false,'Пропуск')
 }else{
  const dx=75+120*m.lane-m.x;
  if(dx){m.face=Math.sign(dx);m.x+=m.face*Math.min(Math.abs(dx),dt*690)}
  if(!m.judged&&u===1){
   const lane=Math.round((m.x-75)/120);
   markMini247(m,lane===m.gift,lane===m.coal?'Уголёк!':'Мимо')
  }
 }
 if(m.t>=m.duration+.25){
  if(++m.round<12){roundMini247(m);return}
  m.mode='result';
  if(m.hits>=10){
   m.note=winMini247(m.game,m.hits===12);
   applause=clock
  }
  panelMini247()
 }
}
function nightMini247(){
 // Paint the background once. Foreground snow, reflections and actors remain live.
 if(!nightMini247.art){
  const c=document.createElement('canvas'),prev=ctx;c.width=780;c.height=1360;
  try{
   ctx=c.getContext('2d');ctx.scale(2,2);
   polarSky(177);rect(0,0,390,427,grad(0,427,'#061435','#0d235e96','#27669138'));
   summit(95,250,1.04);summit(366,224,1.16);
   rect(0,332,390,118,grad(332,118,'#4468b000','#5376be'));
   village(0,423);
   for(let j of [0,1,2,3])cityPine(ctx,[10,57,337,387][j],440,[.98,.5,.64,1.2][j]);
   rect(0,427,390,254,grad(427,253,'#a0dfff','#f6ffff','#95d2f7','#366ab6','#102653','#061734'));
   for(let i=0;i<85;i++)rect(i*37%390,435+i*53%119,8+i%31,1,'#ffffff99',.5);
   garland(0,75,390,34,16);
   nightMini247.art=c
  }finally{ctx=prev}
 }
 ctx.drawImage(nightMini247.art,0,0,390,680);
 for(let i=0;i<77;i++)dot((i*67+390+sin(clock+i)*12)%390,(i*73+clock*(17+i%26))%547,1+i%4*.35,'#f3ffffbd')
}
function drawMini247(){
 const m=mini247;
 ctx.save();nightMini247();
 if(!m){
  at(195,261,1,()=>{
   ctx.scale(1,.135);dot(0,44,130,'#1b3a6f');dot(0,24,130,'#82d6ff');
   dot(0,0,130,'#fffbee');dot(0,-7,115,'#deeffe');dot(-50,0,39,'#6280a75e');dot(58,0,30,'#6280a75e')
  });
  actor(true,146,260,134);actor(false,253,259-14*Math.abs(sin(clock*3)),105,false,true,3);
  rect(0,264,390,416,grad(264,245,'#04104000','#0b1a46ba','#071734ec'));
  ctx.restore();return
 }
 if(m.mode==='brief'){
  actor(false,185,480,162);ctx.restore();return
 }
 rect(18,68,354,65,'#091835e8',15);
 txt('Раунд '+Math.min(12,m.round+1)+' / 12',109,95,17);
 txt('Счёт  '+m.hits+' / 12',277,95,18,gold);
 for(let i=0;i<12;i++){
  const x=37+26.5*i;
  dot(x,115,8.2,m.marks[i]===true?mint:m.marks[i]===false?'#ff7a86':m.round===i?gold:'#476294');
  if(m.marks[i])star(x,115,6,'#055360');
  else if(m.marks[i]===false){ribbon('#7e1831',2.5,x-3,112,x+3,118);ribbon('#7e1831',2.5,x-3,118,x+3,112)}
 }
 const u=cl(m.t/m.duration),lift=m.flash&&m.correct?sin(m.flash/.44*Math.PI):0;
 if(!m.game){
  for(let i=0;i<3;i++){
   const x=75+120*i;
   rect(x-55,151,110,383,i===m.lane?'#13396576':'#05153858',20);
   rect(x-49,511,98,9,i===m.lane?gold:'#a2cded',4)
  }
  at(m.x,504,1,()=>{
   ctx.save();ctx.scale(1,.14);dot(0,0,46,'#142e6886');ctx.restore();
   ctx.scale(m.face,1);actor(false,0,-lift*23,93,Math.abs(m.x-75-120*m.lane)>1,true,lift>.05?3:0)
  });
  if(!m.judged){
   const y=193+205*(u*.48+u*u*.52),x=75+120*m.gift;
   cityGlow(ctx,x,y,41,'#ffe885');
   at(x,y,1.35,()=>{ctx.rotate(.14*sin(clock*6));parcel(0,18,1,[red,'#6754e9','#0cbb9c'][m.round%3])});
   at(75+120*m.coal,y,1,()=>{
    ctx.rotate(clock*.9);
    tri('#07152e',-24,-5,-13,-21,10,-22,24,-6,19,15,0,24,-21,14);
    tri('#475278',-19,-5,-10,-17,8,-17,-1,-1);
    tri('#2c3652',-19,-5,-1,-1,0,18,-17,12);
    tri('#172444',-1,-1,8,-17,19,-5,15,12,0,18);
    ribbon('#ff8769',3,-7,-3,2,4,7,0,14,8)
   })
  }
 }else{
  const ready=!m.judged&&Math.abs(m.goal-m.pos)<=m.radius;
  rect(15,200,360,124,'#061836ee',22);
  txt(m.judged?(m.correct?'В точку!':m.feedback):ready?'Жми!':'Следи за звездой',195,233,20,ready?mint:white);
  rect(39,267,312,16,'#3b6097',8);
  for(let i=0;i<=20;i++)rect(39+i*15.5,272,2,6,'#bddfff');
  rect(m.goal-m.radius,248,2*m.radius,54,ready?'#79ffbc':'#0eaa88',9);
  for(let x of [m.goal-m.radius+4,m.goal+m.radius-4])rect(x-1,252,2,46,'#cdffed',1);
  cityGlow(ctx,m.pos,275,37,'#ffe98d');
  star(m.pos,275,24,'#963f33');star(m.pos,275,20,gold);star(m.pos,274,11,'#fffacf');
  for(let i=0;i<19;i++){
   const h=7+(13+23*lift)*Math.abs(sin(clock*6+i*.8));
   rect(30+i*18,512-h,8,h,i%2?'#1986ac':'#1b54a0',3)
  }
  for(const x of [137,249])at(x,468,1,()=>{ctx.scale(1,.15);dot(0,0,39-lift*10,'#225d904c')});
  actor(true,137,469-lift*48,112,false,true,lift>.08?3:0);
  actor(false,249,468-lift*48,91,false,true,lift>.08?3:0)
 }
 if(m.flash>0){
  const x=m.game?195:m.x,y=m.game?361:362;
  if(m.correct)for(let i=0;i<10;i++){
   const a=i*Math.PI/5,z=1-m.flash/.44;
   star(x+cos(a)*(25+28*z),y+sin(a)*(25+28*z),6*(1-z),i%2?gold:white)
  }
  rect(x-43,y-17,86,34,m.correct?'#08524b':'#7f193f',12);
  txt(m.feedback,x,y+7,19,m.correct?mint:white)
 }
 if(m.mode==='result'&&m.hits>=10)fireworks();
 ctx.restore()
}

function startRun(trainingStage=0){
let n=trainingStage||save.stage;
R={n,length247:45+Math.round(30*(n-1)/49),velosY:0,velosV:0,gap:112,retry:null,fx:[],t:0,d:0,y:0,v:0,j:0,hp:5,inv:0,shield:0,duck247:false,bend247:0,training247:!!trainingStage,damage247:0,fly:0,fast:0,twice:0,next:15,rock:1,bag:[],list:[],boss:0,max:n===10?115:n===11?85:10+n*5,ice:0,fire:0,held:false,shots:0,enemy:0,toast:'',until:0};
if(trainingStage){
 R.t=R.length247;R.started=true;R.snacks=[false,false,false];R.next=Infinity;startBoss247(R);controls(true);return
}
if(adventCrown2026()){R.hp+=5;R.crown248=R.guard248=true}
const list=loadout();R.shield=shieldStart(list);init259(R,list);
if(list.includes(0))R.fast=power(0);
if(list.includes(2))R.fly=power(2);
if(list.includes(6))R.twice=10;
// First pickup is visible on the ready screen, in the line of travel even with a sled.
R.list.push({x:300,y:R.fly?163:53,flake:true});
controls()
}

// Keep the HUD and controls sharp independently of the resolution of the animated field.
function controls(ready=false){
 const buttons=button(ready?'▶ Старт':'Ⅱ Пауза',ready?'begin':'pause')+
  (R.down?(R.down.rise?'<button disabled data-id="rise">Встаёт…</button>':button('Подняться','rise')):button('Прыжок','jump'))+
  (R.down?'<button disabled>Присесть</button>':'<button data-id="duck247" aria-pressed="'+!!R.duck247+'">Присесть</button>')+
  (R.down?'<button disabled>⚡ Удар</button>':button('⚡ Удар','attack'));
 const top='<header id="snowHUD234" aria-label="Статистика зимнего забега">'+
  '<div class="score243"><b data-k="cash"></b><span data-k="time"></span><span data-k="fps"></span><b data-k="stage"></b></div>'+
  '<div class="health243"><span data-k="life"></span><span data-k="armor"></span><b data-k="effect"></b><span data-k="gap"></span></div>'+
  '<div class="meters243">'+['boss','flake'].map(k=>'<div><span data-k="'+k+'"></span><b data-k="'+k+'Value"></b><i><i data-k="'+k+'Fill"></i></i></div>').join('')+'</div></header>';
 ui(ready?'ready':'run',top+'<p id="hint243" role="status" data-k="hint"></p><div class="keys243">'+buttons+'</div>');
 R.nodes243=U.querySelectorAll?Object.fromEntries(Array.from(U.querySelectorAll('[data-k]'),el=>[el.dataset.k,el])):null;
 if(R.nodes243?.cash){
  updateStats243(R,ready,R.boss,Math.max(0,Math.ceil(R.length247-R.t)),hint243(R,ready));
  if(ready){ctx.save();ctx.setTransform(C.width/390,0,0,C.height/680,0,0);play();ctx.restore()}
 }
}
function jump23(){jump247()}
// Local origin 20 units above the snow. Match the outlines and palette of the main game.
function prop(kind,o){
 const {ink,path,line,box,disk}=trafficPen(ctx);
 const t=o?.t??R?.t??clock,drift=(o?.x??0)+(o?.d??R?.d??0),phase=t*7+(o?.extra||0)*.14,q=sin(phase);
 const board=kind==='board',shade='#314e82',cream='#fff1bc',cyan='#8fe6ff';
 ctx.lineCap='round';ctx.lineJoin='round';
 function oval(x,y,w,h,c){
  ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,Math.PI*2);ctx.fillStyle=c;ctx.fill()
 }
 function powderTail(x,span,h,n=12){
  for(let j=0;j<n;j++){
   const u=(t*2.4+j*.618)%1,a=1-u;
   oval(x+u*span,19-(h+j%4*3)*4*u*a,3.4*a+.25,2.7*a+.15,j%3?'#faffffe0':'#b9e3f7cf')
  }
 }
 function blink(x,y,w){
  const p=Math.max(0,sin(4*t+x))**5*w;
  if(p<.3)return;
  tri(white,x-p,y,x-p*.2,y-p*.2,x,y-p*1.4,x+p*.2,y-p*.2,x+p,y,x+p*.2,y+p*.2,x,y+p*1.4,x-p*.2,y+p*.2)
 }
 function arc(x,y,r,a,b,c,w){
  ctx.beginPath();ctx.arc(x,y,r,a,b);ctx.lineWidth=w;ctx.strokeStyle=c;ctx.stroke()
 }
 const half=kind==='roller'?22:kind==='snow'?21:kind==='ski'||board?32:27;
 oval(5,21,half+7,4.1,'#20498536');oval(1,20,half,2.4,'#20377157');
 if(kind==='dozer'){
  const tire='#111d33',yellow='#ffbd26',steel='#536584',rust='#ab4020',lamp='#fff292';
  const wheel=-t*11,strobe=.5+.5*sin(t*10);
  // The planted top of the cab, from -22 to +34, doubles as the landing ledge.
  oval(-9,21,70,4,'#15509250');
  powderTail(40,37,9,19);
  for(let i=0;i<8;i++){
   const u=(i/8+t*1.21)%1;
   disk(43+22*u*u, -36-u*20,2.8+4*u,'rgba(90,115,142,'+(.32*(1-u))+')')
  }
  path([[40,-16],[40,-36],[46,-37],[46,-17]],steel,ink,2);
  line(42,-34,42,-21,'#c6dced',1.4);box(39,-39,9,4,1,tire);
  // Track links run in opposite directions on their top and contact surfaces.
  box(-36,-3,89,23,11,tire,ink,1.4);box(-34,0,84,17,9,steel,ink,1.4);
  for(let i=0;i<12;i++){
   const x=-25+(i*6+65*t)%72;
   line(x,-2,x+2,.3,'#8da0bc',2.8);line(16-x,17,14-x,19,'#788aa2',2.8)
  }
  for(let i=0;i<6;i++){
   const x=-25+i*13.2,r=i===0||i===5?8:6.5;
   disk(x,8.5,r,tire);disk(x,8.5,r-1.8,'#ffb336');disk(x,8.5,r-3,rust);
   at(x,8.5,1,()=>{
    ctx.rotate(wheel+i*2);
    for(let j=0;j<4;j++){ctx.rotate(Math.PI/2);disk(.72,r-3,1,'#fff0b6')}
    disk(0,0,2.2,tire);disk(-.3,-.3,1.4,'#adc8dc')
   })
  }
  box(-34,-24,86,21,4,grad(-24,21,'#ffe772','#ff9814','#e15817'),ink,2);
  box(31,-21,18,13,2,ink);
  for(let i=0;i<4;i++)line(34,-19+i*3,46,-19+i*3,'#667f96',1.65);
  box(50,-13,4,8,1,'#e33730',ink,1.2);line(52,-12,52,-9,'#ffb49a',1.5);
  path([[-34,-12],[-34,-21],[-26,-24],[-19,-47],[28,-47],[33,-11]],grad(-46,34,'#ffcc47','#f89425','#ffbb0e'),ink,2.2);
  const glass=grad(-44,26,'#8ae1fd','#368bb5','#14365d');
  path([[-24,-22],[-16,-43],[11,-43],[11,-21]],glass,ink,2);
  path([[15,-43],[25,-43],[28,-21],[15,-21]],glass,ink,2);
  line(17,-30,22,-40,'#ddffff',1.8);line(18,-25,24,-36,'#93e7ff',1.2);
  // A bundled-up driver wearing a knit cap and working the steering wheel.
  box(3,-32,6,10,2,'#194271',ink,1.2);
  path([[-12,-22],[-11,-32,-3,-31],[3,-32,5,-22]],'#d9272b',ink,1.5);
  ribbon(ink,3.3,-16,-21,-13,-26);line(-16,-28,-10,-24,tire,2);
  ribbon(ink,4.5,-3,-27,-10,-24,-14,-26);ribbon('#ef4441',2.5,-3,-27,-10,-24,-14,-26);
  disk(-5,-33,6.8,ink);disk(-5,-33,5.45,'#ffc685');disk(-10,-32,1.9,'#f7956d');
  disk(-7,-34,1.1,tire);disk(-1,-32,1.35,'#e67a52');arc(-6.7,-32,2.35,.49,1.98,ink,.85);
  path([[-11,-37],[-10,-44,1,-44,2,-36]],'#dc3541',ink,1.3);
  box(-12.1,-38,15.3,3.2,1.6,white,ink,1);
  line(-18,-28,-13,-40,white,1.6);
  box(-11,-18,23,9,2,yellow,ink,1.4);line(5,-15,9,-15,ink,2);
  star(-4,-13.5,3.4,'#fffbe1');
  box(15,-17,14,8,2,'#244271',ink,1.4);
  for(let i=0;i<2;i++)ribbon(gold,1.65,17+i*6,-11,19+i*6,-14,21+i*6,-11);
  box(-38,-6,92,5,1.5,yellow,ink,1.9);
  for(let x=-32;x<54;x+=10)line(x,-5,x-2.75,-2.3,ink,3);
  box(-22,-50,56,6.5,2.4,grad(-50,7,'#fff8a4','#ffb811','#df651b'),ink,1.85);
  line(-19,-49,31,-49,'#fffacd',2.1);
  for(let x=-14;x<31;x+=12)line(x,-47,x+3,-45,'#903112',2.6);
  // Beacon mounted behind the ledge, keeping the landing surface clear.
  box(36,-29,12,5,1.7,tire);
  box(37,-36,10,8,3,strobe>.62?'#ffffb1':'#ff691a',ink,1.5);
  line(39+strobe*5,-34,39+strobe*5,-30,cream,2);
  if(strobe>.38)cityGlow(ctx,42,-32,14*strobe,'#ffbc22');
  box(-36,-22,12,8,2,'#ffeb82',ink,1.6);disk(-32,-18,2.3,white);
  cityGlow(ctx,-34,-18,12,'#fff492');
  tri('#fffcbb6e',-36,-20,-66,-24,-70,-15,-36,-16);
  // Hydraulic ram and curved cutting blade.
  line(-6,-4,-46,12,ink,7);line(-7,-4,-46,12,'#a6c8d9',3);
  line(-19,1,-42,10,ink,7);line(-19,1,-42,10,yellow,4.3);
  line(-24,-12,-48,2,ink,6);line(-24,-12,-48,2,steel,3);disk(-22,-13,3.4,ink);disk(-22,-13,1.7,cream);
  path([[-57,-7],[-46,-7],[-36,16],[-55,19],[-46,8,-57,-7]],grad(-7,25,'#ffe678','#ef8a11','#bf451e'),ink,2.3);
  path([[-60,-8],[-50,-7],[-38,6,-45,17],[-58,19],[-48,8,-60,-8]],grad(-8,27,'#e2f4ff','#517998','#24344c'),ink,1.7);
  line(-55,-7,-47,-7,white,1.5);line(-54,18,-36,16,'#bcdeef',2.4);
  for(let i=0;i<10;i++){
   let u=(t*1.82+i*.416)%1;
   disk(-53-u*(19+i%5),7-(22+i%4*4)*sin(u*Math.PI)+8*u,2.8-1.8*u,i%3?white:'#94c9f3')
  }
  path([[-78,18],[-78,14,-72,14],[-73,5,-66,7],[-68,-2+q*2,-60,-1],[-57,-7,-53,-3],[-45,8,-54,18],[-66,22,-78,18]],grad(-4,25,white,'#e3faff','#8fc3e4'),shade,1.45);
  path([[-71,10],[-67,6,-62,9],[-60,1,-54,3],[-57,5,-57,9],[-63,9,-65,14]],white);
  for(let j=0;j<6;j++)disk(-80+5*j,18+sin(t*14+j),1.6+j%3,white);
  blink(-56,1,4);
  return
 }
 if(kind==='puck'){
  powderTail(19,36,8);
  const spin=-t*5;
  at(0,-1,1,()=>{
   ctx.rotate(.06*q);
   box(-25,1,50,18,7,grad(1,18,'#60749a','#203355','#0f172d'),ink,2);
   oval(0,13,25,7,ink);oval(0,11,24,7,'#192946');
   for(let j=0;j<15;j++){
    const a=spin+j*Math.PI/7.5;
    if(sin(a)>0)line(23*cos(a),9+6*sin(a),23*cos(a)+sin(a),12+6*sin(a),'#6b88b2',1.35)
   }
   oval(0,5,25,8,'#f4314c');oval(0,2,25,8,white);oval(0,.5,26,9.9,ink);
   oval(0,.3,24,8,'#425675');oval(0,.3,20,6.6,'#132646');
   ctx.scale(1,.335);ctx.rotate(spin);star(0,0,17,'#ffbc31');star(0,0,11,white)
  });
  blink(-18,-5,3);
  return
 }
 if(kind==='fence'){
  for(const j of [-1,1]){
   const x=19*j;
   box(x-3,-8,6,25,1,'#df7f28',ink,1.6);box(x-8,13,16,6,2,'#587a9d',ink,1.5);
   box(x-5,-13,10,5,1,ink);box(x-4,-19,8,7,3,cos(8*t+j)>.2?'#fffd99':'#ff9a23',ink,1.4);
   if(cos(8*t+j)>.2)cityGlow(ctx,x,-16,9,'#ffd936')
  }
  box(-28,-10,56,17,3,'#ffeecc',ink,2);
  for(let j=-2;j<=2;j++){let x=j*10;tri('#ed384c',x,-9,x+6,-9,x,6,x-6,6)}
  path([[-28,-8],[-29,-14,-21,-13],[-16,-17,-11,-13],[-5,-15,2,-11],[14,-15,19,-12],[28,-15,27,-7],[17,-10,11,-6],[5,-11,-5,-7],[-9,-1,-14,-8],[-24,-10,-28,-8]],grad(-16,10,white,'#b9eaff'),shade,1.3);
  for(let j of [-1,1]){disk(j*24,2,1.8,ink);disk(j*24,1.6,.9,cream)}
  return
 }
 if(kind==='penguin'){
  powderTail(19,35,9);
  ribbon(ink,6,-27,9,-23,16,-17,18,25,18);ribbon('#e84149',3,-27,9,-23,16,-17,18,25,18);
  for(let x of [-13,14])line(x,10,x-1,17,ink,4);
  box(-21,6,44,6,2,gold,ink,2);
  at(0,-6+q,1,()=>{
   oval(0,0,15,16,ink);oval(-2,1,11.3,13.4,'#fff6de');
   for(let j of [-1,1]){
    at(j*13,-2,1,()=>{ctx.rotate(j*(.64+q*.42));oval(j*2,6,4.4,10,ink)});
    oval(j*8-2,12,6,3.4,ink);oval(j*8-2,11.7,5,2.4,'#ff9432')
   }
   path([[9,-10],[16,-15,21,-9+q*4],[26,-12+q*4],[22,-5+q*4],[12,-2,9,-10]],red,ink,1.5);
   box(-12,-9,24,5,2,red,ink,1.5);line(-4,-8,-2,-5,gold,2);
   disk(-3,-16,14.5,ink);
   for(let x of [-9,1]){
    oval(x,-15,6.1,7.35,white);
    disk(x-1,-16,2,ink);disk(x-1.5,-16.6,.78,white)
   }
   path([[-10,-12],[-5,-16,0,-12],[-5,-8]],'#ffa62c',ink,1);
   box(-14,-27,22,4,2,cyan,ink,1.2);
   for(let j of [-1,1]){disk(-3+j*12,-19,4.8,ink);disk(-3+j*12,-19,3.7,'#ff5054')}
  });
  return
 }
 if(kind==='drum'){
  const rot=-t*4.2;
  powderTail(15,24,7);
  at(0,-4-Math.abs(q)*1.6,1,()=>{
   ctx.rotate(rot);
   disk(0,0,24.5,ink);disk(0,0,22.4,'#b71e41');
   for(let j=0;j<12;j++){
    ctx.rotate(Math.PI/6);
    tri(j%2?'#ff5d46':'#29afc5',-5.5,-21,5.5,-21,0,-11);
    line(-5.5,-21,0,-13,cream,1.3);line(5.5,-21,0,-13,cream,1.3);
    disk(0,-20,1.25,gold)
   }
   disk(0,0,16.8,ink);disk(0,0,15.4,gold);disk(0,0,13.3,'#fbeacf');
   star(0,0,11.6,'#cb1c46');star(0,0,7.5,'#fa6631');
   arc(0,0,11.2,.17,1.16,white,1.5)
  });blink(-12,-20,4);
  return
 }
 if(kind==='roller'){
  // Only the crust spins. Light on the snow stays fixed relative to the sun.
  const rot=drift/24;
  powderTail(13,36,9);
  at(0,-4,1,()=>{
   ctx.translate(0,-Math.abs(sin(rot*3))*.85);
   at(-24,-24,4/3,()=>paintWorldSnowball(ctx,rot));
   ctx.rotate(rot);
   for(let j=0;j<5;j++){
    ctx.rotate(1.257);arc(0,0,19.5,.12,.53,'#9ec9eb',1.3);arc(0,0,18,.15,.45,white,1);
    oval(20.3,3,1.4,2.3,white);disk(14,1,.85,'#659aba')
   }
   path([[1,1],[5,-4,9,3,4,6],[-3,10,-11,4,-8,-4],[-5,-12,6,-14,11,-8]],null,'#5f96c37a',1.7)
  });
  blink(-11,-21,4);
  return
 }
 if(kind==='timber'){
  function log(x,y){
   at(x,y,1,()=>{
    box(0,-9,17,18,6,grad(-9,18,'#e49854','#88422b','#482938'),ink,1.7);
    for(let j=0;j<3;j++)line(7,-6+j*5,15-j%2*2,-5.2+j*5,'#ffbf7a85',1.3);
    disk(0,0,10.25,ink);disk(0,0,8.65,'#975531');disk(-.3,-.3,7.4,'#ffcb83');
    for(let j of [2.5,5.3])arc(-1,0,j,.41,5.9,'#bd6637',1.05);
    line(-5,5,-2,3,'#76342a',1.4);line(4,-1,7,-2,'#76342a',1.3);
    disk(-1,0,1.15,'#853e2a')
   })
  }
  log(-16,9);log(3.5,9);log(-6,-7.5);
  line(10,-15,20,-2,ink,5);line(10,-15,20,-2,'#ee5637',3);
  line(20,-2,21,15,ink,5);line(20,-2,21,15,'#ef623e',3);
  box(17.5,3,6,5,1.5,gold,ink,1);
  const cap=[[-17,-12],[-17,-18,-11,-18],[-9,-24,-1,-21],[4,-24,9,-20],[17,-20,15,-14],[16,-11,12,-12],[8,-16,5,-12],[4,-6,0,-10],[-2,-15,-9,-12],[-14,-8,-17,-12]];
  path(cap,grad(-22,12,'#fff','#fafdff','#91c4ee'),shade,1.4);
  path([[-28,4],[-28,-2,-23,-2],[-18,-6,-15,-2],[-12,-2,-11,1],[-20,-1,-22,3],[-25,6,-28,4]],white,shade,1.2);
  path([[-30,20],[-27,14,-21,17],[-12,13,-7,18],[2,19,5,17],[11,14,13,18],[24,12,30,19],[18,22,-30,20]],grad(14,8,'#f8feff','#aad6fc'));
  blink(-8,-19,4);blink(21,17,2.6);
  return
 }
 if(kind==='tube'){
  const bounce=Math.abs(sin(t*5.8));
  powderTail(21,27,6);
  at(0,5-3*bounce,1,()=>{
   ctx.rotate(.07*q);
   // A towed tube with grab handles, stitched panels and reflective trim.
   path([[-23,-2],[-35,-6,-34,10,-45,8+4*q]],null,ink,2.4);
   path([[-23,-2],[-35,-6,-34,10,-45,8+4*q]],null,gold,1.1);
   oval(0,5,27.7,10.4,ink);oval(0,4,26.4,9,'#432673');
   oval(0,1,27.4,11.5,ink);oval(0,1,25.9,10,'#f34d7a');
   oval(0,0,25.7,8.8,grad(-9,17,'#ffec65','#ff873e','#d72567'));
   for(const j of [-1,1]){
    path([[j*9,-2],[j*20,-6],[j*26,-2,j*25,3],[j*22,7,j*14,8],[j*12,3,j*6,1]],'#1671b6');
    path([[j*10,-1],[j*20,-6],[j*24,-4,j*24,-1],[j*16,0,j*12,4]],'#23e4dc');
    ribbon(ink,3,j*14,-3,j*14,-9,j*21,-7,j*21,-1);
    line(j*15,-8.6,j*20,-7.4,cream,1.2);
    line(j*19,7,j*22,5,white,1.2)
   }
   oval(0,-2.7,12.4,4.6,'#ffe2af');oval(0,-2,11.4,4.25,'#4a1f57');oval(0,-.7,9.1,2.4,'#73346e');
   path([[-9,6],[0,9,9,6]],null,cream,1.4);
   star(0,6,4,white)
  });
  return
 }
 if(kind==='groomer'){
  powderTail(24,28,6);
  // Moving caterpillar, toothed blade, glazed cab and rotating amber beacon.
  box(-17,4,47,16,8,'#20283f',ink,1.2);box(-15,6,43,12,6,'#557593');
  for(let i=0;i<8;i++){
   let x=-13+(i*5+(drift%5)+5)%40;line(x,4,x-1,6,'#a4afbe',1.3);
   line(13-x,18,14-x,20,'#68839b',1.3)
  }
  for(let x of [-9,1.5,12,22]){
   disk(x,12,5.3,ink);disk(x,12,3.8,'#aac4d3');
   at(x,12,1,()=>{ctx.rotate(drift/5);line(-2.9,0,2.9,0,shade,1.25);line(0,-2.9,0,2.9,shade,1.25)});
   disk(x,12,1.7,ink)
  }
  at(0,.38*sin(t*24),1,()=>{
   box(13,-11,16,15,2.7,'#c12b34',ink,1.6);
   for(let y=-7;y<0;y+=3)line(18,y,26,y,'#402338',1.5);
   box(19,-23,4,12,1,'#44566d',ink,1.3);line(19,-23,24,-23,ink,2.3);
   path([[-17,3],[-16,-11],[-10,-24],[12,-24],[16,-11],[16,3]],grad(-23,24,'#ffb42c','#ff6527','#ce2336'),ink,2);
   path([[-13,-10],[-8,-21],[1,-21],[1,-10]],grad(-21,11,'#62c4e5','#183965'),ink,1.6);
   path([[4,-21],[10,-21],[13,-10],[4,-10]],grad(-21,11,'#7ee3ef','#1c508a'),ink,1.6);
   line(-9,-13,-4,-20,'#dafaff',1.65);line(6,-14,8,-19,white,1.25);
   line(5,-6,9,-6,ink,1.6);
   box(-14,-26,29,4.5,2,'#ff6a20',ink,1.5);
   box(-11,-28,22,3,1.5,white);
   const glow=Math.max(0,cos(t*10))**4;
   box(1,-33,7,6.5,2,glow>.45?'#ffff9f':'#ff862d',ink,1.25);
   if(glow>.05){disk(4.5,-30,glow*9,'#ffe5485e');disk(4.5,-30,glow*4,'#fffab7')}
   box(-20,-7,7,6,2,cream,ink,1.5);disk(-17,-4,5,'#ffef7140');disk(-17,-4,2,white);
   box(-20,1,50,5,1.7,'#f54132',ink,1.5);
   for(let x=-14;x<28;x+=8)line(x,2,x-3,4.5,cream,2.1);
  });
  path([[-30,-1],[-21,-1],[-14,17],[-31,19],[-22,11,-30,-1]],grad(-1,20,'#ffd453','#ff831c','#b13420'),ink,2);
  line(-30,18,-14,16,'#c2dae6',2);line(-24,3,-20,13,'#ffe190',1.4);
  for(let i=0;i<10;i++){let u=(t*2.5+i*.19)%1;disk(-27-11*u,16-(15+i%3*3)*sin(u*Math.PI),4*(1-u)+.5,i%2?white:'#cceaff')}
  return
 }
 if(kind==='snow'){
  for(const j of [-1,1]){
   let y=-16+j*3*q;
   ribbon(ink,4,j*10,0,j*27,y);
   ribbon('#9f6241',1.75,j*10,0,j*27,y)
  }
  for(const [x,y,r] of [[0,1,19],[-1,-21,14.5]]){
   disk(x,y,r+1.6,ink);disk(x,y,r,grad(y-r,r*2,white,'#ddfaff','#7db7df'));
   disk(x-2.5,y-2.5,r-3.7,'#f9feff');arc(x,y,r-2,-.05,1.2,'#b2dafa',2)
  }
  // The snowman's mittens wave independently, with a knitted cuff on each wrist.
  for(let j of [-1,1])at(j*27,-18+3*j*q,.88,()=>{
   ctx.rotate(j*(.35+.34*q));
   box(-5,-7,10,12,4.4,grad(-7,11,'#ff7963','#d51638'),ink,1.55);
   disk(-4*j,-.9,3.2,ink);disk(-4*j,-1,2.1,red);
   star(0,-2,2.9,white);box(-6,3,12,4,1.7,white,shade,1.35)
  });
  for(let j of [-1,1]){
   oval(j*11,15.6,8.4,4.7,shade);oval(j*11,15.4,7.3,4,grad(12,7,white,'#abdaf6'));
   for(let i=0;i<3;i++)disk(j*(11+i),3+i*2,1.2,'#c4e8ff')
  }
  for(const y of [0,7,13]){disk(-2,y,2.15,ink);disk(-2.6,y-.55,.75,'#80afd7')}
  for(const x of [-8,2]){
   if((t%3)<.14)line(x-1.6,-23,x+1.6,-23,ink,1.8);
   else{disk(x,-23,2.1,ink);disk(x-.5,-23.55,.7,white)}
  }
  oval(7,-18,3.6,2.25,'#ffb19e');
  path([[-4,-21],[-21,-18],[-4,-16],[0,-18,-4,-21]],'#ff902f','#ab461c',1.1);
  line(-8,-20,-8,-18,'#db5418',1);line(-13,-19,-13,-18,'#db5418',1);
  for(let j=-2;j<3;j++)disk(j*2.8-2,-13.8-j*j*.55,.9,ink);
  path([[7,-9],[15,-10,19+q*3,4],[11+q*3,6],[9,-2,6,-4]],'#df2441',ink,1.45);
  line(12+q*3,2,17+q*3,.5,cream,1.9);
  box(-15,-12,30,8,4,grad(-12,8,'#ff7e63','#e12936','#9d152c'),ink,1.45);
  for(let i=-2;i<3;i++)line(i*5.5,-11,i*5.5+1,-6,cream,2.2);
  hat(-1,-34,.34,false,.45);
  at(10,-32,.65,()=>{tri('#0b8762',0,0,4,-9,6,-3,13,-5,10,1,4,3);disk(0,0,3.9,ink);disk(0,-.1,3,red);disk(-1,-1,1,white)});
  blink(-14,4,3.2);
  return
 }
 if(kind==='gift'){
  ctx.save();ctx.translate(0,3.6);ctx.scale(1,.82);
  powderTail(21,27,5);
  at(-28,-8,.91,()=>paintWorldSled(ctx,0));
  path([[-22,2],[-28,-21,-11,-30],[8,-18,21,-24,22,3]],'#d52043',ink,1.4);
  for(let j=0;j<2;j++)at(-12+10*j,-18,1,()=>{
   ctx.rotate(j===0?-.78:.38);
   path([[0,1],[0,-13],[-1,-20,5,-20,5,-13]],null,ink,5.6);
   path([[0,1],[0,-13],[-1,-20,5,-20,5,-13]],null,white,3.6);
   for(let k=-14;k<=-2;k+=5)line(-1.3,k,1.3,k-2,red,1.8)
  });
  at(0,-2+q*.7,1,()=>{
   ctx.rotate(.02*sin(t*10));
   for(const [x,y,a,c] of [[-12,4,.69,red],[13,4,.61,'#0faf98'],[7,-14,.51,'#853dd5']]){
    at(x,y,a,()=>{
     parcel(0,0,1,c);
     path([[-16,-23],[16,-23],[16,-2],[8,-2],[12,-18],[-16,-19]],'#4a185944');
     line(-16,-29,15,-29,'#ffffffa0',2);line(-13,-19,-13,-6,'#fff8d38a',2);
     disk(0,-31,3.6,'#ffe48e')
    })
   }
  });
  path([[-25,2],[-21,-12,-10,-6],[3,2,19,-12,23,-2]],null,cream,1.7);
  for(let j=-2;j<=2;j++){
   let x=j*9,y=-3-j*j*.55;
   disk(x,y,2.75,ink);disk(x,y,1.95,[mint,gold,'#ff5971'][((j+2)+Math.floor(t*3))%3])
  }
  blink(-11,-23,4);blink(17,-13,4);ctx.restore();
  return
 }
 if(kind!=='ski'&&!board){
  for(const [x,h,w,lean] of [[-16,28,10,-4],[15,34,10,5],[0,46,12,1]]){
   let y=20-h;
   path([[x-w,18],[x-w,y+10],[x+lean,y],[x+w,y+8],[x+w,18]],grad(y,h,'#d6ffff','#44daff','#1753bc'),ink,1.9);
   tri('#fdffff',x-w+1,y+10,x+lean,y+1,x+w-1,y+8,x+lean,y+14);
   tri('#8bfff9',x-w+1,y+10,x+lean,y+14,x-w+2,15);
   tri('#1263bf',x+lean,y+14,x+w-1,y+8,x+w-1,16);
   ribbon('#baffff',1.5,x+lean,y+2,x+lean,y+14,x+w-2,13);
   line(x-w+3,y+16,x-3,y+12,white,1.55);
   for(let k=0;k<3;k++)disk(x-w+4+k*1.7,11-3*k,1.25-k*.2,'#ccfffd');
   const p=(t*.79+x+23)%1;
   line(x-w+2,13-p*12,x+lean-.5,11-p*12,'#efffffab',1.9);
   path([[x+lean-1,9],[x-4,5],[x-1,0],[x-2,-3]],null,'#bcefff',.84);
   star(x+lean,y+8,2.4,white);blink(x+lean,y+2,5)
  }
  path([[-30,18],[-26,11,-18,15],[-11,10,-5,15],[3,12,10,16],[19,10,24,15],[29,14,30,18],[5,22,-30,18]],grad(12,7,white,'#c7eeff'),shade,1.3);
  return
 }
 // Riders lean into a turn. Knees and elbows flex while boots stay on the runners.
 const jacket=board?'#8638cb':'#f23f2f',trim=board?'#68f6c4':'#ffca38',bob=2.4*q;
 powderTail(23,35,13);
 if(!board)ribbon(ink,4,-36,8,-30,13,31,13);
 const ski=[[-37,12],[-34,18,-28,18],[30,18],[34,18,36,board?13:18]];
 path(ski,null,ink,board?7:5);path(ski,null,trim,board?3.6:2);
 for(let j of [-1,1]){
  const foot=j*(board?13:10),knee=foot-6+q*2;
  ribbon(ink,10,4,-8+bob,knee,3+bob*.5,foot,13);ribbon('#254671',6.5,4,-8+bob,knee,3+bob*.5,foot,13);
  line(knee-1,3+bob*.5,foot-1,11,board?'#5b79b1':'#588ebc',2);
  box(foot-8,9,13,6,2.5,ink);line(foot-3,11,foot+1,11,trim,1.8)
 }
 at(0,bob,1,()=>{
  function arm(j){
   let x=j*(board?27:21)+q*3,y=-20+j*q*6,ex=(j>0?10:-15)+q*1.2,ey=-16+j*q*3;
   if(!board){line(x-2,y-4,x+19,14-bob,ink,2);line(x+14,10-bob,x+21,8-bob,ink,1.8)}
   ribbon(ink,10,-4,-25,ex,ey,x,y);ribbon(jacket,7,-4,-25,ex,ey,x,y);
   line(ex-1,ey-2,x*.84,y-1,trim,2);disk(x,y,5,ink);disk(x-.8,y-.7,3.4,shade)
  }
  arm(-1);
  path([[-15,-23],[-11,-34,0,-32],[9,-29,16,-9],[13,-2,-2,-1],[-12,-8,-15,-23]],grad(-30,28,jacket,jacket,board?'#4e197b':'#b21c38'),ink,2);
  ribbon(trim,4,-6,-11,1,-12,9,-16);line(-11,-25,0,-6,'#262651',1.5);star(-3,-21,4,white);
  arm(1);
  path([[-8,-32],[8,-30,18,-35+q*4],[25,-34+q*5],[21,-30+q*5],[24,-27+q*4],[3,-21,-8,-26]],trim,ink,1.4);
  line(8,-29,10,-25,jacket,2);
  at(-10,-41,1,()=>{
   ctx.rotate(.085*q);
   disk(0,0,14.8,ink);disk(0,-.4,13.3,grad(-14,26,cream,trim,board?'#00747e':'#dc5515'));
   arc(0,0,11,-2.45,-1.32,white,1.9);
   for(let k=0;k<3;k++)line(3+k*2.7,-10+k,4+k*2.7,-7+k,shade,1.2);
   line(6,0,13,-2,ink,4.2);disk(9,4,4.3,ink);disk(9,4,2.75,jacket);
   box(-16,-5,24,13,6,grad(-5,13,'#a1ffff','#18a0e7','#283d8d'),ink,2.2);
   line(-12,3,-7,-3,white,2.4);line(-8,5,-5,1,cyan,1.4);line(0,5,5,-1,'#d0ffff',1.5);
   path([[-9,8],[0,7,7,6],[4,14,-4,13]],'#284065',ink,1.3)
  })
 });
}

function requestRise(){
 if(state!=='run'||!R.down||R.down.rise)return;
 R.down.rise=true;controls()
}
function fallenPedya(f){
 const k=smooth(f.t/FALL_DURATION)*(1-smooth(f.up/RISE_DURATION)),a=k*Math.PI/2;
 at(110-30*k,446-49*cos(a)-31*sin(a),1,()=>{
  ctx.rotate(-a);actor(false,0,49,98)
 });
 if(f.t<.31){star(136,338,31,gold);txt('БАМ!',136,344,15,navy)}
 else if(k>.5)for(let i=0;i<3;i++)star(53+23*cos(f.t*5+i*2.09),366+6*sin(f.t*5+i*2.09),6,gold)
}
function velosX(r){return 110-75*r.gap/112}
function moveVelos(r,dt,speed){
 if(r.down){r.velosBend=0;r.velosY=r.velosV=0;return}
 if(r.fly>r.t){r.velosBend=0;r.velosY=122;r.velosV=0;return}
 const x=velosX(r);
 const duck=r.list.some(o=>o.ball&&o.high&&o.x>x-8&&o.x<x+100);
 r.velosBend=cl((r.velosBend||0)+(duck&&r.velosY===0?1:-1)*dt*9);
 if(speed&&r.velosY===0&&!duck){
  const o=r.list.find(o=>{
   if(o.flake||o.velosJumped||o.x<=x||o.ball&&o.high)return false;
   const approach=o.ball?(o.speed||195):speed+(o.extra||0);
   return o.x-x-(o.ball?8:width247(o))<=approach*.30;
  });
  if(o){o.velosJumped=true;r.velosV=740;}
 }
 r.velosV-=1900*dt;r.velosY+=r.velosV*dt;
 if(r.velosY<=0)r.velosY=r.velosV=0
}
function step(dt){
 if(R.down){
  const f=R.down;f.t+=dt;moveVelos(R,dt,0);
  R.gap-=dt*Math.min(72,Math.max(22,RUN_SPEED*.26));
  if(R.gap<=21){
   R.down=null;persist();
   ui('home','<div class="iceStack"><strong>Велос догнал Педю!</strong>'+button('Ещё раз','run','hot')+button('Назад','home')+'</div>');return
  }
  if(f.rise&&f.t>=FALL_DURATION){
   f.up+=dt;
   if(f.up>=RISE_DURATION){const delta=Math.max(0,110+width247(f.obs)+Math.max(82,(runSpeed247(R)+(f.obs.extra||0))*.42)-f.obs.x);
    const from=f.obs.x;for(const item of R.list)if(item.x>=from&&!item.flake)item.x+=delta;
    save.log240.rises++;persist();if(news242){R.toast=rewardText242();R.until=R.t+1.65}R.retry=f.obs;R.down=null;controls()}
  }
  return
 }
let r=R;
if(!r.started){
 r.started=true;
 r.snacks=treats.map((_,i)=>{if(!save.stock[i]||(i===0&&r.shield>=shieldCap260))return false;save.stock[i]--;return true});
 if(r.snacks[0])addShield260(r);
 if(r.snacks.some(Boolean))persist()
}
if(!r.training247)tick259(r,dt);
if(!r.training247&&has(1004)&&r.shield<power(1004)&&Math.floor(r.t/5)<Math.floor((r.t+dt)/5))addShield260(r);
if(!r.training247&&countRoof245(dt))return;
const prevFoot247=r.y;
r.gap=Math.min(112,r.gap+dt*8);if(r.retry&&r.retry.x<74)r.retry=null;r.tap=(r.tap||0)-dt;r.t+=dt;r.inv-=dt;r.fire-=dt;r.ice-=dt;r.v-=1160*dt;r.y+=r.v*dt;if(r.y<=0){r.y=r.j=r.v=0}
if(r.fly>r.t){r.y=122;r.v=0};
r.bend247=cl(r.bend247+(squatting247(r)?1:-1)*dt*9);
let speed=runSpeed247(r);r.d+=speed*dt;
if(r.t>=r.next){
 r.next+=15;
 // A crystal above an obstacle is reachable on a standard jump.
 const high=r.list.some(o=>!o.flake&&o.x>300);
 r.list.push({x:412,y:high?149:59,flake:true})
}
if(!r.boss&&r.t+1e-8>=r.length247&&!r.retry&&!r.list.some(o=>!o.flake&&o.x>66))startBoss247(r)
if(!r.boss&&r.t>=r.rock&&r.t<r.length247-2.5){
 if(!r.bag.length){
 let objects=['snow','gift','ice','roller','timber','tube','groomer','fence','puck','penguin','drum'],people=['ski','board'];
 // Lead with a slow, low obstacle before the skiers and moving targets.
 const lead=['gift','fence','drum','ice'][Math.floor(Math.random()*4)];
 r.bag.push(objects.splice(objects.indexOf(lead),1)[0]);
 if(Math.random()<.5)people.reverse();
 while(objects.length)r.bag.push(objects.splice(Math.floor(Math.random()*objects.length),1)[0]);
 r.bag.splice(2,0,people[0]);r.bag.splice(8,0,people[1])
 }
 let kind=r.bag.shift(),rider=kind==='ski'||kind==='board';
 const extraFor=k=>({ski:43,board:55,roller:36,tube:28,groomer:16,puck:46,penguin:38,drum:24})[k]||0;
 const height=rider?76:({snow:70,gift:47,roller:48,timber:42,tube:36,groomer:53,puck:30,fence:40,penguin:57,drum:49})[kind]||46;
 r.list.push({x:425,y:20,kind,rider,extra:extraFor(kind),height});
 // Schedule the next crossing rather than sending a fast skater right behind a slow obstacle.
 const leadTime=315/(speed+extraFor(kind)),nextTime=315/(speed+extraFor(r.bag[0]));
 r.rock=r.bag.length?r.t+1.26-.14*cl((r.n-10)/40)+Math.random()*.065+leadTime-nextTime:Math.max(20,r.t+1.65)
}
if(r.boss)fightStep247(r,dt);
if(!r.boss&&(r.held||r.tap>0)&&r.fire<=0){
 const target=r.list.find(o=>!o.flake&&!o.rider&&o.x>103&&o.x<212);
 if(target){spray(target.x,418,target.kind==="gift"?gold:ice);target.x=-100;r.fire=.34}
}
if(r.boss&&!r.guard247&&(r.held||r.tap>0)&&r.fire<=0){r.fire=.155;r.shots++;if(has(1002)&&r.shots%5===0)r.ice=2;else if(has(5)&&r.shots%power(5)===0)r.ice=Math.max(r.ice,.3);
const dmg=(has(1002)?power(1002):1)*(r.snacks[1]&&r.shots%4===0?2:1)*(r.open247>0?3:1);
if((r.boss-=dmg)<=0){wonBoss247(r);return}}
const stopped=collisions247(r,prevFoot247,dt,speed);
moveVelos(r,dt,speed);
if(stopped)return;
r.list=r.list.filter(o=>o.x>-40)
}
function summit(x,y,z){
 at(x,y,z,()=>{
 tri(grad(0,166,'#fff6df','#eef9ff','#8db5df'),-163,165,-77,68,-61,64,-41,33,-31,36,0,0,25,20,34,19,70,66,87,72,159,165);
 tri('#698bc0',0,0,25,20,34,19,70,66,87,72,159,165,72,165,21,73,27,97,-16,132,7,53,-8,66,6,25);
 tri('#abc9ef',2,5,33,40,34,29,94,117,56,88,61,108,24,53,23,67);
 tri('#ffffff',-6,7,-35,48,-39,41,-95,112,-52,80,-60,98,-19,44);
 tri('#9ab6da',-41,34,-79,108,-53,76,-58,91,-30,52);
 tri('#6485b3',-23,77,-45,126,-27,112,-31,131,-11,94);
 tri('#dfedff',34,20,59,59,50,52,71,87,36,42)
 })
}
function lifts(y,d){
 const line=x=>y-x*.167+8*sin(x*Math.PI/390);
 for(let j=0;j<2;j++){
 ctx.beginPath();ctx.moveTo(-5,line(-5)+j*6);ctx.quadraticCurveTo(195,y-17+j*6,395,line(395)+j*6);ctx.lineWidth=1.6;ctx.strokeStyle='#233e61';ctx.stroke()
 }
 let p=459-(d*.23+163)%540,h=line(p);
 tri('#2f506a',p-6,392,p-3,h,p+3,h,p+7,392);rect(p-2,h,2,390-h,'#92bad2');
 rect(p-17,h-3,34,6,navy,2);rect(p-16,h-6,32,4,white,2);
 for(let j of [-11,11])dot(p+j,h+3,4,navy);
 for(let j=0;j<4;j++){
 let x=(j*151+58+clock*21+604-(d*.23)%604)%604-47;
 at(x,line(x),.93,()=>{
 ctx.rotate(.045*sin(clock*2+j));ribbon(navy,3,-4,0,6,0,0,8,0,16);
 rect(-21,13,42,34,navy,10);rect(-19,15,38,30,j%2?'#faac28':'#ed3644',9);
 rect(-19,18,38,17,grad(18,17,'#122746','#4286ad'),5);
 for(let i of [-11,1,12]){dot(i,28,3,navy);rect(i-4,31,8,4,navy,2)}
 for(let i of [-6,7])rect(i,18,2,18,'#dcf5ff');
 ribbon('#caefff',2,-16,27,-10,21);rect(-17,12,34,5,white,3);rect(-13,38,26,2,white,1)
 })
 }
}
function skiWorld(d,night=false){
 rect(0,0,390,680,night?grad(0,380,'#071337','#214b89','#995e9e'):grad(169,174,'#3289d0','#9bdeff','#fff0d4'));
 if(!night)polarSky(202);else dot(70,115,21,'#fff4c7');
 if(night)for(let i=0;i<55;i++)dot(i*173%390,i*49%259,1+sin(clock+i)*.6,white);
 for(let i=0;i<6;i++){let x=(470+i*109+clock*3)%654-104,y=night?170+i*13:220+i%3*21;rect(x,y,83,5,'#ffffff76',3);rect(x+21,y-5,33,7,'#ffffff80',5)}
 for(let j=0;j<2;j++){
 let x=j*600-(d*.038)%600;
 summit(x-44,239,.98);summit(x+177,215,1.16);summit(x+381,248,.85);summit(x+509,200,1.15)
 }
 tri('#6e99c2',0,294,119,337,240,313,390,271,390,414,0,414);
 for(let i=0;i<56;i++){let x=425-(i*9+d*.105)%504,y=354+15*sin(x/80);tri('#457b98',x-12,y,x,y-29-i%6*4,x+12,y)}
 rect(0,349,390,166,grad(349,140,'#abcfed','#ffffff','#addaf5'));
 tri('#eefaff',0,307,140,351,244,350,390,317,390,378,0,391);
 for(let j of [-1,1]){
 ctx.beginPath();ctx.moveTo(214+j*2,327);ctx.bezierCurveTo(326,335,60,357,215+j*9,373);ctx.bezierCurveTo(322,394,218,410,145+j*18,437);ctx.strokeStyle='#8abbdf';ctx.lineWidth=2;ctx.stroke()
 }
 if(!night){
 rect(0,206,390,197,grad(206,197,'#88579500','#4d419e55','#213f8655'));
 mountainRail240(d,320);village(d,362)
 }
 lifts(night?161:254,d);
 for(let j=0;j<7;j++){
 let x=475-(j*82+d*.47)%574;
 if(j%3!==2)cityPine(ctx,x,393+j%3*10,.55+(j%4)*.12)
 }
 rect(0,403,390,106,grad(403,101,'#d6edff','#fbffff','#98c8ee'));
 for(let j=0;j<8;j++){
 let x=461-(j*73+d*.78)%584;
 ribbon('#514168',2,x-73,389,x-35,395,x,389);
 for(let m=0;m<5;m++){dot(x-m*14.6,390+5*sin(m*.628),2.5,[gold,mint,'#ff799d'][m%3])}ribbon('#f08a51',2,x-73,401,x-35,406,x,401);
 for(let k=1;k<10;k++){let v=5*sin(k*.314);rect(x-k*7.3,389+v,1,12,'#ec916a')}
 rect(x-2,383,4,28,'#c94237',2);rect(x-2,385,4,6,white);
 if(j%2===0)tri(j%4?red:navy,x-2,384,x-2,367,x-26,370)
 }
 for(let i=0;i<21;i++){let x=418-(d+31*i)%651;rect(x,418+i*17%65,9+i%5*3,1.5,'#8cbbdf88',1)}
 for(let y of [461,467,486])ribbon('#96c2e3',2,0,y,390,y-6);
 for(let j=0;j<19;j++)dot(425-(d+29*j)%551,518+4*sin(j*6),30,white);
 if(night){rect(0,189,390,321,'#19337548');rect(0,485,390,195,grad(485,185,'#12305900',navy))}
 for(let i=0;i<44;i++)dot((i*79+clock*4+12*sin(clock+i))%390,(night?0:170)+(i*127+clock*(18+i%23))%(night?460:264),.6+i%3*.46,'#ffffffcc')
}
function arrival(t){
 const move=smooth((t-.67)/2.31),near=smooth((t-1.62)/1.08),z=1+move*.72+near*1.61;
 const open=smooth((t-1.46)/.66),walk=cl(t/2.35),step=1-(1-walk)**1.58;
 ctx.save();ctx.translate(195,340);ctx.scale(z,z);ctx.translate(-195+Math.min(91*move,194*(1-1/z)),-340-17*move);
 skiWorld(0,true);chalet(open);
 const foot=(v)=>[12+92*v+12*sin(Math.PI*v),485-64*v-28*v**6];
 const [x,y]=foot(step),enter=smooth((t-1.92)/.68);
 for(let j=0;j<11;j++){
  const p=j/11;if(p>=step)break;
  const [a,b]=foot(p),k=j%2?1:-1;
  at(a+k*4,b+3,1,()=>{ctx.rotate(-.45);rect(-4,-1,9,4,'#779ac0',2);rect(-4,2,8,1,white,1)});
  const w=cl((step-p)*7);
  if(w<1)for(let i=0;i<5;i++)dot(a-w*(5+i*2),b-(4+i)*sin(w*3.14),1.65-w,white)
 }
 ctx.save();ctx.globalAlpha=1-smooth((t-2.2)/.42);
 at(x,y,1,()=>{ctx.scale(1,.16);dot(0,0,22-9*enter,'#38264160')});
 actor(false,x,y,116-27*step-25*enter,true,false);ctx.restore();
 for(let j=0;j<41;j++){
  let u=(j*.629+t*(.099+.008*(j%6)))%1;
  dot((j*79+cos(clock+j)*20+390)%390,u*565,.7+j%4*.49,'#fffdfabf')
 }
 ctx.restore();ctx.globalAlpha=smooth((t-2.47)/.53);rect(0,0,390,680,'#fff0c1');ctx.globalAlpha=1
}

// The race is clipped to 169–495. The intro keeps its own night scenery.
// Cache the long panoramic strips, then move each at its own depth.
const raceView=(()=>{
 let sky,mountains,forest,rail,villas,pines,bank,train,cabins;
 const W=780,tau=Math.PI*2,wrap=(a,n)=>(a%n+n)%n;
 function strip(w,top,bottom,paint){
  const prev=ctx,c=document.createElement('canvas');
  c.width=w*2;c.height=(bottom-top)*2;
  try{
   ctx=c.getContext('2d');ctx.scale(2,2);ctx.translate(0,-top);ctx.lineCap=ctx.lineJoin='round';paint()
  }finally{ctx=prev}
  return (x=0,y=0)=>ctx.drawImage(c,x,top+y,w,bottom-top)
 }
 function tile(image,shift){let x=-wrap(shift,W);image(x);if(x+W<390)image(x+W)}
 function oval(x,y,w,h,c){ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,tau);ctx.fillStyle=c;ctx.fill()}
 function curve(c,w,...a){
  ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.bezierCurveTo(...a.slice(2));ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke()
 }
 function dawn(){
  rect(0,168,390,200,grad(168,117,'#286cbc','#70bee8','#ffdfc4','#ffce96'));
  const light=ctx.createRadialGradient(103,220,13,103,220,93);
  light.addColorStop(0,'#ffecb5');light.addColorStop(.42,'#fff6dc74');light.addColorStop(1,'#ffeaa400');
  dot(103,220,93,light);dot(103,220,17,'#fffdea');
  for(let i=0;i<21;i++){
   let a=i*2.39;tri('#fffdf512',103+15*cos(a),220+15*sin(a),103+94*cos(a+.12),220+94*sin(a+.12),103+72*cos(a+.26),220+72*sin(a+.26))
  }
 }
 function peak(x,y,z){
  at(x,y,z,()=>{
   tri(grad(0,125,'#fff6e7','#ffe5cb','#c0def9','#7f9fc8'),-132,119,-110,84,-79,61,-73,50,-66,51,-50,25,-40,31,-30,20,-24,20,-13,6,-9,8,0,0,14,17,20,16,39,42,46,44,50,37,64,53,75,56,86,68,102,73,142,123);
   tri(grad(0,114,'#9acaf5','#4c73af','#7693bc'),0,0,14,17,20,16,39,42,46,44,50,37,64,53,75,56,86,68,102,73,142,123,36,120,-12,72,2,66,-11,46,-2,23);
   tri('#3e608e',-2,9,9,25,15,27,27,51,37,53,65,87,24,64,33,76,14,61,-5,29);
   tri('#eaf9ff',0,0,9,22,17,27,18,33,27,46,11,35,5,22,-1,15,-9,34,-8,22,-20,35);
   tri('#c0dbf9',20,16,42,48,50,37,58,55,87,76,66,66,72,76,40,58,31,50,37,54,26,39);
   tri('#f7f4f6',-51,28,-40,31,-25,20,-49,52,-42,38,-63,60);
   tri('#8ca8d4',-50,26,-38,36,-54,57,-50,48,-66,69,-62,55,-75,65,-70,53,-63,54);
   tri('#6088b7',-27,28,-43,59,-24,45,-39,78,-32,73,-64,105,-43,75,-56,78,-40,55);
   tri('#f6fbff',-91,89,-65,74,-70,83,-49,72,-73,97,-58,89,-90,111);
   tri('#c1d4ee',-12,46,-15,61,-8,53,20,96,-3,80,-7,89,-20,77,-44,100);
   tri('#f9f1ea',-1,38,12,63,32,77,24,76,53,101,20,83,7,70);
   for(let i=0;i<30;i++){
    const a=(i%5)*4+i*11%9,b=37+(i*13)%44,u=(i%2?-1:1);
    ribbon(i%3?'#f8ffff82':'#456aa570',.85,u*(a+b*.21),b,u*(a+b*.21+2),b+4,u*(a+b*.21+6),b+7)
   }
  })
 }
 function alps(){
  for(const dx of [-W,0,W])for(const [x,y,z] of [[24,218,.94],[145,242,.69],[306,234,.89],[504,224,1.02],[644,208,1.18],[761,244,.66],[213,194,1.28],[389,225,1.04]]){
   if(x+dx> -180&&x+dx<W+180)peak(x+dx,y,z)
  }
  rect(0,257,W,93,grad(257,85,'#d3efff00','#c3e3ff90','#f4f5ff'))
 }
 function hillside(){
  for(let n=0;n<3;n++){
   const horizon=x=>288+n*17+14*sin(tau*x/W*3+n)+13*cos(tau*x/W*2+n*.4);
   let p=[];
   for(let x=0;x<=W;x+=5)p.push(x,horizon(x));
   tri(['#8badd2','#7598bc','#b7d3ee'][n],...p,W,390,0,390);
   for(let i=-3;i<159;i++){
    const x=i*5,y=horizon(x),h=6+wrap(i*7+n*4,13)+n*3;
    if((i+3*n)%13===0)continue;
    tri(['#7f9dc1','#547ea8','#5f8ead'][n],x-4,y+3,x,y-h,x+5,y+5);
    tri('#f3ffff90',x-4,y,x,y-h,x-.7,y-5)
   }
  }
  rect(0,317,W,65,grad(317,42,'#e1f4ff00','#d0e2f5'))
 }
 function bridge(){
  const y=311;
  for(let x=-65;x<W;x+=65){
   rect(x-4,y,9,49,'#445b86');rect(x-4,y,3,49,'#a5b4c9');
   for(const [dy,c,w] of [[0,'#49608a',9],[1,'#bacadd',2]]){
    ctx.beginPath();ctx.arc(x+32.5,y+33+dy,32.5,Math.PI,tau);ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke()
   }
   for(let i=0;i<17;i++){
    const a=i*.187;
    ribbon('#485982',.8,x+32.5+32.5*cos(a),y+33-32.5*sin(a),x+32.5+36*cos(a),y+33-36*sin(a))
   }
   rect(x-7,y+24,14,4,'#7f92aa');rect(x-7,y+23,14,2,white)
  }
  rect(0,y-5,W,8,'#495878');rect(0,y-6,W,2,white);
  for(let j=0;j<120;j++)rect(j*6.5,y-9,.9,5,'#535f83');
  rect(0,y-9,W,1,'#676889')
 }
 function express(){
  for(let i=0;i<4;i++)at(36+i*63,0,1,()=>{
   rect(-33,-4,65,3,'#293450');rect(-31,-17,62,15,'#b32139',3);
   rect(-31,-16,62,11,'#ef4246',3);rect(-30,-18,59,3,white,1);
   rect(-31,-7,62,1.5,'#ffdb8e');rect(-31,-14,60,6,'#27406b',1);
   for(let j=0;j<7;j++){
    let a=j*8-28;rect(a,-13,6.5,4.5,j===6&&i===3?'#8cdcff':'#ffe9a5',.8);
    dot(a+2,-10,1.2,'#795267')
   }
   if(i===3){
    tri('#e84348',24,-17,31,-16,37,-7,37,-3,24,-3);
    tri('#173961',26,-15,31,-15,34,-10,27,-10);
    dot(35,-6,2,'#fff4bd');tri('#ffefbb87',35,-6,78,-13,78,0)
   }
   for(let u of [-24,-17,17,24])dot(u,-1,2.1,'#304166')
  })
 }
 function cabin(color){
  ribbon('#253b62',2.3,-6,.9,5,-.7,0,7,0,15);
  for(let x of [-4,4]){dot(x,-.15*x,2,'#263961');dot(x,-.15*x,.9,'#a2d5e5')}
  rect(-18,12,36,28,'#213b5e',8);rect(-16.5,13,33,25,color,7);
  rect(-16,16,32,14,grad(16,14,'#152745','#4097b8','#87d2db'),4);
  for(let x of [-10,1,11]){dot(x,24,2.6,'#1e3657');rect(x-3,26,7,4,'#193455',2)}
  tri('#fff8d68c',-15,25,-8,16,-4,16,-14,29);tri('#f7ffff64',1,29,11,16,14,17,5,29);
  for(let x of [-6,6])rect(x,16,1.4,14,'#b8dcf1');
  rect(-14,11,27,4,white,2);rect(-13,32,26,2,'#fff5d7',1);
  for(let x of [-12,12])dot(x,36,1.1,gold)
 }
 function cable(d,t){
  const pos=x=>237-.174*x+5*sin(x*.009),p=wrap(394-d*.19,465)-35;
  const post=pos(p);
  tri('#365170',p-7,368,p-3,post,p+3,post,p+7,368);
  ribbon('#8cb3c8',2,p-1,post,p-3,367);
  rect(p-19,post-2,38,5,'#314865',2);rect(p-18,post-4,36,3,white,1.5);
  for(let i of [-12,12])dot(p+i,post+3,4,'#243d60');
  for(let j of [-1,1]){
   ctx.beginPath();
   for(let x=-8;x<=400;x+=8)ctx.lineTo(x,pos(x)+j*3);
   ctx.strokeStyle=j>0?'#20395b':'#415f7e';ctx.lineWidth=j>0?1.55:1;ctx.stroke();
   let x=wrap((j>0?49:185)+j*t*20-d*.19+42,290)-42;
   for(;x<425;x+=290){
    at(x,pos(x)+j*3,j>0?1:.69,()=>{ctx.rotate(.048*sin(2.1*t+x*.023));cabins[+(j>0)](-21)})
   }
  }
 }
 const houses=[[48,362,.65],[169,353,.84],[267,358,.67],[375,364,.89],[467,345,.55],[528,364,.81],[692,360,.94]];
 function town(){
  for(let x=-24;x<820;x+=12)cityPine(ctx,x,354,.19+.13*cos(x*.3));
  for(let x=-50;x<840;x+=30)oval(x,376+4*cos(tau*x/W*2),64,33,'#cae1f8');
  for(const [x,y,z] of houses)at(x,y,z,()=>{
   rect(-40,-41,81,42,'#8a4d4e',3);rect(10,-38,31,39,'#5f3e58');
   rect(22,-58,9,27,'#57384a');rect(19,-61,14,4,white,2);
   tri('#a35343',-40,-33,-15,-59,12,-33,12,0,-40,0);
   for(let i=0;i<8;i++)rect(-40,-i*4,81,1.5,'#40254455');
   for(let a of [-35,-20,-5,16,29]){
    rect(a-2,-27,13,18,'#422e4b',1.5);rect(a,-25,9,14,grad(-25,14,'#fff1aa','#ffa052'),1);
    rect(a+4,-25,1,14,'#8e4749');rect(a,-19,9,1.5,'#8e4749');rect(a-2,-12,13,3,white,1.5)
   }
   rect(-42,-13,55,3,'#503145');rect(-42,-14,55,2,white);
   for(let i=-41;i<14;i+=5)rect(i,-11,2,10,'#51384b');
   tri('#4c3349',-48,-29,-15,-61,16,-61,48,-30,14,-29,-15,-52,-44,-26);
   tri('#91b4de',-15,-64,15,-64,48,-35,15,-35);
   ribbon('#e8f5ff',6,-47,-33,-15,-64,16,-64,47,-35,16,-35,-15,-64);
   ribbon('#fffaef',4,-47,-35,-15,-66,16,-66,47,-37);
   dot(-15,-38,5,'#64303d');dot(-15,-38,3.6,gold);
   for(let i=0;i<8;i++)dot(16+i*4,-30,1.15,i%2?gold:'#acfcff');
   oval(0,0,50,4,white)
  });
  for(let x=-42;x<853;x+=39)oval(x,388+4*cos(tau*x/W*3),63,27,'#eaf8ff')
 }
 function grove(){
  for(const [x,z] of [[14,.71],[42,.37],[128,.43],[164,.28],[215,.6],[312,.32],[339,.52],[362,.82],[456,.41],[512,.66],[560,.28],[602,.4],[707,.78],[765,.33]]){
   for(const X of [x-W,x,x+W])if(X>-30&&X<W+30){cityPine(ctx,X,385,z);oval(X,385,z*41,4,'#f9feff')}
  }
  for(let x=-50;x<845;x+=30)oval(x,411+5*sin(tau*x/W*3),65,32,'#d2e9fb');
  for(let x=0;x<W;x+=260){
   let a=x+82;rect(a-2,332,4,63,'#365071');rect(a-1,332,1,63,'#96bad7');
   tri('#253651',a-10,323,a,315,a+10,323,a+6,339,a-6,339);
   rect(a-6,324,12,12,'#ffe5a3',2);rect(a-1,324,1,12,'#ae6243');
   ribbon(white,3,a-10,322,a,315,a+10,322);cityGlow(ctx,a,329,26,'#ffdd74')
  }
 }
 function slope(){
  rect(0,404,W,99,grad(404,93,'#aed3ee','#e3f6ff','#fffcf3','#c2dff6','#96baec'));
  for(let x=0;x<W;x+=78){
   curve('#6b5772',1.7,x,388,x+19,398,x+59,398,x+78,388);
   for(let j=1;j<6;j++){
    const a=x+j*13,y=388+7.5*sin(j*Math.PI/6);
    tri(j%2?'#ef6667':'#3698ae',a-4,y,a+4,y,a+1,y+8)
   }
   rect(x-2,381,4,26,'#ac3743',2);rect(x-2,385,4,6,white);dot(x,381,3,white);
   tri('#7398c04d',x-3,406,x+4,406,x+43,414,x+34,414)
  }
  rect(W-2,381,2,26,'#ac3743');rect(W-2,385,2,6,white);dot(W,381,3,white);
  for(let x=-39;x<=W+39;x+=39)oval(x,411+cos(tau*x/W*4)*2,35,5,white);
  for(let j=0;j<5;j++)for(let i=0;i<2;i++){
   ctx.beginPath();for(let x=0;x<=W;x+=6)ctx.lineTo(x,420+j*14+i*1.3+(j<2?3:5)*sin(tau*x/W*(j%2+1)+j));
   ctx.strokeStyle=i?'#ffffffba':'#719bcc72';ctx.lineWidth=1.1;ctx.stroke()
  }
  for(let i=0;i<360;i++){
   let x=(i*43.31)%W,y=414+(i*37.21)%73;
   oval(x,y,i%9*.66,.55,i%3?'#ffffffbe':'#739ac344')
  }
  for(let i=-2;i<22;i++){
   let x=i*39,y=504+4*sin(i*tau/5);
   oval(x,y,43,22,'#f9fdff');oval(x,y+6,41,21,'#c8e5fa')
  }
 }
 function cache(){
  sky=strip(390,168,368,dawn);mountains=strip(W,184,356,alps);
  forest=strip(W,225,386,hillside);rail=strip(W,301,364,bridge);
  villas=strip(W,288,390,town);pines=strip(W,289,414,grove);
  bank=strip(W,370,500,slope);train=strip(304,-20,4,express);
  cabins=['#e08c22','#e63342'].map(c=>strip(42,-4,43,()=>at(21,0,1,()=>cabin(c))))
 }
 return function raceView(r){
  if(!sky)cache();
  const d=r.d,t=clock;
  sky();
  for(let i=0;i<7;i++){
   const x=wrap(151*i+t*3-d*.009,540)-70,y=186+(i*17)%62;
   tri('#fffcefaa',x-58,y,x-28,y-2,x-19,y-5,x-6,y-4,x+3,y-8,x+15,y-7,x+31,y-3,x+54,y-1,x+15,y+1);
   oval(x+19,y+4,16,.65,'#fff9eeba')
  }
  tile(mountains,d*.023);tile(forest,d*.074);tile(rail,d*.124);
  train(wrap(297+t*64-d*.124,875)-304,303);
  cable(d,t);
  for(const [x,y,z] of houses){
   const px=wrap(x+z*26-d*.24+65,W)-65;
   if(px< -6||px>451)continue;
   for(let j=0;j<7;j++){
    const a=wrap(t*.46+j/7+x,1);
    dot(px-19*a+3*sin(a*8),y-z*60-a*32,z*(3+8*a),'rgba(255,249,235,'+.44*(1-a)+')')
   }
  }
  tile(villas,d*.24);tile(pines,d*.44);tile(bank,d);
  for(let i=0;i<74;i++){
   const z=(i%5+1)/5,x=wrap(i*137.27-d*.2*z+8*sin(t*1.8+i)-t*z*16,404)-7,y=wrap(i*79.5+t*(14+24*z),340)+162;
   dot(x,y,.35+z*1.12,i%3?'#ffffffb0':'#ffffffed')
  }
  for(let i=0;i<6;i++){
   let a=sin(t*3.7+i*8.49);
   if(a>.6)star(wrap(i*97-d+22,540),421+(i*17)%62,7*(a-.6),white)
  }
 }
})();
function activeEffects243(r){
 let buffs=[r.snacks?.[1]?'4-й выстрел ×2':'',r.snacks?.[2]?'Приз +25%':'',has(1003)?'+'+power(1003)+' ❄':'',has(1002)?'Посох ×'+power(1002):has(5)?'Заморозка':'',has(1001)?'Сбор ×'+power(1001):has(3)?'Магнит':'',r.twice>r.t?'Ёлка ×'+power(6):'',r.fly>r.t?'Сани':'',r.fast>r.t?'Коньки':''].filter(Boolean);
 return buffs
}
function hint243(r,ready){
 const b=r.boss;
 return r.down?(r.down.rise?'Педя встаёт… Велос догоняет!':'Велос догоняет! Жми «Подняться»'):r.retry?'Вставай и перепрыгивай!':ready?(r.training247?'Тренировка · без наград':'Готов к забегу?'):b?bossTip247(r):r.list.some(o=>o.rider&&o.x>85)?'Перепрыгни спортсмена!':'Лови снежинки и разбивай преграды'
}
function updateStats243(r,ready,b,wait,hint){
 const nodes=r.nodes243,seconds=Math.floor(r.t-(r.training247?r.length247:0)),gap=Math.ceil(r.gap);
 const visible=r.list.some(o=>o.flake&&o.x>80);
 const key=[ready,save.cash,r.guard247,Math.floor(r.t*10),r.hp,r.shield,r.fps,r.n,b,gap,hint,visible,wait].join('/');
 if(nodes.cash.dataset.last===key)return;
 nodes.cash.dataset.last=key;
 function show(k,value){
  const node=nodes[k];
  if(node.textContent!==value)node.textContent=value
 }
 const buffs=activeEffects243(r),money=cash();
 show('cash',money);nodes.cash.classList.toggle('large243',money.length>12);
 show('stage',r.training247?'Тренировка':'Этап '+r.n);
 show('time',Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0'));
 show('fps',(ready?'—':r.fps||'…')+' FPS');
 if(nodes.life.dataset.hp!==String(r.hp)){
  nodes.life.innerHTML=r.crown248?'❤️ × '+r.hp:stickers245(r.hp);nodes.life.dataset.hp=String(r.hp);
  nodes.life.setAttribute('role','img');nodes.life.setAttribute('aria-label','Жизни '+r.hp+' из '+(r.crown248?10:5))
 }
 show('armor',r.shield?'Щит: '+r.shield+'/10':'');
 show('effect',buffs[Math.floor(r.t/2)%buffs.length]||'');
 show('gap','Отрыв: '+gap);
 nodes.gap.style.color=gap<=45?'#ff9388':gap<=75?'#ffdb80':'#d6e6f4';
 show('boss',b?(r.n===11?'Секретный':'Босс №'+r.n):'До босса');
 show('bossValue',b?b+' / '+r.max:wait+' с');
 nodes.bossFill.style.transform='scaleX('+cl(b?b/r.max:r.t/r.length247)+')';
 if(r.training247){
  show('flake',r.guard247?'Щит босса':'Время на удар');
  show('flakeValue',r.guard247?r.guard247+' / '+r.guardMax247:Math.max(0,r.open247).toFixed(1)+' с');
  nodes.flakeFill.style.transform='scaleX('+cl(r.guard247?r.guard247/r.guardMax247:r.open247/(2.7-r.n*.014))+')'
 }else{
 show('flake',visible?'Снежинка':'До снежинки');
 show('flakeValue',visible?'Лови!':Math.max(0,Math.ceil(r.next-r.t))+' с');
 nodes.flakeFill.style.transform='scaleX('+cl(visible?1:1-(r.next-r.t)/15)+')';
 }
 show('hint',hint);
 const cue=U.querySelector?.('.keys243');
 if(cue)cue.dataset.cue=r.boss?(r.open247>0?'open':(r.list.find(o=>o.ball)||r.cast247)?.high?'high':r.list.some(o=>o.ball)?'low':''):''
}
function drawDashboard(r,ready,b,wait,label){
 const flake=Math.max(0,Math.ceil(r.next-r.t)),seconds=Math.floor(r.t);
 rect(0,0,390,125,'#101e33');
 rect(2,2,386,121,'#497799',15);rect(3,3,384,119,grad(3,119,'#203f62','#112743','#0c1a31'),14);
 function snowIcon(x,y,z){
  at(x,y,z,()=>{for(let i=0;i<6;i++){ctx.rotate(Math.PI/3);ribbon('#a6edff',2,0,0,0,11);ribbon('#d7faff',1.6,-3,7,0,4,3,7)}})
 }
 rect(9,8,145,31,'#0b1c34',10);
 snowIcon(27,23,1);
 label(num(save.cash),97,30,18,'#ffe594',102);
 at(172,23,1,()=>{
 ctx.beginPath();ctx.arc(0,1,7,0,7);ctx.lineWidth=1.8;ctx.strokeStyle=mint;ctx.stroke();
 ribbon(mint,2,-2,-9,2,-9);ribbon(mint,1.5,0,-3,0,1,3,2)
 });
 label(Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0'),208,29,15,white,47);
 label((ready?'—':r.fps||'…')+' FPS',262,28,11,'#bad0e5',51,600);
 rect(297,9,83,29,'#256080',9);
 tri('#fff',305,30,312,16,321,30);tri('#9edbfa',314,30,320,21,326,30);
 label('Этап '+r.n,352,28,13,white,49);
 for(let i=0;i<5;i++)at(19+i*18,55,.67,()=>{
  const {path}=trafficPen(ctx);
  path([[0,11],[-26,-6,-7,-15,0,-6],[7,-15,26,-6,0,11]],i<r.hp?'#ed3650':'#596982',white,1.6);
  dot(-6,-4,1.8,white)
 });
 if(r.shield){tri(ice,105,48,112,45,119,48,118,57,112,64,106,57);tri('#3588bf',112,48,117,50,116,56,112,61);label(r.shield,132,60,13,white,22)}
 const buffs=activeEffects243(r);
 let left=r.shield?148:103;
 const gap=Math.ceil(r.gap),tone=gap<=45?'#ff9388':gap<=75?'#ffdb80':mint;
 if(buffs.length)label(buffs[Math.floor(r.t/2)%buffs.length],(left+250)/2,60,13,mint,248-left,700);
 rect(255,42,125,26,'#091930',9);
 label('Отрыв: '+gap,317,60,15,tone,116);
 function gauge(x,title,value,v,tone,kind){
 rect(x,72,182,44,'#091930',10);
 if(kind==='ice')snowIcon(x+16,88,.78);
 else at(x+17,88,1,()=>{
 tri(tone,-10,-9,-4,-5,4,-5,10,-9,8,2,4,7,-4,7,-8,2);
 ribbon(navy,2,-5,-1,-2,1);ribbon(navy,2,5,-1,2,1)
 });
 ctx.textAlign='left';ctx.fillStyle='#e5f3ff';ctx.font='700 13px system-ui,sans-serif';ctx.fillText(title,x+31,93,b&&kind==='boss'?78:95);
 ctx.textAlign='right';ctx.font='800 14px system-ui,sans-serif';ctx.fillStyle=tone;ctx.fillText(value,x+172,93,b&&kind==='boss'?64:48);
 rect(x+10,102,162,7,'#28425c',4);
 let width=162*cl(v);
 if(width>0){rect(x+10,102,width,7,tone,4);rect(x+10,102,width,2,'#ffffff50',1)}
 }
 gauge(10,b?(r.n===11?'Секретный':'Босс №'+r.n):'До босса',b?b+' / '+r.max:wait+' с',b?b/r.max:r.t/r.length247,b||wait<=3?'#ff7c78':'#ffc268','boss');
 const visible=r.list.some(o=>o.flake&&o.x>80);
 if(r.training247)gauge(198,'Щит босса',r.guard247+' / '+r.guardMax247,r.guard247/r.guardMax247,ice,'ice');
 else gauge(198,visible?'Снежинка':'До снежинки',visible?'Лови!':flake+' с',visible?1:1-(r.next-r.t)/15,'#6de3ff','ice')
}
function racePanel(r){
 let ready=state==='ready',b=r.boss,wait=Math.max(0,Math.ceil(r.length247-r.t));
 rect(0,0,390,680,'#101e33');rect(2,2,386,531,'#506c86',14);rect(3,3,384,529,'#1e3049',13);
 function panel(y,h,c){rect(7,y,376,h,'#506f89',h*.38);rect(8,y+1,374,h-2,c,h*.38)}
 function label(str,x,y,size,color,width,weight=800){
 ctx.textAlign='center';ctx.font=weight+' '+size+'px system-ui,sans-serif';ctx.fillStyle=color;ctx.fillText(str,x,y,width)
 }
 const hint=hint243(r,ready);
 if(r.nodes243?.cash)updateStats243(r,ready,b,wait,hint);
 else{
  drawDashboard(r,ready,b,wait,label);
  panel(455,25,'#122639');label(hint,195,472,12,white,360)
 }
 ctx.save();ctx.beginPath();ctx.roundRect(2,125,386,326,10);ctx.clip();ctx.translate(0,-44);raceView(r)
}
let applause=-10;
function spray(x,y,c){
 R.fx.push({x,y,c,start:R.t});
 if(R.fx.length>8)R.fx.shift()
}
function glitter(r){
 for(let f of r.fx){
  let u=(r.t-f.start)/.48;if(u>=1)continue;
  for(let j=0;j<13;j++){
   let a=j*2.4,v=48+j%4*13;
   star(f.x+cos(a)*u*v,f.y+sin(a)*u*v-60*u+70*u*u,5*(1-u),j%3?f.c:white)
  }
 }
}
function breath242(x,y,big,t){
 const cycle=(t*1.35+(big?.45:0))%1;
 if(cycle>.72)return;
 for(let j=0;j<7;j++){
  const v=cycle/.72-j*.044;if(v<=0)continue;
  dot(x+(big?29:19)+v*(12+j%3*5),y-(big?73:63)-17*v+sin(j*4+v*3)*3,1.2+v*(4+j%4),'rgba(250,255,255,'+(.56*(1-v))+')')
 }
}
function powder(r){
 // Imprints and little puffs follow foot contact in world coordinates.
 if(r.fly>r.t||(has(8)&&R.t<power(8))||r.fast>r.t)r.marks=[];
 if(state==='run'&&!r.down&&r.fly<=r.t&&!(has(8)&&R.t<power(8))&&r.fast<=r.t){
  const marks=r.marks??=[];
  for(const [x,y,big] of [[110,r.y,false],[velosX(r),r.velosY,true]]){
   const key=big?'bigStep':'littleStep',id=Math.floor(r.d/(big?65:60));
   if(y>4||r[key]===id)continue;
   r[key]=id;marks.push({d:r.d,x:x-4,y:447+(id%2)*4,side:id%2?1:-1})
  }
  r.marks=marks.filter(m=>m.x-r.d+m.d> -22)
 }
 for(const m of r.marks||[])at(m.x-r.d+m.d,m.y,1,()=>{
  ctx.rotate(m.side*.12);
  rect(-9,0,18,4,'#5f9ac28a',2);rect(-8,3,17,1.4,white,1);
  for(let i=-2;i<3;i++)rect(i*3-1,1,1,2,'#badffe')
 });
 for(let [x,height] of [[velosX(r),r.velosY],[108,r.y]]){
  at(x,446,1,()=>{ctx.scale(1,.14);dot(0,0,32-height*.1,'#325d8c50')});
  if(state!=='run'||r.down||height>5)continue;
  for(let j=0;j<12;j++){let u=(r.t*2.8+j/12)%1;
   dot(x-8-42*u,444-(9+j%4*4)*sin(u*3.14),3.7*(1-u),j%2?'#9dd6ff':white)
  }
 }
}
function crystal(){
 ctx.translate(0,3.4*sin(clock*4.5));ctx.rotate(clock*1.55);
 dot(0,0,27+sin(clock*4)*2,'#b4faff90');dot(0,0,24.5,white);
 dot(0,0,23,'#215288');dot(0,0,21,grad(-20,40,'#6efaff','#1375de','#2d409b'));
 for(let j=0;j<6;j++){ctx.rotate(Math.PI/3);ribbon(white,2.5,0,0,0,17);ribbon(white,2,-5,12,0,8,5,12)}
 star(-15,-16,4+sin(clock*7)*2,gold)
}
function fireworks(){
 let t=clock-applause;if(t>3)return;
 for(let i=0;i<65;i++){
  let u=t-i%7*.1;if(u<0)continue;
  let x=195+sin(i*21)*u*170,y=220-(120+i%8*16)*u+136*u*u;
  if(y>475)continue;
  at(x,y,1,()=>{ctx.rotate(i+u*5);rect(-2,-5,4,10,[red,gold,mint,ice][i%4],1)})
 }
}
function trophy(n){
 const paths=[
 '<path fill="#59caff" d="M40 5L70 16V36Q68 59 40 74Q12 59 10 36V16Z"/><path fill="#20509b" d="M40 14L62 22V36Q60 52 40 64Q20 52 18 36V22Z"/><path fill="#ffe991" d="M27 48V30H33V35H37V25H43V35H48V30H54V48Z"/>',
 '<path fill="#7afaff" d="M40 72L6 35L13 15L30 11L40 20L50 11L67 15L74 35Z"/><path fill="#407de9" d="M6 35H74L40 72Z"/><path fill="#c8ffff" d="M40 20L55 35L40 72L25 35Z"/><path fill="#fff" d="M13 15L25 35H6Z"/>',
 '<path stroke="#ffc448" stroke-width="8" d="M14 69L48 34"/><path fill="#349bea" d="M24 14L43 20L55 4L59 21L76 24L56 43L36 41Z"/><path fill="#fff38c" d="M56 12L36 29H48L42 43L63 24H53Z"/>'
 ];
 paths.push('<path fill="#f59332" d="M5 18L24 34L40 8L56 34L75 18L64 62H16Z"/><path fill="#ffe976" d="M16 54H64V66H16Z"/><path fill="#35ecff" d="M40 24L51 38L40 51L29 38Z"/>','<circle cx="40" cy="13" r="8" fill="#ef4056"/><circle cx="40" cy="62" r="10" fill="#ff9955"/><path fill="#ffd051" d="M10 58Q20 51 20 33C20 9 60 9 60 33Q60 51 70 58Z"/><path stroke="#ae5018" stroke-width="6" d="M18 50H62"/><path d="M31 24L27 39" stroke-width="5"/>');
 return '<svg aria-hidden="true" viewBox="0 0 80 80" fill="none" stroke="#e7ffff" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">'+paths[n-1000]+'</svg>'
}
function winterGlide247(x,y,big,kind,v,bend,drawBody){
 const size=big?1.12:1,board=kind==='board';
 at(x,y,size,()=>{
  ctx.rotate(-.10*Math.max(-1,Math.min(1,v/540)));
  const ink='#19283b',accent=big?'#ffb24d':'#48d9dc';
  if(board){
   ctx.beginPath();ctx.moveTo(-34,-6);ctx.quadraticCurveTo(-39,-7,-42,-13);ctx.quadraticCurveTo(-45,-1,-32,2);ctx.lineTo(33,2);ctx.quadraticCurveTo(45,0,45,-12);ctx.quadraticCurveTo(40,-6,33,-6);ctx.closePath();
   ctx.fillStyle=grad(-12,14,'#eafaff',accent,'#1c466e');ctx.fill();ctx.strokeStyle=ink;ctx.lineWidth=2;ctx.stroke();
   ribbon('#faffff',1.5,-30,-3,31,-3);
   for(const dx of [-28,25])ribbon('#faffff',2,dx,-5,dx+6,0);
  }else{
   for(const dx of [-12,12]){
    rect(dx-10,-3,23,3,'#1c3853',1.5);rect(dx-10,-1,23,1.5,'#d9f6ff',1);
    rect(dx-5,-6,3,4,accent,1);rect(dx+6,-6,3,4,accent,1);
   }
  }
  const pelvis=-23+9*bend;
  ctx.save();ctx.beginPath();ctx.rect(-65,-130,130,130+pelvis);ctx.clip();
  drawBody(-4,12+8*bend,94,0);ctx.restore();
  for(const dx of [-12,12]){
   ribbon(ink,13,-3,pelvis,dx+4,-15,dx,-9);
   ribbon('#345f99',9,-3,pelvis,dx+4,-15,dx,-9);
   rect(dx-7,-12,16,10,ink,3);rect(dx-6,-11,13,7,'#485667',2);
   ribbon(accent,2,dx-4,-9,dx+4,-9);
   if(board){rect(dx-9,-4,19,4,'#152d47',1.5);rect(dx-5,-10,3,7,'#b9e9f0',1);}
  }
 });
}
function play(){
let r=R;racePanel(r);powder(r);
if(r.boss){
let y=365+sin(r.t*4)*8;drawFight247(r,y);
if(r.ice>0){rect(227,y-79,146,157,'#9befff88',23);for(let j=0;j<8;j++)star(300+64*cos(j*.785),y+71*sin(j*.785),5,white)}
if(r.fire>.11)star(254,y-19,12,gold);
if(r.fire>.05)for(let j=0;j<7;j++){let f=cl((.155-r.fire)*10-j*.025);dot(140+f*146,(390-r.y)*(1-f)+y*f,7-j*.7,has(5)?ice:gold)}
}
for(let o of r.list)at(o.x,442-o.y,1,()=>{if(o.flake){crystal()}else if(o.ball){drawBolt247(o.high,r.t)}else prop(o.kind,o)})
if(has(1000)&&r.shield)at(79,397-r.y,1,()=>{ctx.beginPath();ctx.ellipse(0,0,77,58,0,0,7);ctx.strokeStyle='#41eaff';ctx.lineWidth=2;ctx.stroke();for(let j=0;j<6;j++)star(77*cos(clock+j*1.047),58*sin(clock+j*1.047),4,white)});
if(!r.boss&&r.held)at(156,411-r.y,1,()=>{
 const u=(clock*3.6)%1;
 ctx.beginPath();ctx.arc(-8,0,18+17*u,-1.14,1.14);ctx.strokeStyle='rgba(255,243,176,'+(1-u)+')';ctx.lineWidth=5*(1-u);ctx.stroke();
 star(0,0,12+3*sin(clock*16),gold);star(0,0,6,white)
});
let y=446-r.y;if(has(7))for(let j=0;j<5;j++)rect(0,y-35+j*6,94,6,[red,gold,mint,ice,'#ad61ff'][j]);
const vx=velosX(r),vy=446-r.velosY;
const airborneVelos=r.velosY>8,velosBend=r.velosBend||0;
 const vBody=(x,y,height,pose)=>actor(true,x,y,height,false,true,pose);
 const pBody=(x,y,height,pose)=>actor(false,x,y,height,false,true,pose);
 const sled=!r.down&&r.fly>r.t;
 const glide=!r.down&&((has(8)&&R.t<power(8))||r.fast>r.t);
 const kind=(has(8)&&R.t<power(8))?'board':'skate';
 if(sled)seatedSled247(vx,vy+2,true,vBody);
 else if(glide)winterGlide247(vx,vy,true,kind,r.velosV,velosBend,vBody);
 else if(!r.down&&velosBend>0)actor(true,vx,vy,116-52*smooth(velosBend),false,true,velosBend>.42?4:0);
 else actor(true,vx,vy,airborneVelos?97:116,state!=="ready"&&!airborneVelos,true,airborneVelos?3:0);
 ctx.globalAlpha=r.inv>0&&!r.down?.5:1;
 const airborne=r.y>8;
 if(r.down)fallenPedya(r.down);
 else if(sled)seatedSled247(110,y+2,false,pBody);
 else if(glide)winterGlide247(110,y,false,kind,r.v,r.bend247,pBody);
 else if(r.bend247>0)actor(false,110,y,99-44*smooth(r.bend247),false,true,r.bend247>.42?4:0);
 else actor(false,110,y,airborne?82:99,state!=="ready"&&!airborne,true,airborne&&!r.onTop247?3:0);
 ctx.globalAlpha=1;
 if(!r.down){
   if(r.crown248)at(110,y-100+44*r.bend247+(sled?19:0),1,()=>{
    ctx.shadowBlur=14;ctx.shadowColor=ice;
    for(let i=0;i<8;i++)star(40*cos(clock+i*.785),46+59*sin(clock+i*.785),3,ice);
    ribbon(gold,5,-13,-13,-10,-2,10,-2,13,-13,6,-7,0,-18,-6,-7,-13,-13);dot(0,-9,4,ice)
   });
   glitter(r);breath242(velosX(r),446-r.velosY,true,clock);breath242(110,y+44*r.bend247,false,clock)
}
if(r.until>r.t){let h=Math.max(211,y-139-12*(1.6-r.until+r.t)),wide=r.toast.length>14;ctx.font='900 '+(wide?14:17)+'px sans-serif';const w=Math.min(370,Math.max(112,ctx.measureText(r.toast).width+26));rect(9,h-20,w,30,navy,14);txt(r.toast,9+w/2,h+1,wide?14:17,gold)}
ctx.restore()
}
function intro(){time=-4.4;D.hidden=false;try{audio??=new AudioContext();audio.resume();bus?.disconnect();bus=audio.createGain();bus.connect(audio.destination)}catch{}ui('intro',button('Пропустить ›','skip'))}
function pause(){if(!R.training247)persist();R.held=R.duck247=false;R.attackPointer247=R.duckPointer247=null;ui('home','<div class="iceStack"><strong>Пауза · Этап '+R.n+' · '+cash()+'</strong>'+button('Продолжить','continue','hot')+button('Закончить забег','home')+'</div>')}
function act(id){
 if(!id||(!live253()&&(['film254','def248','defMenu251','defResult251'].includes(state)||(state==='store'&&page253))&&syncDefense261()))return;
 if(state==='film254'){if(id==='skip254')endFilm254();return}
 if(state==='defMenu251'&&id==='replay254'){playFilm254();return}
 if(winterClosed263()&&state!=='off'&&syncWinter263())return;
 if(id.startsWith('s253-')&&(state==='defMenu251'||state==='store'&&page253)){action253(id.slice(5));return}
 if(id==='leave251'&&['def248','defMenu251','defResult251'].includes(state)){
  state='off';page253='';def248=null;D.hidden=true;$('welcome').inert=false;defenseEntry251.focus();return
 }
 if(state==='def248'){defenseAct248(id);return}
 if(state==='defResult251'&&id==='def248'){chooseDefense251();return}
 if((state==='defMenu251'||state==='defResult251')&&/^mode250-[0-7]$/.test(id)){
  const mode=+id.slice(-1);
  road248=map253?[[-20,145],[115,145],[115,285],[307,285],[307,400],[64,400],[64,516],[316,516]]:[[-20,151],[302,151],[302,291],[85,291],[85,443],[316,443],[316,531]];
  pads248=[];
  page253='';
  def248={team:[...book253.team],map:map253,maxed:0,types:0,built:0,sales:0,ups:0,mode,total:waves256[mode],money:book253.relic?400:350,hp:book253.relic?7:5,limit:book253.relic?7:5,armor:0,wave:0,time:0,delay:15,flash:0,selected:-1,towers:[],foes:[],shots:[],note:''};
  defenseUI248();return
 }
 if(state==='home'&&id==='more248'){more249();return}
 if(state==='home'&&id==='paths249'){paths249();return}
 if(state==='home'&&/^lane248-[012]$/.test(id)){
  const i=+id.slice(-1),[label,n,bonus]=lanes248[i];
  ui('home','<div class="iceStack"><strong>'+label+' · '+n+' '+(n===3?'босса':'боссов')+' подряд<br>Бонус +'+num(bonus)+' ❄<br>Каждый этап расходует запасы как в забеге. Выход или поражение прерывает серию.</strong>'+button('Начать серию','series248-'+i,'hot')+button('Назад','home')+'</div>');return
 }
 if(state==='home'&&/^series248-[012]$/.test(id)){nextLane248({id:+id.slice(-1),wins:0});return}
 if(state==='home'&&id==='next248'&&R?.lane248){nextLane248(R.lane248);return}
 if(id==='advent2026'&&state==='home'){adventPage2026();return}
 if(state==='store'&&/^advent-(start|claim)-(26|27|28|29|30|31)$/.test(id)){const [,action,day]=id.split('-');if(action==='start')adventStart2026(+day);else adventClaim2026(+day);return}
 if(id==='bag247'){window.openBag247?.('winter');return}
 if(id==='bossPractice247'){practiceMenu247();return}
 if(state==='mini'){miniAct247(id);return}
 if(id==='minis247'){miniMenu247();return}
 if(id==='map247'){map247();return}
 if(state==='store'&&id.startsWith('level247-')){
  const n=Number(id.slice(9));if(!Number.isInteger(n)||n<1||n>unlocked247())return;
  save.stage=n;persist();startRun();controls(true);return
 }
 if(state==='store'&&id.startsWith('spar247-')){
  const n=Number(id.slice(8));if(peaks247[n])startRun(n);return
 }
 if(state==='roof'){roofAct245(id);return}
 if(id==='practice245'&&state==='home'){startRoof245(true);return}
 if(offer240){if(id==='ok240'||id==='cancel240')close240(id==='ok240');return}
 if(state==='wardrobe'){
  if(id==='share245'){share245();return}
  if(id==='hero245-0'||id==='hero245-1'){showLooks244(id==='hero245-1'?2:1);return}
  if(id==='back244'||id==='wear244'){
   if(id==='wear244'){save.pedya243=drafts245[0];save.velos245=drafts245[1]}
   home();
   U.querySelector?.('[data-id="looks"]')?.focus?.({preventScroll:true})
  }else if(id==='prev244'||id==='next244'){
   select244((trying244+(id==='prev244'?-1:1)+looks244.length)%looks244.length)
  }else if(/^try244-[0-9]+$/.test(id))select244(+id.slice(7));
  return
 }
 if(id==='looks'&&state==='home'){showLooks244();return}
 if(id==='awards'){awards240();return}
 if(state==='store'&&/^pack[0-3]$/.test(id)){offerPack240(+id[4]);return}
 if(state==='store'&&/^renew259-\d+$/.test(id)){
  const i=+id.split('-')[1];if(!expired(i)||!save.own.includes(i))return;
  const price=goods[i][1];if(save.cash<price){shop('Не хватает '+num(price-save.cash)+' ❄');return}
  save.cash-=price;save.seconds259[i]=120;save.equip=[...new Set([...save.equip,i])];persist();shop('Продлено на 120 секунд');return
 }
 if(state==='store'&&/^(up|take)[0-9]+$/.test(id)){preview240(+id.replace(/^up|^take/,''));return}
 if(tab==='treats'&&state==='store'&&/^(get|max)[012]$/.test(id)){
 const i=+id[3];if(id.startsWith('max'))quantity(i,Math.max(1,Math.floor(save.cash/treats[i][1])));else order(i,quantity(i));return
 }
if(state==='store'&&tab==='items'&&/^detail242-\d+$/.test(id)){
 const i=Number(id.slice(10));if(!tiers[i])return;
 top242=U.scrollTop;detail242=i;shop();
 U.querySelector?.('[data-id="all242"]')?.focus?.({preventScroll:true});return
}
if(id==='all242'&&detail242!==null){
 const i=detail242;detail242=null;shop();U.scrollTop=top242;
 U.querySelector?.('[data-id="detail242-'+i+'"]')?.focus?.({preventScroll:true});return
}
if(['items','treats','skins','packs'].includes(id)){detail242=null;tab=id;shop();return}
if(id==='transfer'){const y=U.scrollTop;save.transfer=save.transfer===false;persist();styleItems();shop();U.scrollTop=y;return}
if(id==='exit'){$('welcome').inert=false;state='off';D.hidden=true;bus?.disconnect();$('iceGo').focus()}
else if(id==='intro')intro();else if(id==='skip'||id==='home'){bus?.disconnect();home()}
else if(id==='gift'){if(today()!==save.day){save.day=today();save.cash+=500;persist();home('Подарок +500 ❄')}}
else if(id==='run'){startRun();controls(true)}else if(id==='begin')controls();else if(id==='rise')requestRise();else if(id==='pause')pause();else if(id==='continue')controls();else if(id==='store'){tab='items';detail242=null;shop()}else if(/^\d+$/.test(id))buy(+id)
}
$('iceGo').onclick=()=>{if(winterClosed263())return;$('welcome').inert=true;D.hidden=false;save.story240?home():intro()};
U.onclick=e=>e.target.closest('[data-id="groundTD"]')?placeTD(e):act(e.target.closest('button')?.dataset.id);
async function winterInvite49(){
 const match=/^#winter49=([A-Za-z0-9_-]{43})$/.exec(location.hash);
 if(!match)return;
 try{
  const proof=await colaDigest(await colaDigest(match[1]));
  if(proof!=='0cd1e1d976dfb6f3f09739a3664d0d320814d702776b54b27d114075b6e69ec9'||location.hash!==match[0])return;
  if(state!=='off'||active){alert('Открой ссылку заново из главного меню.');return}
  const previous=JSON.parse(localStorage.getItem(K)||'{}');
  if(!previous||typeof previous!=='object'||Array.isArray(previous))throw Error();
  if(!previous.winterGift49){
   const original=save,notice=news242;
   try{
    save=JSON.parse(JSON.stringify(original));
    save.winterGift49=true;
    save.stage=Math.max(49,save.stage);
    save.log240.wins=[...new Set([...Array.from({length:49},(_,i)=>i+1),...save.log240.wins])];
    for(const m of roofMedals246)if(!save.paid242[m.id]){
     save.paid242[m.id]=m.reward;save.cash+=m.reward
    }
    credit242();
    const raw=JSON.stringify(save);
    localStorage.setItem(K,raw);
    if(localStorage.getItem(K)!==raw)throw Error();
    Object.assign(original,save,{log247});save=original;
   }catch(err){save=original;news242=notice;throw err}
  }
  if(!save.winterGift49)throw Error();
  syncWinter247();
  recordMedals191(['winter247']);
  $('welcome').inert=true;D.hidden=false;map247();
  try{history.replaceState(null,'',location.pathname+location.search)}catch{}
 }catch{alert('Не удалось подтвердить подарок. Проверь сохранение и открой ссылку снова.')}
}
window.addEventListener('hashchange',()=>{if(location.hash.startsWith('#winter49='))location.reload()});
async function winterItemsMax(){
 const invite=/^#wintermax=([A-Za-z0-9_-]{43})$/.exec(location.hash);
 if(!invite)return;
 try{
  const before=localStorage.getItem(K);
  const proof=await colaDigest(await colaDigest(invite[1]));
  if(proof!=='5c2ecaabda165563a578251b45d6921940b51219ec05e01e698fa54cb7b5b5b3'||location.hash!==invite[0])return;
  if(state!=='off'||active||localStorage.getItem(K)!==before)throw Error();
  const old=JSON.parse(before??'{}');
  if(!old||typeof old!=='object'||Array.isArray(old))throw Error();
  const ids=Object.keys(tiers).map(Number);
  if(!save.maxWinterItemsV1){
   const original=save,notice=news242;
   try{
    save=JSON.parse(JSON.stringify(original));
    save.own=[...new Set([...save.own,...ids])];
    save.equip=[...new Set([...save.equip,...ids])];for(const i of ids)if(timed(i))save.seconds259[i]=120;
    for(const id of ids)save.ranks[id]=tiers[id][0].length-1;
    save.maxWinterItemsV1=true;
    credit242();
    const raw=JSON.stringify(save);
    localStorage.setItem(K,raw);
    if(localStorage.getItem(K)!==raw)throw Error();
    Object.assign(original,save,{log247});save=original;
   }catch(err){save=original;news242=notice;throw err}
  }
  try{history.replaceState(null,'',location.pathname+location.search)}catch{}
  $('welcome').inert=true;D.hidden=false;
  syncWinter247();styleItems();tab='items';detail242=null;
  shop('Все '+ids.length+' вещей навсегда · уровень 4 из 4');
 }catch{alert('Не удалось подтвердить подарок. Проверь сохранение и открой ссылку снова.')}
}
window.addEventListener('hashchange',()=>{if(location.hash.startsWith('#wintermax='))location.reload()});
function openWinter241(){
 if(state!=='off')return;
 const route=window.location?.search||'';
 if(/[?&]defense=heroes(?:&|$)/.test(route)){openDefense251();return}
 if(winterClosed263())return;
 if(window.location?.hash?.startsWith('#wintermax=')){winterItemsMax();return}
 if(window.location?.hash?.startsWith('#winter49=')){winterInvite49();return}
 if(/[?&]square=winter(?:&|$)/.test(route)){$('welcome').inert=true;D.hidden=false;home();return}
 if(/(?:^|[?&])(map|mini|bosses)=winter(?:&|$)/.test(route)){
  $('welcome').inert=true;D.hidden=false;
  if(route.includes('map=winter'))map247();else if(route.includes('mini=winter'))miniMenu247();else practiceMenu247();
  return
 }
 if(/(?:^|[?&])skins=winter(?:&|$)/.test(route)){$('welcome').inert=true;D.hidden=false;tab='skins';shop();return}
 if(/(?:^|[?&])awards=winter(?:&|$)/.test(route)){$('welcome').inert=true;D.hidden=false;persist();awards240();return}
 if(/(?:^|[?&])practice=roof(?:&|$)/.test(route)){$('welcome').inert=true;D.hidden=false;startRoof245(true);return}
 if(/(?:^|[?&])costumes=winter(?:&|$)/.test(route)){$('welcome').inert=true;D.hidden=false;showLooks244();return}
 if(/(?:^|[?&])intro=winter(?:&|$)/.test(route)){$('welcome').inert=true;intro();return}
 if(/(?:^|[?&])event=winter(?:&|$)/.test(route)){$('iceGo').onclick();return}
 if(!/(?:^|[?&])shop=winter(?:&|$)/.test(route))return;
 $('welcome').inert=true;D.hidden=false;persist();act('store')
}
D.onpointerdown=e=>{
 if(state==='mini'){miniPointer247(e,e.type);return}
 if(state==='roof'){roofDown245(e);return}
 if(state!=='run'||R.down)return;
 const id=e.target.closest?.('button')?.dataset.id;
 if(id==='attack'){R.held=true;R.tap=.12;R.attackPointer247=e.pointerId;e.target.setPointerCapture?.(e.pointerId)}
 else if(id==='duck247'){duck247(true);R.duckPointer247=e.pointerId;e.target.setPointerCapture?.(e.pointerId)}
 else if(id!=='pause')jump23()
};
D.onpointerup=D.onpointercancel=e=>{
 if(state==='mini'){miniPointer247(e,e.type);return}
 if(state==='roof'){roofUp245(e);return}
 if(state!=='run')return;
 if(R.attackPointer247===e.pointerId){R.held=false;R.attackPointer247=null}
 if(R.duckPointer247===e.pointerId){duck247(false);R.duckPointer247=null}
};
for(let type of ['keydown','keyup'])window.addEventListener(type,e=>{if(state==='off'||$('collection247').open)return;e.stopImmediatePropagation();if(state==='film254'&&type==='keydown'&&e.code==='Escape'){endFilm254();return}if(['def248','defMenu251','defResult251'].includes(state)){
 if(type==='keydown'&&e.code==='Escape'&&!e.repeat){e.preventDefault();act(state==='def248'?(def248.selected>=0&&!def248.paused?'close250':'stop248'):'leave251')}
 return
}
if(state==='mini'){miniKey247(e,type);return}if(state==='roof'){keyRoof245(e,type);return}if(state==='wardrobe'){
 if(type==='keydown'&&['Escape','ArrowLeft','ArrowRight'].includes(e.code)){
  e.preventDefault();act(e.code==='Escape'?'back244':e.code==='ArrowLeft'?'prev244':'next244')
 }
 return
}
if(offer240&&type==='keydown'&&e.code==='Escape'){close240(false);return}if(state==='store'&&detail242!==null&&type==='keydown'&&e.code==='Escape'){act('all242');return}if(state==='ready'&&['Space','Enter'].includes(e.code)&&type==='keydown'){e.preventDefault();controls();return}if(state!=='run')return;e.preventDefault();if(R.down){if(type==='keydown'&&!e.repeat){if(e.code==='Escape')pause();else if(['Space','Enter','ArrowUp'].includes(e.code))requestRise()}return}if(e.code==='KeyX')R.held=type==='keydown';if(e.code==='ArrowDown'||e.code==='KeyS')duck247(type==='keydown');if(type==='keydown'&&!e.repeat){if(e.code==='Escape')pause();if(['Space','ArrowUp'].includes(e.code))jump23()}},true);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&state==='def248'){def248.paused=true;defenseUI248()}else if(document.hidden&&state==='run')pause();else if(document.hidden&&state==='roof')pauseRoof245();else if(document.hidden&&state==='mini')pauseMini247()});
function render(){
if(state==='film254')workshop254(reel254);else if(state==='defMenu251'||state==='defResult251')drawBase251();else if(state==='def248')drawDefense248();else if(state==='intro')story(time);
else if(state==='roof')renderRoof245();
else if(state==='mini')drawMini247();
else if(state==='wardrobe')wardrobeView244();
else if(state==='run')play();
else if(state==='ready')play();
else {foyer();fireworks()}
}
let pending=false,previous=0;
function wake(){
 if(pending||state==='off'||state==='store'||document.hidden)return;
 pending=true;requestAnimationFrame(frame)
}
function frame(now){
 pending=false;
 if(!live253()&&['film254','def248','defMenu251','defResult251'].includes(state)&&syncDefense261())return;
 if(state==='off'||state==='store'||document.hidden){previous=0;return}
 const limit=state==='def248'||state==='film254'?31:state==='run'||state==='roof'||state==='mini'?0:state==='intro'?32:49;
 if(previous&&now-previous<limit){wake();return}
 const dt=previous?Math.min(.066,(now-previous)/1000):0;
 previous=now;clock+=dt;
 if(state==='home'&&Math.floor(clock)!==Math.floor(clock-dt)){const badge=U.querySelector('.winter253');if(badge)badge.textContent=left253(6)}
 if(state==='intro'){if(time<8&&time+dt>=8)bells();time+=dt;if(time>=15.6)home()}
 if(state==='film254'&&(reel254+=dt)>=10.5)endFilm254();
 if(state==='def248'){
  const n=Math.max(1,Math.ceil(dt*60-.001));
  for(let j=0;j<n&&state==='def248';j++)stepDefense248(dt/n)
 }
 if(state==='roof')stepRoof245(dt);
 if(state==='mini')stepMini247(dt);
 if(state==='run'){
 R.count=(R.count||0)+1;R.elapsed=(R.elapsed||0)+dt;
 if(R.elapsed>=.5){R.fps=Math.round(R.count/R.elapsed);R.count=R.elapsed=0}
 const ticks=Math.max(1,Math.ceil(dt*120));
 for(let i=0;i<ticks&&state==='run';i++)step(dt/ticks)
}
 ctx=C.getContext('2d');let scale=C.width/390;ctx.setTransform(scale,0,0,scale,0,0);render();if(state==="defResult251"||(state==="def248"&&def248.paused)||(state==="defMenu251"&&page253!=="lobby")){previous=0;return}wake()
}
document.addEventListener('visibilitychange',()=>{previous=0;wake()});
syncWinter247();
syncLegend258(book253);
styleItems();wake();
scheduleWinter263();
window.addEventListener('pageshow',syncWinter263);
document.addEventListener('visibilitychange',syncWinter263);
openWinter241();
})();
