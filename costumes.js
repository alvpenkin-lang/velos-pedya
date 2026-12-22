// All accessories use the original head anchors. Draw in 50-unit head radii.
function funnyHat242(k,id,big,fit,time,running){
 const [cx,top,chin,r]=fit,ink='#26192e',ivory='#fffbe9',white='#ffffff';
 const {path,line,disk,box}=trafficPen(k);
 const t=time||0,s=Math.sin(t*(running?10.5:3.7)),a=Math.sin(t*4.3+.8),bounce=Math.max(0,s),wind=running?1:.2;
 const fill=(y,h,...stops)=>{const g=k.createLinearGradient(0,y,0,y+h);stops.forEach((c,i)=>g.addColorStop(i/(stops.length-1),c));return g};
 function shape(p,c,w=3){path(p,c,w?ink:null,w)}
 function curve(p,c,w){path(p,null,c,w)}
 function oval(x,y,rx,ry,c,w=0){
  k.beginPath();k.ellipse(x,y,rx,ry,0,0,Math.PI*2);k.fillStyle=c;k.fill();
  if(w){k.strokeStyle=ink;k.lineWidth=w;k.stroke()}
 }
 function eye(x,y,d,dx=0,dy=0){
  oval(x,y,d,d*1.08,white,2.35);disk(x+dx,y+dy,d*.57,ink);disk(x+dx+d*.18,y+dy-d*.27,d*.23,white)
 }
 function local(x,y,angle,draw){k.save();k.translate(x,y);k.rotate(angle);draw();k.restore()}
 k.save();k.lineCap='round';k.lineJoin='round';k.translate(cx,top);k.scale(r/50,r/50);
 const collar=(chin-top)*50/r;
 if(id==='egg'){
  local(big?-8:-4,collar+2,.04*s,()=>{
   const f=7*s*wind;
   shape([[-4,0],[-24,-6,-42,-5+f],[-37,1+f],[-45,8+f],[-27,11,-4,5]],'#e82439',2.2);
   shape([[-16,-5],[-1,5,20,3],[26,3,26,9],[12,16,-18,4]],fill(-5,17,'#ff653c','#d11732'),2.3);
   oval(-15,1,6.4,5.8,'#ff4937',2);disk(-17,-1,1.7,'#ffd795')
  })
 }
 if(id==='duck'){
  local(big?-30:-21,collar+19,-.28+s*.35,()=>{
   shape([[3,3],[-8,10,-18,8],[-29,8,-27,3],[-43,-3,-36,-9],[-54,-24,-44,-25],[-24,-11,-13,-14],[7,-17,3,3]],fill(-23,32,'#fff88c','#ffca17','#f59514'),2.8);
   for(let j=0;j<2;j++)curve([[-14-j*4,-3-j*5],[-24-j*5,0-j*6,-27-j*6,-3-j*7]],'#e58112',2);
   curve([[-3,-9],[-8,-11,-13,-9]],ivory,3)
  })
 }
 k.translate(big?-2:0,big?-4:0);k.rotate(-.055+.024*s);
 oval(-1,12,33,7,'#190e2c38');
 if(id==='egg'){
  local(0,3,-.045*s,()=>{
   shape([[-27,3],[-66,-11],[-76,-16,-82,-12],[-88,-4,-73,0],[-29,11]],fill(-12,23,'#7a92b0','#273953','#171831'),3);
   line(-77,-10,-57,-4,'#bed0ed',2.5);disk(-77,-7,2.5,ink);
   shape([[-41,-3],[-38,14,-27,15],[-4,20,27,15],[38,13,42,-4]],fill(-4,22,'#919dbb','#425272','#1c2038'));
   oval(0,-4,41.5,12.8,'#425069',3);
   curve([[-37,-6],[-20,-20,32,-12]],'#c3daee',2.5);
   shape([[-34,-5],[-35,-12,-23,-14],[-19,-20,-10,-17],[5,-24,16,-17],[29,-19,30,-12],[43,-6,27,0],[18,6,5,4],[-9,6,-21,0],[-32,0,-34,-5]],fill(-19,22,'#fff','#fffcef','#fac477'),2);
   oval(3,-6,16-bounce*3,4,'#d36e1338');
   local(3,-14-(4+6*wind)*bounce,.1*s,()=>{
    oval(0,0,14-bounce,11+2*bounce,fill(-11,22,'#fff559','#ffb411','#f67a0e'),2.45);
    oval(-6,-5,4.5,2.3,ivory);disk(-9,-1,1.4,white)
   });
   for(let j of [-1,1]){
    let u=(t*1.1+(j+1)*.21)%1;
    curve([[j*22,-20-8*u],[j*(27+s*4),-28-7*u,j*20,-33-9*u]],'rgba(255,255,255,'+(.84*(1-u))+')',3)
   }
   for(let x of [-24,-15,19,25])disk(x,-6+(x%4),1.45,'#a75625')
  })
 }else if(id==='shark'){
  local(-38,-2,.1+a*(.21+.12*wind),()=>{
   shape([[9,-6],[-14,-7,-17,-15],[-23,-29,-36,-28],[-34,-21,-27,-5],[-34,2,-39,12],[-26,14,-17,3],[-10,-2,8,8]],fill(-25,38,'#43d4ff','#1275cf','#273581'));
   curve([[-32,-24],[-24,-21,-22,-12]],'#93edff',2.5)
  });
  shape([[-21,-16],[-17,-31,-33,-44],[-5,-42,9,-18]],fill(-44,30,'#62e4ff','#1374cf'));
  shape([[-40,3],[-39,-15,-24,-21],[-3,-29,21,-21],[46,-15,49,1],[51,11,36,13],[12,5,-15,18],[-35,33,-42,20],[-48,10,-40,3]],fill(-24,49,'#b6f5ff','#329cea','#164eaa','#374184'));
  shape([[-41,17],[-27,4,-4,4],[28,-2,48,3],[47,12,37,12],[28,12,22,11],[-4,14,-20,22],[-34,31,-41,17]],'#d82f54',2.4);
  for(let j=0;j<8;j++){
   let x=-35+j*10,y=1+Math.pow((x-21)/17,2);
   shape([[x,y],[x+10,y-.7],[x+5,y+9+j%2*2]],ivory,1.5)
  }
  for(let j=0;j<3;j++)curve([[-27+j*6,-9],[-32+j*6,-4,-27+j*6,1]],'#194e93',2.5);
  curve([[-16,-19],[-6,-23,1,-21]],'#b5f6ff',3.2);
  eye(5,-12,10,1.8+2*s,1.3+a);eye(24,-11,11,1.5-a,1+s*3);
  oval(40,-3,2.4,1.7,ink);oval(45,-1,1.4,1.3,ink);
  shape([[-19,-3],[-32,-6,-47,9],[-38,10,-25,7]],'#2b9ceb',2)
 }else if(id==='duck'){
  const yellow=fill(-36,51,'#fffda1','#ffdf23','#ffaa0e','#fa8317');
  shape([[-41,12],[-38,-29,-4,-23],[33,-18,35,10],[20,18,0,14],[-26,15,-41,12]],yellow);
  shape([[-37,2],[-52,-6,-52,-20],[-37,-17,-25,-10]],'#ffdb23',2.5);
  local(9,-16,.09*s,()=>{
   shape([[-17,-14],[-29,-27,-19,-27],[-13,-27,-8,-22],[-14,-37,-4,-31],[5,-26,2,-18]],'#ffda24',2.25);
   oval(0,0,27,24,fill(-24,48,'#fff582','#ffde1b','#ffaf11'),3);
   curve([[-20,-9],[-16,-17,-9,-17]],ivory,4);
   oval(-5,-5,4.2,6.2,ink);oval(15,-6,3.6,5.3,ink);disk(-4,-7,1.7,white);disk(16,-8,1.6,white);
   oval(-11,5,6.8,3.3,'#ff925b');
   shape([[0,6],[11,3,35,3],[32,15+2*s,16,15],[3,14,0,6]],'#eb5313',2.6);
   shape([[-1,5],[1,-2,10,-2],[17,-4,24,0],[43,-2,37,5],[29,10,4,8],[-3,9,-1,5]],fill(-2,11,'#ffbc3e','#f97211'),2.5);
   line(9,1,11,1,'#ad4714',1.9);line(20,1,21,1,'#ad4714',1.7)
  });
  curve([[-31,-1],[-19,0,-11,6]],'#ffe883',3)
 }else if(id==='octo'){
  function tentacle(p,z){
   curve(p,ink,z+4);curve(p,'#b63388',z);curve(p,'#ff7598',z*.55)
  }
  for(let j of [-1,1]){
   const w=Math.sin(t*5+j),ex=j*(55+6*w),ey=-1+j*w*9;
   tentacle([[j*15,4],[j*38,-15,j*44,8],[j*51,23,ex,ey]],10);
   disk(ex,ey,2.8,ivory);disk(j*48,10,2,'#ffb796');
   tentacle([[j*9,8],[j*26,7,j*33,19],[j*39,24,j*41,13+w*5]],9);
   disk(j*34,19,2.1,'#ffedcf')
  }
  local(0,-14,.055*s,()=>{
   shape([[-27,13],[-40,-8,-22,-23],[-2,-38,20,-26],[37,-15,28,9],[26,28,0,27],[-22,27,-27,13]],fill(-30,55,'#ffabab','#fa598a','#c63696','#8336ab'));
   for(let [x,y,h] of [[-19,-15,4],[-10,-21,3],[-23,-7,2],[18,-16,3.3]])disk(x,y,h,'#ffcaaf');
   eye(-8,2,10.5,2+s*2,1.7);eye(14,1,10,1+a,2);
   oval(4,17,6.2,5.6,'#ff9eae',2);oval(5,17,2.9,3.1,ink);
   for(let j of [-1,1])oval(j*20,11,4.4,2.1,'#ffbab7')
  });
  for(let j of [-1,1])tentacle([[j*7,7],[j*14,19,j*23,9+2*Math.sin(t*6+j)]],7);
 }else if(id==='ufo'){
  const orbit=t*2.3;
  local(0,0,.055*a,()=>{
   oval(0,9,33,9,'#7ff8cb62');
   shape([[-42,2],[-31,16,1,15],[33,16,43,1]],fill(2,13,'#382e87','#1566ad','#13163d'));
   oval(0,11,18,3.7,'#85ffec',2);oval(0,11,10,1.7,white);
   oval(0,1,45,10,fill(-9,21,'#d7faff','#72a1f9','#6753ce','#3d226a'),3);
   for(let j=0;j<12;j++){
    const phi=orbit+j*Math.PI/6;
    if(Math.sin(phi)<0)continue;
    let x=38*Math.cos(phi),y=1+5*Math.sin(phi),z=2.4+Math.sin(phi);
    disk(x,y,z+1.1,ink);disk(x,y,z,['#fff54b','#ff7180','#60ffda'][j%3]);disk(x-.7,y-.7,1.1,white)
   }
   shape([[-22,-9],[-20,-29,0,-28],[21,-28,22,-9],[4,-4,-22,-9]],fill(-28,23,'#8bf5ff','#2867d9','#192357'),2.5);
   curve([[-17,-15],[-14,-22,-7,-23]],ivory,3);
   oval(0,-10,14,3.3,'#bbfff6');
   shape([[-7,-48],[-19,-10],[0,-6,19,-10],[7,-48]],fill(-48,38,'#5efff017','#6cfff49f','#c5fff4d5'),0);
   local(0,-35+4*a,-.2+.22*s,()=>{
    for(let j of [-1,1]){
     line(j*4,-5,j*10,-12,ink,2.5);disk(j*10,-12,4,ink);disk(j*10,-12,2.8,'#ceff73');
     curve([[j*6,6],[j*13,9,j*15,4+j*3*a]],ink,4.7);curve([[j*6,6],[j*13,9,j*15,4+j*3*a]],'#afff50',2.2)
    }
    oval(0,7,6,7,'#84c538',2);oval(0,-1,12,10,fill(-11,19,'#edffa0','#79ea20'),2.5);
    eye(-4.8,-2,4.6,.2,1);eye(5,-2,4.6,.1,1);oval(0,5,2.1,2.4,ink)
   });
   for(let j of [-1,1])line(j*16,-27+5*s,j*20,-18+5*s,'#e6fffa',2)
  })
 }else if(id==='cake'){
  const jam='#eb2555';
  oval(0,10,43,7,'#f5bde1',2.6);oval(0,9,41,4,ivory);
  shape([[-35,-16],[-35,8],[-4,17,35,8],[35,-16]],fill(-15,30,'#fff4b3','#ffb759','#c2662d'),2.7);
  for(const [y,c,w] of [[0,ivory,8],[-2,jam,3],[5,'#ffe19a',2]])curve([[-33,y],[0,y+8,33,y]],c,w);
  shape([[-35,-16],[-40,-6,-32,-5],[-24,-9,-22,-4],[-19,4,-14,-4],[-10,-9,0,-4],[11,3,15,-6],[23,-10,25,-3],[30,4,32,-6],[41,-11,35,-17]],fill(-15,18,'#fff9e8','#ff99ce'),2.4);
  oval(0,-17,36,8,'#fff7e5',2.5);
  for(let j of [-1,0,1]){
   const x=j*18,dx=-wind*(6+j*1.6)+s*2,h=-38+j*j*6;
   const stick=[[x,-18],[x,-26,x+dx,h]];
   curve(stick,ink,9);curve(stick,j===0?'#ff5783':'#36bdee',5.1);
   line(x-2,-21,x+1,-23,ivory,1.65);line(x+dx*.52-2,-26,x+dx*.52+1,-28,ivory,1.65);
   local(x+dx,h-4,-.25*wind+.1*Math.sin(17*t+j),()=>{
    disk(0,-4,11,'#ffb21842');
    shape([[-4,0],[-6,-5,0,-15],[8,-4,4,0],[0,5,-4,0]],'#ff9526',2);oval(0,-3,2.6,4.5,'#fff79d')
   })
  }
  for(let j of [-1,1]){
   local(j*10,-16,j*.26,()=>{
    shape([[-7,-1],[-7,-10,0,-8],[9,-9,7,0],[0,13,-7,-1]],jam,1.9);
    shape([[-8,-7],[-2,-7],[0,-11],[3,-7],[8,-7],[3,-3],[0,-5],[-5,-4]],'#6cbd2a',1.3);
    for(let x of [-3,2])disk(x,0,1,ivory)
   })
  }
 }
 k.restore()
}
// Interface
window.looks242=(()=>{
 const KEY='vp-costumes-242';
 const costumes=[
  ['egg','Яичница',[247,222,141]],['shark','Акула',[31,151,230]],
  ['duck','Утёнок',[255,184,16]],['octo','Осьминог',[211,64,159]],
  ['ufo','НЛО',[58,210,161]],['cake','Тортик',[245,104,132]]
 ];
 for(const [id,,c] of costumes)CITY_OUTFITS['look242-'+id]={tops:[c,c]};
 const byId=new Map(costumes.map(r=>[r[0],r]));
 // Separate palettes let the two ordinary-game players wear different
 // winter poses without invalidating one another's sprite cache.
 const winter=new Map((window.snowLooks245?.list||[]).map(entry=>[entry.id,entry]));
 for(const [id,item] of winter)CITY_OUTFITS['look242-'+id]={tops:item.colors};
 const unlocked=()=>window.snowLooks245?.shared===true;
 const allowed=id=>byId.has(id)||(unlocked()&&winter.has(id));
 const frames=[new Map(),new Map()];
 let pair=['',''],chosen=false;
 const pick=arr=>{pair=[0,1].map(i=>allowed(arr?.[i])?arr[i]:'');chosen=true};
 try{const saved=JSON.parse(localStorage.getItem(KEY));if(Array.isArray(saved))pick(saved)}catch{}
 function draw(k,art,big,n,running,x,y,w,h,time,id=pair[+big],preview=false){
  if(!id&&!preview)return false;
  const season=id?'look242-'+id:window.winterWear?.()?'holiday':outfitSeason();
  const {tile,fit,left,up,unit}=outfitFrame(art,big,n,running,season);
  k.drawImage(tile,x,y,w,h);
  k.save();k.translate(x,y);k.scale(w/tile.width,h/tile.height);
  k.translate(-left,-up);k.scale(1/unit,1/unit);
  if(winter.has(id))window.snowLooks245.draw(k,big,fit,winter.get(id).index,running,time);
  else if(id)funnyHat242(k,id,big,fit,time,running);
  else if(season==='holiday')window.winterTrim(k,big,fit);
  else cityAccessories(big,season,fit,k);
  k.restore();return true
 }
 function commit(arr){
  pick(arr);
  try{localStorage.setItem(KEY,JSON.stringify(pair));return true}catch{return false}
 }
 const color=big=>byId.get(pair[+big])?.[2]||winter.get(pair[+big])?.colors[+big];
 return {pick,get current(){return pair.slice()},get chosen(){return chosen},commit,costumes,byId,winter,unlocked,frames,draw,color}
})();
// Wardrobe UI
(()=>{
 const looks=window.looks242,dialog=$('closet242'),stage=$('stage242'),grid=$('styles242');
 let selected=1,draft,loop=0,previewAt=0;
 let snowy=false;
 const title=(id,hero)=>looks.winter.get(id)?.names[hero]||looks.byId.get(id)?.[1]||'Обычный';
 const series=document.createElement('div');
 series.className='series245';series.hidden=true;series.setAttribute('role','group');
 series.setAttribute('aria-label','Набор костюмов');
 for(const [i,label] of ['Обычные','Зимние'].entries()){
  const b=document.createElement('button');b.type='button';b.textContent=label;
  b.onclick=()=>{snowy=!!i;build();update()};
  series.appendChild(b)
 }
 grid.before(series);
 const heroButtons=[...dialog.querySelectorAll('[data-hero]')];
 const standard='Все костюмы бесплатные для обычной игры.';
 function update(){
  for(const b of heroButtons){
   const hero=+b.dataset.hero;
   b.setAttribute('aria-pressed',hero===selected);
   b.querySelector('small').textContent=title(draft[hero],hero)
  }
  for(const b of grid.children)b.setAttribute('aria-pressed',draft[selected]===b.dataset.look);
  $('plain242').disabled=!draft[selected];
  series.hidden=!looks.unlocked();
  Array.from(series.children).forEach((b,n)=>b.setAttribute('aria-pressed',String(+snowy===n)));
  $('status242').textContent=snowy?'Зимние костюмы остаются в обоих режимах.':standard
 }
 function duo(k,t,pair,mini){
  k.save();k.clearRect(0,0,420,200);
  if(!mini){
   let grad=k.createLinearGradient(0,0,0,200);
   grad.addColorStop(0,'#15234d');grad.addColorStop(.78,'#484c97');grad.addColorStop(.785,'#403781');grad.addColorStop(1,'#191d4a');
   k.fillStyle=grad;k.fillRect(0,0,420,200);
   const {path,line,disk}=trafficPen(k);
   for(const x of [105,315]){
    path([[x-18,0],[x+18,0],[x+93,182],[x-93,182]],x===105?'#ffcd731c':'#86ecff22');
    k.beginPath();k.ellipse(x,180,92,13,0,0,Math.PI*2);k.fillStyle='#c2c7ff33';k.fill()
   }
   for(let i=0;i<33;i++){
    const x=i*163%419,y=10+i*149%134,r=1.4+1.2*Math.sin(i*1.4+t*2);
    if(i%3)disk(x,y,r*.58,'#adc6ffaa');
    else{line(x-r*2,y,x+r*2,y,'#fff1b5',1.3);line(x,y-r*2,x,y+r*2,'#fff1b5',1.3)}
   }
   for(let i=0;i<12;i++){
    const x=(i*41+25200-(t*180)%492)%492-28;
    line(x,165+i%4*9,x+13,165+i%4*9,'#b7a9fa55',1.7)
   }
  }
  for(const big of [true,false]){
   const art=big?velosRun100:pedyaRun100;
   if(!art?.naturalWidth)continue;
   const tall=looks.winter.has(pair[+big]);
   const h=tall?(mini?143:129):mini?(big?158:137):(big?140:121),x=big?112:313,y=mini?204:181;
   const n=Math.floor(t*(big?109:125)+(big?19:0))%100;
   k.save();k.fillStyle='#0d124b75';k.beginPath();k.ellipse(x,y+1,h*.38,6,0,0,Math.PI*2);k.fill();k.restore();
   looks.draw(k,art,big,n,true,x-h/2,y-h+3+1.4*Math.cos(n*Math.PI/25),h,h,t,pair[+big],true);
  }
  k.restore()
 }
 function drawMenu(){
  const k=$('pair242').getContext('2d');k.setTransform(288/420,0,0,288/420,0,2);
  duo(k,.055,looks.chosen?looks.current:['shark','egg'],true)
 }
 for(const sprite of [velosRun100,pedyaRun100])sprite.addEventListener('load',drawMenu);
 drawMenu();
 function animate(now){
  if(!dialog.open)return;
  if(!previewAt||now-previewAt>=30){
   previewAt=now;const k=stage.getContext('2d');k.setTransform(2,0,0,2,0,0);duo(k,now/1000,draft,false)
  }
  loop=requestAnimationFrame(animate)
 }
 function build(){
  grid.replaceChildren();grid.classList.toggle('winter245',snowy);
  const cards=snowy?Array.from(looks.winter,([id,entry])=>[id,entry.names[selected]]):looks.costumes;
  for(const [id,name] of cards){
   const b=document.createElement('button');b.type='button';b.dataset.look=id;
   const c=document.createElement('canvas');c.width=280;c.height=snowy?198:144;c.setAttribute('aria-hidden','true');
   const k=c.getContext('2d');
   if(snowy){
    k.translate(140,124);k.scale(1.6,1.6);
    window.snowLooks245.draw(k,!!selected,[0,0,100,50,160],looks.winter.get(id).index,false,.34)
   }else{
    k.translate(id==='egg'?158:146,id==='egg'?90:99);
    const z=id==='cake'?1.49:id==='ufo'?1.5:1.72;k.scale(z,z);
    funnyHat242(k,id,false,[0,0,100,50,160],.14,false)
   }
   b.append(c,document.createTextNode(name));grid.appendChild(b);
   b.onclick=()=>{draft[selected]=id;update()}
  }
 }
 for(const b of heroButtons)b.onclick=()=>{selected=+b.dataset.hero;build();update()};
 $('plain242').onclick=()=>{draft[selected]='';update()};
 $('leave242').onclick=()=>dialog.close();
 $('random242').onclick=()=>{
  const ids=snowy?Array.from(looks.winter.keys()):looks.costumes.map(a=>a[0]);
  const roll=(old,other)=>{const options=ids.filter(i=>i!==old&&i!==other);return options[Math.floor(Math.random()*options.length)]};
  draft[0]=roll(draft[0]);draft[1]=roll(draft[1],draft[0]);update()
 };
 $('wear242').onclick=()=>{
  const ok=looks.commit(draft);drawMenu();draw();
  if(!ok){$('status242').textContent='Костюмы надеты, но браузер не сохранил выбор.';return}
  dialog.close();if(!$('major-panel').hidden)showWelcomePanel('menu')
 };
 dialog.onclose=()=>{cancelAnimationFrame(loop);previewAt=0};
 function open(){
  draft=looks.chosen?looks.current:['shark','egg'];selected=1;snowy=looks.unlocked()&&draft.some(id=>looks.winter.has(id));build();update();
  dialog.showModal();dialog.scrollTop=0;loop=requestAnimationFrame(animate)
 }
 $('dress242').onclick=$('try242').onclick=open;
 if(/(?:^|[?&])costumes=1(?:&|$)/.test(window.location.search)&&$('festival').hidden)open()
})();
