(()=>{
const C=$('winter23'),D=$('festival'),U=$('iceUI'),K='vp-winter-23';
let ctx=C.getContext('2d',{alpha:false}),state='off',time=0,last=0,clock=0,audio,bus,R,skin=false;
let save={ranks:{},stock:{},cash:0,stage:1,own:[],equip:[],day:'',pack:false,wear:false,seen:false};
try{Object.assign(save,JSON.parse(localStorage.getItem(K)))}catch{}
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
function icon252(k){
 if(k>=4)return '<span style="display:inline-flex;filter:hue-rotate('+(k===4?265:98)+'deg)">'+icon252(k-4)+'</span>';
 return '<span aria-hidden="true" class="art252" style="background-position:'+(k%2*100)+'% '+(k>1?100:0)+'%"></span>'
}
const prizes252=[25000,75000,200000];
function reward252(f){
 if(!f.hp||f.wave!==f.total||f.running||f.left||f.foes.length)return '';
 if(f.paid252)return f.paid252;
 const amount=prizes252[f.mode],old=bankPoints;
 if(readBank()!==old)return 'Баланс изменился в другой вкладке. Очки не начислены.';
 if(!Number.isSafeInteger(old+amount))return 'Достигнут предел очков';
 bankPoints+=amount;
 if(!persistEconomy()){bankPoints=old;return 'Не удалось сохранить очки'}
 f.paid252='+'+num(amount)+' очков · Всего '+num(bankPoints);
 shopHud();pointsHud();return f.paid252
}
const css248=document.createElement('style');
css248.textContent=`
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
#festival #iceUI .def248 button{font-size:3.6cqw;padding:1cqw;border-radius:3cqw}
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
function openDefense251(){
 if(state!=='off')return;
 $('welcome').inert=true;D.hidden=false;chooseDefense251()
}
defenseEntry251.onclick=openDefense251;
// Moscow calendar days, including 27 December.
const seasonStart253=Date.parse('2026-12-27T00:00:00+03:00'),day253=86400000;
const days253=n=>Math.max(0,Math.min(n,Math.ceil((seasonStart253+n*day253-Date.now())/day253)));
const live253=()=>Date.now()>=seasonStart253&&days253(31)>0;
const left253=n=>{const d=days253(n);return d?'Закончится через '+d+' '+(d%10===1&&d!==11?'день':d%10>=2&&d%10<=4&&(d<12||d>14)?'дня':'дней'):'Срок ивента истёк'};
const key253='vp-heroes-season-2026-v1';
function read253(){
 const raw=localStorage.getItem(key253);
 return raw?JSON.parse(raw):{owned:[0],team:[0],wins:[0,0,0],maps:[0,0],opened:0,boxes:0,shards:0,perfect:0,stars:0,relic:false}
}
let book253;
try{book253=read253()}catch{book253={owned:[0],team:[0],wins:[0,0,0],maps:[0,0],opened:0,boxes:0,shards:0,perfect:0,stars:0,relic:false}}
function change253(fn){
 try{
  const next=read253();
  if(!fn(next)){book253=next;return false}
  if(live253()&&tasks253(next).every(([,v,n])=>v>=n))next.relic=true;
  const raw=JSON.stringify(next);localStorage.setItem(key253,raw);
  if(localStorage.getItem(key253)!==raw)throw Error();
  book253=next;return true
 }catch{alert('Не удалось сохранить прогресс защиты. Проверь место в браузере.');return false}
}
function tasks253(b){
 return [['Лёгкая · победы',b.wins[0],2],['Средняя · победы',b.wins[1],3],['Сложная · победы',b.wins[2],5],['Победи на обеих картах',b.maps.filter(Boolean).length,2],['Открой ящики',b.opened,10],['Доведи башни до ур. 3 и победи',b.stars,10],['Сложная без потери жизней',b.perfect,1]]
}
const ranks253=['Обычный','Редкий','Эпический','Необычный','Легендарный','Мифический'];
const colors253=['#e8f2fc','#64d5ff','#dba5ff','#76f2bd','#ffce5c','#ff91ba'];
const odds253=[[3,45],[1,30],[2,17],[4,7],[5,1]];
function pick253(r){for(const [k,p] of odds253){if(r<p)return k;r-=p}return 5}
function award253(f){
 if(f.eventDone||!live253()||!f.hp||f.running||f.left||f.foes.length||f.wave!==f.total)return '';
 f.eventDone=true;
 const old=book253.relic;
 if(!change253(b=>{
  b.wins[f.mode]++;b.maps[f.map]++;b.boxes+=f.mode+1;b.stars+=f.maxed;
  if(f.mode===2&&f.hp===f.limit)b.perfect++;return true
 }))return '<br>Не удалось сохранить ящики';
 return '<br>Ящики +'+(f.mode+1)+(book253.relic&&!old?'<br>✦ Ядро героев получено!':'')
}
let page253='',map253=0;
function menu253(page='lobby',note=''){
 page253=page;
 const b=book253,btn=(s,id)=>button(s,'s253-'+id);
 const unit=k=>'<div class="unit253">'+icon252(k)+'<span>'+builds250[k][0]+'<small style="color:'+colors253[k]+'">'+ranks253[k]+'</small></span></div>';
 let html='';
 if(page==='lobby'){
  ui('defMenu251','<div class="main244 square248"><div class="dock249 lobby253"><div class="time253">Ивент · '+left253(31)+'</div>'+button('▶ Играть','s253-play','play249')+btn('Магазин · 📦 '+b.boxes,'shop')+btn('Инвентарь '+b.team.length+'/5','bag')+btn('Задания '+tasks253(b).filter(([,v,n])=>v>=n).length+'/7','quests')+button('Главное меню','leave251')+'</div></div>');return
 }
 if(page==='play'){
  ui('defMenu251','<div class="main244 square248"><div class="dock249 lobby253">'+['Парк','Каньон'].map((s,i)=>btn((map253===i?'✓ ':'')+s,'map'+i)).join('')+
  lanes248.map(([name,,,color],i)=>'<button class="lane248" style="background:linear-gradient('+color+',#112443)" data-id="mode250-'+i+'">'+name+'<i>'+[3,5,7][i]+' '+(i?'волн':'волны')+'</i><span>+'+num(prizes252[i])+(live253()?' · 📦 '+(i+1):' очков')+'</span></button>').join('')+button('‹ Назад','s253-lobby','extras249')+'</div></div>');return
 }
 const relic='<div class="relic253">✦ Ядро героев · '+(b.relic?'Получено навсегда':'За все 7 заданий')+'<p>+2 жизни и +50 монет в начале каждого боя защиты. Работает и после ивента.</p></div>';
 if(page==='quests'){
  html=relic+tasks253(b).map(([name,v,n])=>'<div class="row253"><span>'+name+'</span><b>'+(v>=n?'✓ ': '')+Math.min(v,n)+' / '+n+'</b></div>').join('')+'<p>До 26 января включительно, по Москве. Награда выдаётся автоматически. Получать редких юнитов для неё не нужно.</p>'
 }else if(page==='bag'){
  html='<div class="slots253">'+Array.from({length:5},(_,i)=>b.team[i]===undefined?'<span>+</span>':icon252(b.team[i])).join('')+'</div><p>Бластер всегда в отряде. Каждый вид можно ставить несколько раз.</p>'+
  builds250.map(([name,cost,desc],k)=>'<div class="row253"><div>'+unit(k)+'<small>'+desc+' · '+cost+' монет</small></div>'+(k===0?'Стартовый':!b.owned.includes(k)?'Закрыт':btn(b.team.includes(k)?'Убрать':'Взять','team'+k))+'</div>').join('')+(b.relic?relic:'')
 }else{
  html='<p>Ящики · '+b.boxes+'　◆ Осколки · '+b.shards+'</p>'+
   (b.boxes?button('🎁 Открыть ящик','s253-roll','roll253'):'<p>'+(live253()?'Победи в бою, чтобы получить 1, 2 или 3 ящика.':'Новые ящики больше не выдаются.')+'</p>')+
   '<p>В ящике один юнит. Повтор даёт 1 осколок. За 4 осколка можно выбрать любого закрытого юнита.</p>'+
   odds253.map(([k,p])=>'<div class="row253">'+unit(k)+'<b>'+p+'%</b>'+(b.owned.includes(k)?'✓':b.shards>=4?btn('◆ 4','get'+k):'')+'</div>').join('')+btn('В инвентарь','bag')
 }
 ui('store','<div class="season253"><header>'+btn('‹ Назад','lobby')+'<b>'+({shop:'Магазин',quests:'Задания',bag:'Инвентарь'})[page]+'</b></header><div class="time253">'+left253(31)+'</div>'+(note?'<div role="status" class="note253">'+note+'</div>':'')+html+'</div>')
}
function action253(s){
 const b=book253;
 if(['lobby','play','shop','bag','quests'].includes(s)){menu253(s);return}
 if(/^map[01]$/.test(s)){map253=+s.slice(-1);menu253('play');return}
 let msg='';
 if(s==='roll'&&page253==='shop'){
  const had=b.relic;
  if(!change253(n=>{
   if(n.boxes<1)return false;
   const k=pick253(Math.random()*100),dup=n.owned.includes(k);
   n.boxes--;n.opened++;
   if(dup)n.shards++;else{n.owned.push(k);if(n.team.length<5)n.team.push(k)}
   msg='<div class="spin253">'+icon252(k)+'</div>'+builds250[k][0]+' · '+ranks253[k]+'<br>'+(dup?'Повтор · +1 осколок':n.team.includes(k)?'В отряде!':'В инвентаре!');return true
  }))msg='Ящиков нет';
  if(!had&&book253.relic)msg+='<br>✦ Ядро героев получено!'
 }else if(/^team[1-5]$/.test(s)&&page253==='bag'){
  const k=+s.slice(-1);
  if(!change253(n=>{
   if(!n.owned.includes(k))return false;
   if(n.team.includes(k))n.team=n.team.filter(x=>x!==k);else if(n.team.length<5)n.team.push(k);else return false;
   return true
  }))msg='Освободи одну ячейку'
 }else if(/^get[1-5]$/.test(s)&&page253==='shop'){
  const k=+s.slice(-1);
  if(change253(n=>{if(n.shards<4||n.owned.includes(k))return false;n.shards-=4;n.owned.push(k);return true}))msg=builds250[k][0]+' в инвентаре!'
 }else return;
 menu253(page253,msg)
}
function winterExpiry253(){
 if(days253(10)>0)return false;
 try{
  const action=localStorage.getItem('vp-keep-winter253');
  if(action==='yes')return false;
  if(action==='archive'){
   ui('home','<div class="iceStack"><strong>Зимний ивент в архиве. Вещи и прогресс сохранены.</strong>'+button('Вернуть ивент','keep253')+button('Главное меню','exit')+'</div>');return true
  }
 }catch{}
 ui('home','<div class="iceStack"><strong>10 дней прошли. Закрыть зимний ивент? Все вещи и прогресс останутся в этом браузере.</strong>'+button('Оставить открытым','keep253')+button('Закрыть и убрать в архив','archive253')+'</div>');return true
}

function chooseDefense251(){def248=null;try{book253=read253()}catch{}menu253()}
function drawBase251(){
 rect(0,0,390,680,grad(0,680,'#141c48','#465599','#ed9b80','#2c4868','#0d213e'));
 for(let i=0;i<14;i++){
  let h=51+i*37%101;rect(i*30,313-h,29,h,'#2a3965');
  for(let j=0;j<9;j++)if(15*j+25<h)rect(i*30+7,323-h+15*j,14,5,j%3?gold:'#5882a3')
 }
 rect(0,312,390,368,grad(312,368,'#327774','#0a2543'));
 txt('ЗАЩИТА',195,66,24,gold);txt('Велоса и Педи',195,108,36);
 actor(true,145,348,183,false,false);actor(false,254,350,140,false,false);
 if(page253==='play'||state==='defResult251')return;
 txt('Не пропусти Крокозябр к героям!',195,389,18);
 txt('На подготовку до первой волны — 15 сек.',195,414,14,gold)
}
function sell251(t){return Math.floor((builds250[t.kind][1]+35*t.lv*(t.lv-1)/2)*.6)}
function range251(t){return (t.kind===2||t.kind===5)?108+12*t.lv:132+10*t.lv}
let road248=[[-20,151],[302,151],[302,291],[85,291],[85,443],[316,443],[316,531]];
let pads248=[[111,219],[232,222],[158,367],[275,368],[211,511]];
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
 ['Щит героев',40,'Ловит удары',l=>'Защита на волну +'+(l+1)],
 ['Плазматрон',95,'Стреляет очередями',l=>'Урон '+(3+2*l)+' · 4 выстрела/с'],
 ['Гроза',105,'Бьёт по площади',l=>'Урон всем рядом '+(5+3*l)+' · радиус '+(108+12*l)]
];
function defenseUI248(){
 const f=def248,i=f.selected,t=f.towers[i];
 let menu='';
 if(i>=0&&!f.paused){
  const info=t?builds250[t.kind]:null;
  menu='<div class="pick250'+(i>=2?' top251':'')+'"><div style="display:flex;justify-content:space-between;align-items:center">'+
   (t?icon252(t.kind)+info[0]+' · Ур. '+t.lv:'Построить · монеты')+button('Закрыть','close250')+'</div>'+
   (t?'<p>'+info[3](t.lv)+'</p>'+(t.lv<3?'<p>Дальше · '+info[3](t.lv+1)+'</p>'+button('Улучшить · '+(t.lv*35),'up250'):'Максимальный уровень')+
   '<div class="tools251">'+(t.kind<2||t.kind===4?button(t.strong?'Цель · сильный':'Цель · первый','target251'):'')+
   button('Продать · +'+sell251(t),'sell251')+'</div>':
    '<div class="choices250">'+f.team.map(k=>{const [name,cost,desc]=builds250[k];return button(icon252(k)+'<span>'+name+'<b>'+cost+' монет</b><small>'+desc+'</small></span>','buy250-'+k)}).join('')+'</div>')+'</div>'
 }
 ui('def248','<div class="def248"><div style="display:flex;justify-content:space-between;height:10cqw">'+button('‹ Меню','leave251')+button(f.paused?'Продолжить':'Ⅱ Пауза','stop248')+'</div>'+
 (f.paused?'':pads248.map(([x,y],j)=>'<button aria-label="'+(f.towers[j]?builds250[f.towers[j].kind][0]+' уровень '+f.towers[j].lv:'Площадка '+(j+1))+'" data-id="pad248-'+j+'" class="pad248 '+(f.towers[j]?'built248':'')+'" style="left:'+x/3.9+'%;top:'+y/6.8+'%"></button>').join(''))+menu+'</div>')
}
function defenseAct248(id){
 const f=def248;
 if(id==='stop248'){f.paused=!f.paused;defenseUI248();return}
 if(f.paused)return;
 if(/^pad248-[0-4]$/.test(id)){const i=+id.slice(-1);f.selected=f.selected===i?-1:i}
 else if(id==='close250')f.selected=-1;
 else if(f.selected>=0){
  const t=f.towers[f.selected];
  if(t&&id==='target251'&&(t.kind<2||t.kind===4)){t.strong=!t.strong;defenseUI248();return}
  if(t&&id==='sell251'){
   f.money+=sell251(t);if(t.kind===3)f.armor=Math.max(0,f.armor-t.lv-1);
   delete f.towers[f.selected];f.selected=-1;defenseUI248();return
  }
  const buy=!t&&/^buy250-[0-5]$/.test(id)&&f.team.includes(+id.slice(-1));
  if(!buy&&!(t&&id==='up250'&&t.lv<3))return;
  const k=buy?+id.slice(-1):t.kind,cost=buy?builds250[k][1]:35*t.lv;
  if(f.money<cost){f.note='Не хватает монет · ещё '+(cost-f.money);f.flash=2;return}
  f.money-=cost;
  if(buy)f.towers[f.selected]={kind:k,lv:1,wait:0,angle:-Math.PI/2};
  else {t.lv++;if(t.lv===3)f.maxed++}
  if(k===3)f.armor+=buy?2:1;
  f.selected=-1;f.note=builds250[k][0]+' · уровень '+(buy?1:t.lv);f.flash=1.5
 }else return;
 defenseUI248()
}
function stepDefense248(dt){
 const f=def248;if(f.paused)return;
 f.time+=dt;f.flash-=dt;
 if(!f.running){
  f.delay-=dt;if(f.delay>1e-7)return;
  f.running=true;f.wave++;f.left=4+2*f.wave+f.mode;f.spawn=0;
  f.armor=f.towers.reduce((a,t)=>a+(t.kind===3?t.lv+1:0),0)
 }
 if(f.left&&(f.spawn-=dt)<=0){
  const boss=f.wave===f.total&&f.left===1,hp=boss?115+f.mode*75:4+f.wave*5+f.mode*2;
  if(boss){f.note='Босс на пути к героям!';f.flash=2.6}
  f.foes.push({d:0,hp,max:hp,boss,slow:0,pos:pos248(0)});f.left--;f.spawn=1.05-.09*f.mode
 }
 for(const e of f.foes){
  e.slow-=dt;e.d+=dt*(e.boss?49:53+f.wave*9)*(e.slow>0?e.rate:1);e.pos=pos248(e.d);
  if(!e.pos){const damage=e.boss?5:1,blocked=Math.min(damage,f.armor);f.armor-=blocked;f.hp=Math.max(0,f.hp-damage+blocked);e.hp=0}
 }
 f.towers.forEach((t,i)=>{
  if(t.kind===3)return;
  const [x,y]=pads248[i],area=t.kind===2||t.kind===5,range=range251(t);
  const near=f.foes.filter(o=>o.hp>0&&Math.hypot(x-o.pos[0],y-o.pos[1])<range).sort((a,b)=>(t.strong?b.hp-a.hp:0)||b.d-a.d);
  t.target252=near[0]||null;t.wait-=dt;if(!near.length)return;
  t.angle=Math.atan2(near[0].pos[1]-y,near[0].pos[0]-x);
  if(t.wait>0)return;
  t.wait=[.43,.55,1.18,0,.25,.8][t.kind];
  for(const e of area?near:near.slice(0,1)){
   e.hp-=t.kind===5?5+3*t.lv:t.kind===4?3+2*t.lv:t.kind===1?1+t.lv:2+2*t.lv;
   if(t.kind===1){e.slow=1.3;e.rate=.62-.1*t.lv}
   if(e.hp<=0)f.money+=8
  }
  f.shots.push({x,y,end:near[0].pos,range:area?range:0,life:.22,c:t.kind===1?ice:white})
 });
 f.shots=f.shots.filter(o=>(o.life-=dt)>0);
 f.foes=f.foes.filter(e=>e.hp>0);
 if(!f.hp||(!f.left&&!f.foes.length)){
  f.running=false;f.shots=[];
  if(!f.hp||f.wave===f.total){
   const prize=reward252(f)+award253(f);
   ui('defResult251','<div class="iceStack"><strong style="color:white;text-shadow:none;background:#10264c;padding:12px;border-radius:15px">'+(f.hp?'Герои спасены! '+f.total+' / '+f.total+' волн<br><span style="color:#ffe082">'+prize+'</span>':'Крокозябры прорвались!')+'</strong>'+button('Повторить','mode250-'+f.mode,'hot')+button('Штаб защиты','def248')+button('Главное меню','leave251')+'</div>');return
  }
  f.money+=35;f.delay=8;f.note='Волна отбита! +35 монет';f.flash=2;defenseUI248()
 }
}
function guardArt250(t,x,y){
 at(x,y,1,()=>{
  const c=['#ff9e35','#53dbff','#fdfdff','#73eebd'][t.kind];
  if(atlas252.complete&&atlas252.naturalWidth){
   ctx.save();ctx.scale(1,.33);dot(0,48,24,'#031b3a66');ctx.restore();
   const sz=55+t.lv*3,k=t.kind%4;
   ctx.save();if(t.kind>=4)ctx.filter=t.kind===4?"hue-rotate(265deg)":"hue-rotate(98deg)";
   if(k<2){
    if(cos(t.angle)<0)ctx.scale(-1,1);
    ctx.rotate(Math.asin(sin(t.angle))*.34);
    if(t.wait>(k===0?.33:.45))ctx.translate(-3,0)
   }
   ctx.drawImage(atlas252,k%2*192,k>1?192:0,192,192,-sz/2,-sz/2-5,sz,sz);
   ctx.restore()
  }else{
  dot(0,3,22,navy);dot(0,0,20,'#526ea4');dot(0,0,17,'#1e324f');
  if(t.kind<2||t.kind===4){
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
 at(x,y,e.boss?1.65:.86,()=>{
  if(next&&next[0]<x)ctx.scale(-1,1);
  const c=e.slow>0?ice:e.boss?'#ff534f':['#8fdf55','#b18bff','#ff975c'][(wave-1)%3];
  for(const s of [-1,1]){
   const fx=s*(6+walk*3),fy=12-Math.max(0,s*cos(e.d*.21))*5;
   ribbon(navy,5,s*5,3,fx,fy,fx+3,fy);dot(fx+2,fy,3,'#784067')
  }
  ctx.translate(0,-Math.abs(walk)*2);
  tri(navy,-10,-1,-21,-8,-15,5,0,7);tri(c,-10,0,-18,-5,-12,4);
  for(const s of [-1,1])tri('#ffe288',s*11,-6,s*13,-19,s*3,-10);
  dot(0,-2,14,navy);dot(0,-2,12,c);dot(6,3,8,'#fff0be');
  for(const dx of [-4,6]){dot(dx,-6,5,white);dot(dx+1,-5,2.5,navy)}
  ribbon(navy,1.7,2,3,6,5,11,3);tri(white,4,4,7,5,5,9);
  if(e.boss)tri(gold,-9,-15,-12,-25,-4,-19,0,-28,5,-19,12,-25,9,-15)
 });
 if(e.hp<e.max||e.boss){const h=y-(e.boss?51:23);rect(x-14,h,28,4,navy,2);rect(x-14,h,28*e.hp/e.max,4,'#44df80',2)}
}
function drawDefense248(){
 const f=def248;
 rect(0,0,390,680,f.map?grad(0,680,'#281946','#83473e','#c77846','#43254c'):grad(0,680,'#101c43','#215853','#368e6c','#103255'));
 for(let i=0;i<52;i++){
  const x=i*79%390,y=125+i*131%430;
  dot(x,y,5+i%7,'#20584366');dot(x-3,y-4,3,'#a3df8a55')
 }
 for(let j=0;j<8;j++){
  let x=j%2?369:23,y=189+j*43;
  if(f.map){tri('#70342b',x-18,y+13,x-9,y-24,x+12,y-14,x+17,y+13);tri('#ffc078',x-9,y-24,x+12,y-14,x-11,y-13);continue}
  rect(x-4,y,8,21,'#56352f');dot(x,y,19,'#124837');dot(x-3,y-6,16,'#5eaf64');dot(x-6,y-12,9,'#a1d771')
 }
 txt(lanes248[f.mode][0]+' · '+f.total+' '+(f.total===3?'волны':'волн'),183,34,15,gold);
 rect(14,61,362,34,'#071b3ac9',15);
 txt('♥ '+f.hp+' / '+f.limit+'    •    Щит '+f.armor+'    •    '+f.money+' монет',195,84,16);
 const line=road248.flat();ribbon('#102750',54,...line);ribbon('#db9766',48,...line);ribbon('#ffe0a0',34,...line);
 for(let d=40;d<1130;d+=65){const pos=pos248(d);if(!pos)break;const [x,y]=pos;dot(x,y,3,'#71b7df')}
 rect(265,532,105,16,navy,8);rect(268,533,99,5,gold,2);
 actor(true,295,536,62,false,false);actor(false,339,536,50,false,false);
 if(f.armor){ctx.strokeStyle='#79ffdd';ctx.lineWidth=3;ctx.beginPath();ctx.arc(316,507,54,0,7);ctx.stroke()}
 const chosen=f.towers[f.selected];
 if(chosen&&chosen.kind!==3&&!f.paused){
  const [x,y]=pads248[f.selected];ctx.save();ctx.beginPath();ctx.arc(x,y,range251(chosen),0,7);
  ctx.fillStyle='#65eaff33';ctx.fill();ctx.strokeStyle='#bdfbff';ctx.lineWidth=2;ctx.stroke();ctx.restore()
 }
 pads248.forEach(([x,y],i)=>{
  if(i===f.selected)dot(x,y,29,gold);
  if(f.towers[i])guardArt250(f.towers[i],x,y);
  else {dot(x,y,18,'#08264988');dot(x,y,15,'#addfff77');ribbon(white,3,x-7,y,x+7,y);ribbon(white,3,x,y-7,x,y+7)}
 });
 for(const e of f.foes){
  if(e===chosen?.target252&&(chosen.kind<2||chosen.kind===4)){
   ctx.save();ctx.strokeStyle=gold;ctx.lineWidth=2;ctx.beginPath();ctx.arc(e.pos[0],e.pos[1],e.boss?34:20,0,7);ctx.stroke();ctx.restore()
  }
  walker250(e,f.wave)
 }
 const chief=f.foes.find(e=>e.boss);
 if(chief&&f.selected<0){
  rect(65,99,260,20,navy,9);rect(68,102,254*chief.hp/chief.max,14,'#b92a4a',7);
  txt('БОСС · '+chief.hp+' / '+chief.max,195,114,12)
 }
 for(const o of f.shots){
  const a=o.life/.22;
  if(o.range){ctx.save();ctx.globalAlpha=a;ctx.beginPath();ctx.arc(o.x,o.y,1+(1-a)*o.range,0,7);ctx.strokeStyle=ice;ctx.lineWidth=4;ctx.stroke();ctx.restore()}
  else dot(o.x*a+o.end[0]*(1-a),o.y*a+o.end[1]*(1-a),6,o.c)
 }
 rect(15,575,360,79,'#061933cf',18);
 txt(f.paused?'Пауза':f.running?'Волна '+f.wave+' / '+f.total+' · Осталось '+(f.left+f.foes.length):'Волна '+(f.wave+1)+' через '+Math.ceil(f.delay)+' сек.',195,607,21,gold);
 txt(f.flash>0?f.note:'Нажми + для стройки, на постройку — для прокачки',195,636,13);
 if(f.selected>=0&&!f.paused)txt((f.flash>0?f.note+' · ':'')+(f.running?'Волна '+f.wave:'Старт через '+Math.ceil(f.delay)+' с'),195,118,14,gold)
}

function home(msg=''){
 save.seen=true;save.story240=true;persist();time=0;
 if(news242)msg=[msg,rewardText242()].filter(Boolean).join(' · ');
 const claimed=save.day===today(),target='Этап '+save.stage+' / 50';
 
 ui('home','<div class="main244 square248"><div class="nav244">'+button(icon244('exit')+'Меню','exit','back244')+
 '<span class="next245" aria-label="До бульдозера">Бульдозер '+roofClock245(180-save.roofTime245)+'</span><span class="money244"><span>❄</span>'+num(save.cash)+'</span></div>'+
 '<div class="winter253">'+left253(10)+'</div>'+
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
 return [
 ['Первый снег','Поймай снежинку на трассе',log.flakes,1],
 ['Метель','Поймай 25 снежинок',log.flakes,25],
 ['Снова в строю','Встань после падения',log.rises,1],
 ['Мастерская','Улучши любой предмет',items.filter(i=>rank(i)>0).length,1],
 ['На максимуме','Улучши три предмета до уровня 4',items.filter(i=>rank(i)===3).length,3],
 ['Коллекционер','Собери все постоянные предметы',items.filter(i=>save.own.includes(+i)).length,items.length],
 ['Под ёлкой','Купи любой зимний пак',log.packs+Number(save.pack),1],
 ...Array.from({length:11},(_,j)=>[j===10?'Секрет гор':'Вершина №'+(j+1),j===10?'Победи секретного босса':'Победи новогоднюю Крокозябру №'+(j+1),Number(log.wins.includes(j+1)),1])
 ]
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
 const n=save.roofWins246;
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
 gear={list,sec:0,shield:shieldStart(list),shot:0,frozen:0};
 },
 on(i){return !practiceMode&&gear?.list.includes(i)&&['run','fight'].includes(mode)},
 tick(dt){
 if(!gear||practiceMode||!['run','fight'].includes(mode))return;
 let a=gear;if(this.on(1004)&&a.shield<power(1004)&&Math.floor(a.sec/5)<Math.floor((a.sec+dt)/5))a.shield++;a.sec+=dt;a.frozen-=dt;
 if(this.on(2)&&a.sec<power(2)&&mode==='run'){
  // Suspend sled lift on the approach to a low gate. Normal gravity brings
  // Pedya down in time to hold Prone, and flight resumes only after clearance.
  const gate=closestGate24();
  const landing=gate&&!gate.passed&&gate.x<=P.x+175&&gate.x+gate.w>=P.x-25;
  if(!landing){P.y=V.y=141;P.v=V.v=0;P.ground=V.ground=false}
 }
 },
 jumps(){return power(8)-1},fast(){return this.on(0)&&gear.sec<power(0)},
 shield(){if((!this.on(1)&&!this.on(7)&&!this.on(1000)&&!this.on(1004))||!gear.shield)return false;gear.shield--;return true},
 hit(){if(!this.on(1002)&&!this.on(5))return;gear.shot++;if(this.on(1002)&&gear.shot%5===0)gear.frozen=2;else if(this.on(5)&&gear.shot%power(5)===0)gear.frozen=Math.max(.75,gear.frozen)},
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
['⛸ Коньки',2000,'10 секунд ускорения'],
['☃ Щит-снеговик',3500,'Поглощает три удара'],
['🛷 Сани',50000,'4 секунды полёта'],
['🧲 Магнит',7500,'Собирает снежинки весь забег'],
['🎁 Мешок',2500,'Случайный бонус в начале'],
['🧊 Ледяная пушка',15000,'Каждый 8-й выстрел замораживает босса'],
['🎄 Волшебная ёлка',75000,'Двойной сбор на 30 секунд'],
['🌌 Северное сияние',7000,'Разноцветный след'],
['🏂 Сноуборд',24000,'Второй прыжок в воздухе'],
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
const num=x=>x.toLocaleString('ru-RU'),today=()=>new Date().toDateString(),cash=()=>num(save.cash)+' ❄',has=i=>save.equip.includes(i),prize=n=>n>11?(n===50?2000000:n*30000):n===11?250000:n===10?1000000:500*2**(n-1);
const tiers={
 0:[[10,15,20,30],'Ускорение · # с'],
 1:[[3,5,8,12],'Защита · # ударов'],
 2:[[4,5,6,8],'Полёт · # с'],
 3:[[0,50,100,250],'Автосбор · +# ❄ за снежинку'],
 4:[[1,2,3,4],'Бонусы · #. Повторы дают щит.'],
 5:[[8,6,4,3],'Попаданий до заморозки · #'],
 6:[[2,3,4,5],'Сбор ×# на 30 с'],
 7:[[0,1,2,3],'Цветной след · +# защиты'],
 8:[[2,3,4,5],'Прыжки подряд · #'],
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
const headings240=['Секунд ускорения','Защит от ударов','Секунд полёта','Бонус за снежинку','Бонусов за забег','Попаданий до заморозки','Множитель снежинок','Дополнительная защита','Прыжков подряд'];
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
 const toggle=own?'<button type="button" class="wear240" data-id="'+i+'">'+(has(i)?'✓ Надето · Снять':'Надеть')+'</button>':'';
 const style=featured?'armor-shop241'+(own?' owned212':''):'relic213 '+['tier0','tone2','tone0','tone1','wings214'][i%5];
 const badge=featured?'<span class="rare212">Навсегда</span>':'';
 const action=(featured?'buy-armor241 ':'')+(max?'max214':'');
 return '<article class="'+style+'">'+art240(i)+'<div>'+badge+'<h3>'+name+'</h3><p>'+(n?effect(i,n):note)+'</p>'+toggle+'</div><div class="progress214">'+levelTrack240(heading,label,cells)+'</div><footer><div><strong class="'+(featured?'armor-cost241':'')+'">'+(max?'Все улучшения куплены':num(price)+' ❄')+'</strong><small class="'+(featured?'armor-state241':'')+'">'+(max?'Максимальный уровень':price>save.cash?'Не хватает '+num(price-save.cash)+' ❄':'Останется '+num(save.cash-price)+' ❄')+'</small></div><button type="button" data-id="'+(own?'up':'take')+i+'" '+(max||price>save.cash?'disabled ':'')+'class="'+action+'">'+(max?'Максимум':own?'Улучшить':'Купить')+'</button></footer></article>'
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
 const list=save.equip.filter(i=>(i<9||legends[i])&&(!regular||![3,6,1001,1003].includes(i)));
 if(list.includes(4)){
  const pool=(regular?[0,1,2]:[0,1,2,6]).filter(i=>!list.includes(i));
  for(let j=0;j<power(4);j++)list.push(pool.length?pool.splice(Math.floor(Math.random()*pool.length),1)[0]:1)
 }
 return list
}
function shieldStart(list){return [1,7,1000,1004].reduce((v,i)=>v+list.filter(k=>k===i).length*power(i),0)}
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
  result.push({name:title.slice(title.indexOf(' ')+1),art:art240(i),note:'Навсегда · Ур. '+(rank(i)+1)+(has(i)?' · Надето':''),detail:effect(i,rank(i))})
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
  '<span class="price242'+(cost<=save.cash?' can242':'')+'">'+(max?'Максимум':(own?'Улучшить · ':'')+num(cost)+' ❄')+'</span></button>'
}
function transfer242(){
 const on=save.transfer!==false;
 return '<div class="transfer242"><button class="send23" data-id="transfer" aria-pressed="'+on+'">Снаряжение и скины в обычной игре <b>'+(on?'Вкл':'Выкл')+'</b></button>'+
  '<p>Снежинки и бонусы к их сбору действуют только в зимнем забеге.</p></div>'
}
function shop(msg=''){
 if(news242)msg=[msg,rewardText242()].filter(Boolean).join(' · ');
 const tabs=[['items','Навсегда'],['treats','Товары'],['packs','Паки'],['skins','Скины']];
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
 html+='<p role="status" class="status241">'+(msg||(tab==='treats'?'В начале забега расходуется по одному усилению каждого вида из запаса.':tab==='items'?'Нажми на предмет, чтобы узнать, что он даёт.':tab==='packs'?'В каждом паке указан точный состав.':'Сравни оба вида. Скин меняет оформление, сам предмет покупается отдельно.'))+'</p>';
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
function buy(i){let y=U.scrollTop;if(i>=10&&!legends[i]&&save.wear)return;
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
   body='<p>Запрыгни на кабину бульдозера. У тебя две попытки.</p><p>Беги к трубе со звездой и спрячься до того, как Велос посмотрит вверх. Как только он отвернётся, вставай!</p><p>Продержись <b>45 секунд</b>.</p>'+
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
function cue245(m){
 if(m.mode==='board'){
  if(m.ride)return 'На крыше! Держись!';
  if(m.truckX<87)return m.attempt===1?'Ещё одна попытка!':'Бульдозер уехал';
  if(m.y>0)return 'Целься на крышу кабины';
  return m.truckX<=240&&m.truckX>=196?'Прыгай сейчас!':'Жди сигнала для прыжка'
 }
 if(m.phase==='rise')return m.hidden?'Вставай!':'Отлично! Жди новую цель';
 if(m.phase==='look')return 'Велос смотрит! Не вставай';
 if(m.hidden)return 'Тихо! Жди, пока он отвернётся';
 if(Math.abs(roofSpots245[m.goal]-m.x)<=27)return 'Здесь! Прячься!';
 return (m.x<roofSpots245[m.goal]?'Беги вправо →':'← Беги влево')+(m.phase==='warn'?'  ·  Быстрее!':'  ·  К звезде')
}
function updateRoof245(){
 const m=roof245;
 if(!m.nodes||m.overlay)return;
 const [counter,cue,bar,hide]=m.nodes,ride=m.mode==='board';
 const set=(n,s)=>{if(n&&n.textContent!==s)n.textContent=s};
 set(counter,ride?m.attempt+' / 2':roofClock245(45-m.t));
 set(cue,cue245(m));set(hide,m.hidden?'Встать':'Спрятаться');
 cue.dataset.tone=ride?(m.truckX<=240&&m.truckX>=196?'rise':'move'):m.phase;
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
  if(id==='jump245'&&!m.ride&&m.y===0&&!m.v)m.v=550;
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
 if(Math.abs(target-m.x)<=27){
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
   m.truckX-=143*dt;m.y+=m.v*dt-580*dt*dt;m.v-=1160*dt;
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
 const rise=1.10-m.round*.035,look=rise+1.25-m.round*.04;
 m.phase=left>look+.81?'move':left>look?'warn':left>rise?'look':'rise';
 m.gaze=smooth((look+.78-left)/.74)*smooth((left-rise+.22)/.22);
 const target=roofSpots245[m.goal];
 m.dir=(m.phase==='look'||m.phase==='warn'?1:-1)*(target>195?1:-1);
 m.duck=Math.max(0,Math.min(1,m.duck+(m.hidden?1:-1)*dt*7.5));
 m.run=!!m.axis&&!m.hidden&&m.duck<.4;
 if(m.run){m.face=m.axis;m.x=Math.max(30,Math.min(360,m.x+m.axis*dt*210))}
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
  ['Навсегда',Object.keys(tiers).map(k=>save.own.includes(+k))],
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
 return [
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
 const full=got===total&&shop.got===shop.total;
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
 ui('store','<header class="panel-top">'+button('‹ Назад','home','panel-back')+'<h2>Этапы · '+stageWins247().length+' / 50</h2></header><div class="map247"><h3>'+chapter247(save.stage)+'</h3><p>Выбери открытый этап. Золотые отметки — новые боссы.</p><div class="grid247">'+tiles+'</div><div class="line247">12 · Снежный барон<br>25 · Капитан Морж<br>50 · Ледяной дракон</div>'+button('Тренировка с боссами','bossPractice247')+'</div>')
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
 if(R.j<(has(8)?power(8):1)){R.j++;R.v=550;R.onTop247=null}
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
     if(r.guard248){r.guard248=false;r.toast='Корона защитила!';r.until=r.t+1.6}else if(r.shield)r.shield--;else if(!--r.hp){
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
  if(r.shield){r.shield--;spray(o.x,442-o.y,ice);o.x=-90;continue}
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
const list=loadout();R.shield=shieldStart(list);
if(list.includes(0))R.fast=power(0);
if(list.includes(2))R.fly=power(2);
if(list.includes(6))R.twice=30;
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
 r.snacks=treats.map((_,i)=>{if(!save.stock[i])return false;save.stock[i]--;return true});
 if(r.snacks[0])r.shield+=1;
 if(r.snacks.some(Boolean))persist()
}
if(!r.training247&&has(1004)&&r.shield<power(1004)&&Math.floor(r.t/5)<Math.floor((r.t+dt)/5))r.shield++;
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
if(r.boss&&!r.guard247&&(r.held||r.tap>0)&&r.fire<=0){r.fire=.155;r.shots++;if(has(1002)&&r.shots%5===0)r.ice=2;else if(has(5)&&r.shots%power(5)===0)r.ice=Math.max(r.ice,.72);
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
 show('armor',r.shield?'Щит: '+r.shield:'');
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
 if(r.fly>r.t||has(8)||r.fast>r.t)r.marks=[];
 if(state==='run'&&!r.down&&r.fly<=r.t&&!has(8)&&r.fast<=r.t){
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
 const glide=!r.down&&(has(8)||r.fast>r.t);
 const kind=has(8)?'board':'skate';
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
 if(!id)return;
 if(id==='archive253'&&!days253(10)){
  try{localStorage.setItem('vp-keep-winter253','archive')}catch{}
  $('iceGo').textContent='❄ Архив зимы';act('exit');return
 }
 if(id==='keep253'){$('iceGo').textContent='❄ Зимний забег';try{localStorage.setItem('vp-keep-winter253','yes')}catch{}home();return}
 if(id.startsWith('s253-')&&(state==='defMenu251'||state==='store'&&page253)){action253(id.slice(5));return}
 if(id==='leave251'&&['def248','defMenu251','defResult251'].includes(state)){
  state='off';page253='';def248=null;D.hidden=true;$('welcome').inert=false;defenseEntry251.focus();return
 }
 if(state==='def248'){defenseAct248(id);return}
 if(state==='defResult251'&&id==='def248'){chooseDefense251();return}
 if((state==='defMenu251'||state==='defResult251')&&/^mode250-[012]$/.test(id)){
  const mode=+id.slice(-1);
  road248=map253?[[-20,145],[115,145],[115,285],[307,285],[307,400],[64,400],[64,516],[316,516]]:[[-20,151],[302,151],[302,291],[85,291],[85,443],[316,443],[316,531]];
  pads248=map253?[[53,223],[187,213],[246,345],[114,347],[192,459]]:[[111,219],[232,222],[158,367],[275,368],[211,511]];
  page253='';
  def248={team:[...book253.team],map:map253,maxed:0,mode,total:3+2*mode,money:book253.relic?160:110,hp:book253.relic?7:5,limit:book253.relic?7:5,armor:0,wave:0,time:0,delay:15,flash:0,selected:-1,towers:[],foes:[],shots:[],note:''};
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
$('iceGo').onclick=()=>{$('welcome').inert=true;D.hidden=false;if(!winterExpiry253())save.story240?home():intro()};
U.onclick=e=>act(e.target.closest('button')?.dataset.id);
function openWinter241(){
 if(state!=='off')return;
 const route=window.location?.search||'';
 if(!days253(10)){
  let action;try{action=localStorage.getItem('vp-keep-winter253')}catch{}
  if(action==='archive')$('iceGo').textContent='❄ Архив зимы';
  if(!route&&!action){$('welcome').inert=true;D.hidden=false;winterExpiry253();return}
  if(action==='archive'&&/[?&]\w+=winter(?:&|$)/.test(route)){$('iceGo').onclick();return}
 }
 if(/[?&]defense=heroes(?:&|$)/.test(route)){openDefense251();return}
 if(/[?&]square=winter(?:&|$)/.test(route)){$('welcome').inert=true;D.hidden=false;if(!winterExpiry253())home();return}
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
for(let type of ['keydown','keyup'])window.addEventListener(type,e=>{if(state==='off'||$('collection247').open)return;e.stopImmediatePropagation();if(['def248','defMenu251','defResult251'].includes(state)){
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
if(state==='defMenu251'||state==='defResult251')drawBase251();else if(state==='def248')drawDefense248();else if(state==='intro')story(time);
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
 if(state==='off'||state==='store'||document.hidden){previous=0;return}
 const limit=state==='def248'||state==='run'||state==='roof'||state==='mini'?0:state==='intro'?32:49;
 if(previous&&now-previous<limit){wake();return}
 const dt=previous?Math.min(.066,(now-previous)/1000):0;
 previous=now;clock+=dt;
 if(state==='home'&&Math.floor(clock)!==Math.floor(clock-dt)){const badge=U.querySelector('.winter253');if(badge)badge.textContent=left253(10)}
 if(state==='intro'){if(time<8&&time+dt>=8)bells();time+=dt;if(time>=15.6)home()}
 if(state==='def248')stepDefense248(dt);
 if(state==='roof')stepRoof245(dt);
 if(state==='mini')stepMini247(dt);
 if(state==='run'){
 R.count=(R.count||0)+1;R.elapsed=(R.elapsed||0)+dt;
 if(R.elapsed>=.5){R.fps=Math.round(R.count/R.elapsed);R.count=R.elapsed=0}
 const ticks=Math.max(1,Math.ceil(dt*120));
 for(let i=0;i<ticks&&state==='run';i++)step(dt/ticks)
}
 ctx=C.getContext('2d');let scale=C.width/390;ctx.setTransform(scale,0,0,scale,0,0);render();wake()
}
document.addEventListener('visibilitychange',()=>{previous=0;wake()});
syncWinter247();
styleItems();wake();
openWinter241();
})();
