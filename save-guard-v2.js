/* Keep save backups independent of the service worker and game assets. */
(()=>{
 'use strict';
 const mirrorKey='vp-save-guard-v1',dbName='vp-save-guard-v1',storeName='records';
 const fixed=new Set(['velos-pedya-points-v1','velos-pedya-economy-v2','velos-pedya-medals-v1','velos-pedya-pepsi-v1','velos-pedya-race-cola-v1','velos-pedya-sprite-access-v1','velos-pedya-forest-seconds-v1','velos-pedya-beach-seconds-v1','velos-pedya-park-seconds-v1','vp-archivist-echo-184','vp-boss-intros-184','vp-winter-23','vp-costumes-242']);
 const isSave=k=>typeof k==='string'&&(fixed.has(k)||/^velos-pedya-[a-z0-9_-]+-race-seconds-v1$/.test(k));
 const objectKeys=new Set(['velos-pedya-economy-v2','vp-winter-23']);
 const arrayKeys=new Set(['velos-pedya-medals-v1','vp-archivist-echo-184','vp-boss-intros-184','vp-costumes-242']);
 const valid=(k,v)=>{
  if(!isSave(k)||typeof v!=='string'||!v.length)return false;
  if(k==='velos-pedya-points-v1'||k.endsWith('-seconds-v1'))return Number.isFinite(Number(v))&&Number(v)>=0;
  if(objectKeys.has(k)||arrayKeys.has(k)){try{const x=JSON.parse(v);return x!==null&&typeof x==='object'&&(arrayKeys.has(k)===Array.isArray(x));}catch{return false}}
  return true;
 };
 let storage=null,db=null,enabled=false,mirrorOK=false,dbOK=false,recovered=0,checking=true;
 try{storage=window.localStorage}catch{}
 const nativeGet=Storage.prototype.getItem,nativeSet=Storage.prototype.setItem;
 const get=k=>{try{return storage?nativeGet.call(storage,k):null}catch{return null}};
 const put=(k,v)=>{try{if(!storage)return false;nativeSet.call(storage,k,v);return get(k)===v}catch{return false}};
 function collect(){
  const data={};if(!storage)return data;
  try{for(let i=0;i<storage.length;i++){const k=storage.key(i),v=get(k);if(valid(k,v))data[k]=v}}catch{}
  return data;
 }
 const parse=s=>{try{return JSON.parse(s)}catch{return null}};
 const validRecord=r=>r&&valid(r.key,r.value)&&Number.isFinite(r.at);
 function readMirror(){
  const rows=parse(get(mirrorKey));return Array.isArray(rows)?rows.filter(validRecord):[];
 }
 let records=new Map(readMirror().map(r=>[r.key,r]));
 // The original save is authoritative, even if its balance is legitimately zero.
 const original=collect(), originalKeys=new Set(Object.keys(original));
 const historyKey='vp-save-history-v1';
 function history(){const h=parse(get(historyKey));return Array.isArray(h)?h.filter(x=>x&&Number.isFinite(x.at)&&validateData(x.data)):[]}
 function checkpoint(data){
  if(!validateData(data))return;
  const h=history(),encoded=JSON.stringify(data);
  if(h[0]&&JSON.stringify(h[0].data)===encoded)return;
  put(historyKey,JSON.stringify([{at:Date.now(),data},...h].slice(0,5)));
 }
 checkpoint(original);
 for(const r of records.values())if(!originalKeys.has(r.key)&&put(r.key,r.value))recovered++;
 function writeMirror(){
  mirrorOK=put(mirrorKey,JSON.stringify([...records.values()]));
 }
 function writeDB(row){
  if(!db)return;
  try{const tx=db.transaction(storeName,'readwrite');tx.objectStore(storeName).put(row);tx.oncomplete=()=>{dbOK=true};tx.onerror=tx.onabort=()=>{dbOK=false}}catch{dbOK=false}
 }
 function remember(key,value){
  if(!valid(key,value))return;
  if(records.get(key)?.value===value)return;
  const row={key,value,at:Date.now()};
  records.set(key,row);writeMirror();writeDB(row);
 }
 function snapshot(){
  if(!enabled)return;
  const current=collect();for(const [k,v] of Object.entries(current))remember(k,v);
 }
 // Save every successful game write synchronously to the mirror, and asynchronously
 // to IndexedDB. No points, balances or upgrades are edited by the backup process.
 try{
  Storage.prototype.setItem=function(k,v){
   const result=nativeSet.apply(this,arguments);
   if(this===storage&&enabled&&isSave(String(k)))remember(String(k),String(v));
   return result;
  };
 }catch{}
 window.addEventListener('storage',e=>{if(enabled&&e.storageArea===storage&&valid(e.key,e.newValue))remember(e.key,e.newValue)});
 window.addEventListener('pagehide',()=>{if(enabled){snapshot();checkpoint(collect())}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&enabled){snapshot();checkpoint(collect())}});
 setInterval(snapshot,5000);
 function openDB(){
  return new Promise(resolve=>{
   try{
    const req=indexedDB.open(dbName,1);
    req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains(storeName))req.result.createObjectStore(storeName,{keyPath:'key'})};
    req.onerror=req.onblocked=()=>resolve(null);
    req.onsuccess=()=>{if(!checking){req.result.close();resolve(null);return}resolve(req.result)};
   }catch{resolve(null)}
  });
 }
 function readDB(handle){
  return new Promise(resolve=>{try{const r=handle.transaction(storeName,'readonly').objectStore(storeName).getAll();r.onsuccess=()=>resolve(r.result.filter(validRecord));r.onerror=()=>resolve([])}catch{resolve([])}});
 }
 const overlay=document.createElement('div');overlay.textContent='Проверяем сохранение…';overlay.setAttribute('role','status');
 overlay.style.cssText='position:fixed;inset:0;display:grid;place-items:center;background:#101a2de8;color:#eaf4ff;font:700 19px system-ui;z-index:2147483647;text-align:center';
 document.body.append(overlay);
 const deadline=new Promise(resolve=>setTimeout(()=>resolve(null),2200));
 (async()=>{
  try{
   const handle=await Promise.race([openDB(),deadline]);
   if(handle){
    db=handle;db.onversionchange=()=>{db.close();db=null;dbOK=false};
    const rows=await Promise.race([readDB(handle),deadline]);
    if(rows){dbOK=true;let mustReload=false;
     for(const row of rows){
      const previous=records.get(row.key);
      if(!previous||row.at>previous.at)records.set(row.key,row);
      const chosen=records.get(row.key);
      // Only repair absent/corrupt keys from startup, never overwrite valid progress.
      if(!originalKeys.has(row.key)&&get(row.key)!==chosen.value&&put(row.key,chosen.value)){mustReload=true;recovered++}
     }
     if(mustReload){
      writeMirror();checking=false;location.reload();return;
     }
    }
   }
  }finally{
   if(checking){checking=false;enabled=true;for(const [k,v] of Object.entries(collect()))remember(k,v);writeMirror();if(db)for(const row of records.values())writeDB(row);overlay.remove();
    if(recovered){const notice=document.createElement('div');notice.setAttribute('role','status');notice.textContent='✅ Сохранение восстановлено из резервной копии';notice.style.cssText='position:fixed;top:12px;left:12px;right:12px;padding:14px;background:#194936;color:white;border-radius:12px;z-index:2147483647;text-align:center;font:700 15px system-ui;pointer-events:none';document.body.append(notice);setTimeout(()=>notice.remove(),4500)}
   }
  }
 })();
 // Export is the only copy that also survives complete browser-data removal.
 function download(){
  snapshot();const data=collect();
  if(!Object.keys(data).length)return false;
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({format:'velos-pedya-save',version:1,date:new Date().toISOString(),data})],{type:'application/json'}));a.download='velos-pedya-save-'+new Date().toISOString().slice(0,10)+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),15000);return true;
 }
 function validateData(data){
  return data&&typeof data==='object'&&!Array.isArray(data)&&Object.keys(data).length>0&&Object.entries(data).every(([k,v])=>valid(k,v));
 }
 function restore(data){
  if(!validateData(data))return 'В этой копии нет данных игры.';
  const before=collect(),check=Object.entries(data);checkpoint(before);
  if(!put('vp-save-before-import-v1',JSON.stringify(before)))return 'Браузер не разрешил сохранить страховочную копию.';
  for(const [k,v] of check)if(!put(k,v)){
   // Roll back partial changes if the browser refuses a write.
   for(const [key] of check){try{if(Object.hasOwn(before,key))put(key,before[key]);else storage.removeItem(key)}catch{}}
   return 'Браузер не разрешил записать сохранение.';
  }
  for(const [k,v] of check)remember(k,v);
  location.reload();return true;
 }
 const dialog=document.createElement('dialog');dialog.id='vp-save-dialog';
 dialog.style.cssText='width:min(90vw,420px);border:1px solid #6d91b1;border-radius:18px;background:#172c44;color:#edf6ff;padding:20px;max-height:82vh;overflow:auto';
 dialog.innerHTML='<h2 style="margin:0 0 12px">Защита прогресса</h2><p id="vp-save-status" role="status"></p><p>Сохранение дублируется в браузере. Скачай личную копию в «Файлы», чтобы восстановить игру даже после переустановки браузера или смены телефона.</p><button type="button" data-vp="download">Скачать сохранение</button><button type="button" data-vp="restore">Восстановить из файла</button><button type="button" data-vp="persist">Защитить данные браузера</button><button type="button" data-vp="previous" hidden>Предыдущая копия</button><button type="button" data-vp="transfer" hidden>Копия до переноса</button><button type="button" data-vp="confirm" hidden>Да, восстановить эту копию</button><button type="button" data-vp="cancel" hidden>Нет, отменить</button><button type="button" data-vp="close">Закрыть</button><input type="file" accept=".json,application/json" hidden>';
 dialog.querySelectorAll('button').forEach(b=>b.style.cssText='display:block;width:100%;margin:9px 0;padding:10px;border:1px solid #7093b2;background:#2b5274;color:white;border-radius:10px;font:700 15px system-ui;min-height:44px');
 const css=document.createElement('style');css.textContent='#vp-save-dialog [hidden]{display:none!important}';document.head.append(css);
 document.body.append(dialog);
 const status=dialog.querySelector('#vp-save-status'),file=dialog.querySelector('input'),legacy=()=>parse(get('vp-save-backup-transfer'));
 const signature=data=>JSON.stringify(Object.entries(data).sort(([a],[b])=>a.localeCompare(b)));
 const balance=data=>{const raw=parse(data?.['velos-pedya-economy-v2'])?.bank??data?.['velos-pedya-points-v1'];return raw!=null&&Number.isFinite(Number(raw))?Number(raw):null};
 function previous(){const current=signature(collect()),list=history().filter(r=>signature(r.data)!==current);return list.find(r=>(balance(r.data)||0)>0)||list[0]}
 let pendingCopy=null;
 const confirmButton=dialog.querySelector('[data-vp="confirm"]'),cancelButton=dialog.querySelector('[data-vp="cancel"]');
 function cancelCopy(){pendingCopy=null;confirmButton.hidden=cancelButton.hidden=true}
 function prepareCopy(data){
  cancelCopy();
  if(!validateData(data)){status.textContent='В этой резервной копии нет данных. Попробуй старую игру.';return}
  pendingCopy=data;const n=balance(data);
  status.textContent='Копия: '+(n===null?'баланс не найден':n.toLocaleString('ru-RU')+' очков')+' · '+Object.keys(data).length+' разделов. Восстановление заменит соответствующие текущие разделы. Закрой другие вкладки игры.';
  confirmButton.hidden=cancelButton.hidden=false;
 }
 function describe(){
  cancelCopy();const n=Object.keys(collect()).length;
  status.textContent=n?'Сохранено разделов: '+n+'. '+(mirrorOK&&dbOK?'Две резервные копии работают.':mirrorOK||dbOK?'Одна резервная копия доступна.':'Резервное хранилище недоступно. Скачай файл.'):'В этом браузере пока нет сохранения.';
  dialog.querySelector('[data-vp="transfer"]').hidden=!validateData(legacy());
  const prev=previous(),b=dialog.querySelector('[data-vp="previous"]');b.hidden=!prev;
  if(prev){const bank=parse(prev.data['velos-pedya-economy-v2'])?.bank??prev.data['velos-pedya-points-v1'];b.textContent='Предыдущая копия · '+new Date(prev.at).toLocaleString('ru-RU')+(Number.isFinite(Number(bank))?' · '+Number(bank).toLocaleString('ru-RU')+' очков':'')}
 }
 dialog.addEventListener('click',async e=>{
  const action=e.target.closest('[data-vp]')?.dataset.vp;
  if(action==='download'){if(!download())status.textContent='Нет данных для скачивания.'}
  if(action==='restore')file.click();
  if(action==='previous')prepareCopy(previous()?.data);
  if(action==='transfer')prepareCopy(legacy());
  if(action==='confirm'&&pendingCopy){const result=restore(pendingCopy);if(result!==true)status.textContent=result;cancelCopy()}
  if(action==='cancel')describe();
  if(action==='close'){cancelCopy();dialog.close()}
  if(action==='persist'){try{const ok=await navigator.storage?.persist?.();status.textContent=ok?'Браузер разрешил постоянное хранение.':'Браузер не выдал разрешение. Скачай резервный файл.'}catch{status.textContent='Постоянное хранение недоступно.'}}
 });
 file.addEventListener('change',async()=>{const f=file.files?.[0];if(!f)return;try{if(f.size>3000000)throw Error('Слишком большой файл');const p=JSON.parse(await f.text());if(p.format!=='velos-pedya-save'||p.version!==1||!validateData(p.data))throw Error('Это не сохранение игры');if(!restore(p.data))status.textContent='Сохранение не восстановлено.'}catch(e){status.textContent='Ошибка: '+e.message}finally{file.value=''}});
 document.getElementById('vp-save-open')?.addEventListener('click',()=>{snapshot();describe();if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','')});
})();
