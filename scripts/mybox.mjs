import { page } from '../lib/_lib.js';
import fs from 'fs';
const BOXJS = fs.readFileSync(new URL('./box.js', import.meta.url), 'utf8').replace(/^\/\/.*\n/, '');
const body = `
<nav class="crumb"><a href="/">약 검색</a> › 우리 집 약 상자</nav>
<h1>우리 집 약 상자</h1>
<p class="sub">집에 있는 약을 사람별로 저장해 두면 <b>사용기한이 지난 약</b>, <b>회수된 약</b>을 알려 드리고, 같이 먹어도 되는지도 바로 확인할 수 있어요.</p>
<div id="alerts"></div>
<div class="tabs" id="tabs" role="tablist" aria-label="사람별 보기"></div>
<p style="display:flex;gap:8px;flex-wrap:wrap;margin:12px 0"><a class="btn red" href="/scan">📷 바코드로 약 넣기</a><button class="btn" id="addName" type="button">이름으로 약 넣기</button><button class="btn" id="chk" type="button" hidden>이 사람 약 같이 먹어도 되나요?</button><button class="btn" id="shareBox" type="button">가족에게 약 목록 보내기</button></p>
<div id="imp" class="box" hidden style="border-left:6px solid var(--red)"></div>
<div id="pushBox" class="box" hidden></div>
<form id="alarm" class="box" hidden style="border-left:6px solid var(--red)"><p style="margin:0 0 4px"><b>⏰ <span id="alName"></span> 복약 알림</b></p><p class="note" style="margin:0 0 10px">울릴 시간을 골라 주세요. 처방약은 <b>약 봉투에 적힌 시간·횟수대로</b>, 일반약은 설명서 용법대로 맞춰 주세요.</p>
<div class="altimes"><label><input type="checkbox" checked> 아침 <input type="time" value="08:00" aria-label="아침 시간"></label><label><input type="checkbox"> 점심 <input type="time" value="12:30" aria-label="점심 시간"></label><label><input type="checkbox" checked> 저녁 <input type="time" value="18:30" aria-label="저녁 시간"></label><label><input type="checkbox"> 자기 전 <input type="time" value="22:00" aria-label="자기 전 시간"></label></div>
<label class="aldays">며칠 동안 <select id="alDays"><option value="3">3일</option><option value="5">5일</option><option value="7" selected>7일</option><option value="14">14일</option><option value="30">30일</option><option value="0">계속 (직접 지울 때까지)</option></select></label>
<p style="display:flex;gap:8px;flex-wrap:wrap;margin:12px 0 8px"><button class="btn red" type="submit">📅 휴대폰 캘린더에 알림 넣기</button><button class="btn" type="button" id="alClose">닫기</button></p>
<p class="note" style="margin:0">파일이 열리면 캘린더 앱에서 ‘추가’를 눌러 주세요. 알림은 휴대폰 캘린더가 울려 주고, 이 사이트 서버에는 저장하지 않아요. 안드로이드는 내려받은 파일을 눌러 캘린더 앱으로 열면 돼요.</p></form>
<form id="af" class="box" hidden style="display:grid;gap:10px"><div style="display:flex;gap:8px"><input id="aq" type="search" placeholder="약 이름 (예: 타이레놀)" aria-label="약 이름" minlength="2" required style="flex:1;min-width:0;height:46px;border:1px solid var(--line);border-radius:12px;padding:0 12px;font:inherit;font-size:16px;background:var(--bg);color:var(--ink)"><button class="btn ink" type="submit">찾기</button></div><div id="ares" class="list"></div></form>
<ul class="list" id="items"></ul>
<p class="note" style="margin-top:20px">약 상자는 <b>이 휴대폰(브라우저)에만</b> 저장돼요. 다른 기기에서는 보이지 않고, 브라우저 기록을 지우면 사라져요. (회수·사용기한 알림을 켠 경우에만 약 이름·품목코드·사용기한·제조번호가 알림 서버에 저장되고, 끄면 바로 지워요.)</p>
<style>.tabs{display:flex;gap:8px;overflow-x:auto;padding-bottom:4px;margin-top:8px}.tabs button{flex:none}
.bx{border:1px solid var(--line);border-radius:14px;padding:12px 14px;display:grid;gap:8px}.bx.bad{border-color:var(--red);background:var(--redbg)}.bx.soon{border-color:var(--warn)}
.bx .top{display:flex;justify-content:space-between;gap:10px;align-items:flex-start}.bx h3{font-size:17px;margin:0}.bx h3 a{color:inherit}.bx .meta{font-size:14px;color:var(--mute)}
.bx .ed{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.bx select,.bx input{height:42px;border:1px solid var(--line);border-radius:10px;padding:0 8px;font:inherit;font-size:16px;background:var(--bg);color:var(--ink)}
.bx .rm{border:0;background:none;color:var(--mute);font-size:14px;cursor:pointer;min-height:42px;text-decoration:underline}
.res{border-radius:14px;padding:12px 14px;margin-top:10px}.res.stop{background:var(--redbg);border-left:5px solid var(--red)}.res.warn{background:var(--warnbg);border-left:5px solid var(--warn)}
.bx .alm{border:1px solid var(--line);background:var(--bg);color:var(--ink);border-radius:10px;min-height:42px;padding:0 12px;font:inherit;font-size:15px;cursor:pointer}
.altimes{display:grid;grid-template-columns:1fr;gap:8px}.altimes label,.aldays{display:flex;align-items:center;gap:6px;border:1px solid var(--line);border-radius:12px;padding:6px 10px;font-size:15px}.altimes input[type=time],.aldays select{height:40px;border:1px solid var(--line);border-radius:8px;padding:0 6px;font:inherit;font-size:16px;background:var(--bg);color:var(--ink);margin-left:auto;min-width:0}.altimes input[type=checkbox]{width:20px;height:20px}.aldays{margin-top:8px}
.addbtn{display:flex;justify-content:space-between;width:100%;text-align:left;border:1px solid var(--line);border-radius:12px;padding:10px 14px;background:var(--bg);color:var(--ink);font:inherit;cursor:pointer}.addbtn small{color:var(--mute)}</style>
<script>{
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
${BOXJS}
let tab='전체',recalls=[];
{const _set=BOX.set;BOX.set=a=>{_set(a);if(window.pushResync)window.pushResync()};const _add=BOX.add;BOX.add=it=>{const v=_add(it);if(window.pushResync)window.pushResync();return v}}
const lotsOf=r=>String(r.lot||'').split(/,\\s*/).map(x=>x.replace(/\\s/g,'').toUpperCase()).filter(Boolean);
const recallOf=x=>{const rs=recalls.filter(r=>r.seq===x.seq);if(!rs.length)return null;if(x.lot){const L=x.lot.replace(/\\s/g,'').toUpperCase();return rs.some(r=>lotsOf(r).includes(L))?'hit':'other'}return 'maybe'};
function draw(){
  const all=BOX.get(),ps=BOX.people();
  if(tab!=='전체'&&!ps.includes(tab))tab='전체';
  $('#tabs').innerHTML=['전체',...ps].map(p=>'<button type="button" class="fchip'+(p===tab?' on':'')+'" data-tab="'+esc(p)+'" role="tab" aria-selected="'+(p===tab)+'">'+esc(p)+' '+(p==='전체'?all.length:all.filter(x=>x.who===p).length)+'</button>').join('')+'<button type="button" class="fchip" id="np">＋ 사람</button>';
  const list=all.map((x,i)=>({...x,i})).filter(x=>tab==='전체'||x.who===tab);
  const mineP=list.filter(x=>tab!=='전체');$('#chk').hidden=!(tab!=='전체'&&mineP.length>=2);
  const exp=all.filter(x=>{const d=BOX.days(x.exp);return d!==null&&d<0}),soon=all.filter(x=>{const d=BOX.days(x.exp);return d!==null&&d>=0&&d<=30});
  const hit=all.filter(x=>recallOf(x)==='hit'),maybe=all.filter(x=>recallOf(x)==='maybe');
  let a='';
  if(hit.length)a+='<p class="res stop"><b>⛔ 회수 대상 제조번호: '+esc(hit.map(x=>x.name+'('+x.who+')').join(', '))+'</b><br>먹지 말고 산 약국에 문의하세요.</p>';
  if(maybe.length)a+='<p class="res warn"><b>회수된 적 있는 약: '+esc([...new Set(maybe.map(x=>x.name))].join(', '))+'</b><br>상자의 제조번호가 <a href="/recall">회수 목록</a>과 같은지 확인하세요. 바코드로 다시 찍으면 자동으로 비교해 드려요.</p>';
  if(exp.length)a+='<p class="res stop"><b>사용기한 지난 약 '+exp.length+'개</b>: '+esc(exp.map(x=>x.name).join(', '))+'<br><a href="/disposal">남은 약 버리는 법 보기 →</a></p>';
  if(soon.length)a+='<p class="res warn">30일 안에 사용기한이 끝나는 약 '+soon.length+'개: '+esc(soon.map(x=>x.name).join(', '))+'</p>';
  $('#alerts').innerHTML=a;
  if(!list.length){$('#items').innerHTML='<li class="empty">'+(all.length?'이 사람의 약이 아직 없어요.':'약 상자가 비어 있어요. 약 상자의 바코드를 찍거나 이름으로 넣어 보세요.')+'</li>';return}
  list.sort((p,q)=>(BOX.days(p.exp)??9e9)-(BOX.days(q.exp)??9e9));
  $('#items').innerHTML=list.map(x=>{const d=BOX.days(x.exp),rc=recallOf(x);const cls=(d!==null&&d<0)||rc==='hit'?'bad':(d!==null&&d<=30)||rc?'soon':'';
    const st=d===null?'<span class="note">사용기한 미입력</span>':d<0?'<span class="tag closed" style="color:var(--red)">기한 지남</span>':d<=30?'<span class="tag soon">'+d+'일 남음</span>':'<span class="tag open">'+x.exp.replace(/-/g,'.')+'까지</span>';
    return '<li class="bx '+cls+'"><div class="top"><div><h3><a href="/drug/'+esc(x.seq)+'">'+esc(x.name)+'</a></h3><div class="meta">'+esc(x.who)+(x.lot?' · 제조번호 '+esc(x.lot):'')+(rc==='hit'?' · <b style="color:var(--red)">회수 대상</b>':rc?' · 회수 이력 있음':'')+'</div></div>'+st+'</div>'
     +'<div class="ed"><select data-who="'+x.i+'" aria-label="누구 약">'+BOX.people().map(p=>'<option'+(p===x.who?' selected':'')+'>'+esc(p)+'</option>').join('')+'</select><input type="date" data-exp="'+x.i+'" value="'+esc(x.exp||'')+'" aria-label="사용기한"><button type="button" class="alm" data-alarm="'+x.i+'">⏰ 복약 알림</button><button type="button" class="rm" data-rm="'+x.i+'">빼기</button></div></li>'}).join('');
}
$('#tabs').addEventListener('click',e=>{if(e.target.id==='np'){const p=BOX.addPerson(prompt('누구의 약 상자를 만들까요? (예: 엄마, 아빠, 아이)')||'');if(p){tab=p;draw()}return}const b=e.target.closest('[data-tab]');if(b){tab=b.dataset.tab;draw()}});
$('#items').addEventListener('change',e=>{const a=BOX.get();const t=e.target;if(t.dataset.who){a[+t.dataset.who].who=t.value;BOX.set(a);draw()}if(t.dataset.exp){a[+t.dataset.exp].exp=t.value;BOX.set(a);draw()}});
$('#items').addEventListener('click',e=>{const al=e.target.closest('[data-alarm]');if(al){const it=BOX.get()[+al.dataset.alarm];if(!it)return;$('#alName').textContent=it.name;$('#alarm').dataset.name=it.name;$('#alarm').hidden=false;$('#alarm').scrollIntoView({behavior:'smooth',block:'start'});return}const b=e.target.closest('[data-rm]');if(!b)return;const a=BOX.get();a.splice(+b.dataset.rm,1);BOX.set(a);draw()});
$('#chk').addEventListener('click',()=>{const s=[...new Set(BOX.get().filter(x=>x.who===tab).map(x=>x.seq))].slice(0,5);location.href='/check?seqs='+s.join(',')});
$('#addName').addEventListener('click',()=>{$('#af').hidden=!$('#af').hidden;if(!$('#af').hidden)$('#aq').focus()});
$('#af').addEventListener('submit',async e=>{e.preventDefault();const q=$('#aq').value.trim();if(q.length<2)return;$('#ares').innerHTML='<p class="note">찾는 중…</p>';
  try{const j=await (await fetch('/api/yak?action=drug&q='+encodeURIComponent(q))).json();if(!j.ok)throw new Error(j.error);
    const l=j.items.filter(x=>!/취소|취하/.test(x.CANCEL_NAME||'')&&!/수출용/.test(x.ITEM_NAME||'')).slice(0,10);
    $('#ares').innerHTML=l.length?l.map(x=>'<button type="button" class="addbtn" data-seq="'+esc(x.ITEM_SEQ)+'" data-name="'+esc(String(x.ITEM_NAME).replace(/\\(.*?\\)/g,'').trim())+'"><span>'+esc(x.ITEM_NAME)+'<br><small>'+esc(x.ENTP_NAME)+'</small></span><span>＋ 넣기</span></button>').join(''):'<p class="note">검색 결과가 없어요.</p>'}
  catch(er){$('#ares').innerHTML='<p class="note">'+esc(er.message||'오류가 났어요.')+'</p>'}});
$('#ares').addEventListener('click',e=>{const b=e.target.closest('[data-seq]');if(!b)return;if(window.yakValue)setTimeout(window.yakValue,1200);BOX.add({seq:b.dataset.seq,name:b.dataset.name,who:tab==='전체'?'나':tab,exp:''});$('#ares').innerHTML='<p class="note">넣었어요. 아래에서 사용기한을 입력해 주세요.</p>';$('#aq').value='';draw()});
/* 가족에게 약 목록 보내기: 서버 없이 주소(#) 안에 목록을 담아 보냄 — 받은 사람이 열면 '내 약 상자에 넣기' */
const b64e=t=>btoa(String.fromCharCode(...new TextEncoder().encode(t))).replace(/\\+/g,'-').replace(/\\//g,'_').replace(/=+$/,'');
const b64d=t=>new TextDecoder().decode(Uint8Array.from(atob(t.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)));
$('#shareBox').addEventListener('click',async e=>{const l=BOX.get().filter(x=>tab==='전체'||x.who===tab).slice(0,40).map(x=>[x.seq,x.name,x.who||'나',x.exp||'']);
  if(!l.length){alertBox('보낼 약이 없어요. 먼저 약을 넣어 주세요.');return}
  const url=location.origin+'/mybox#share='+b64e(JSON.stringify(l));const who=tab==='전체'?'우리 집':tab;
  const d={title:'약 목록',text:who+' 약 목록이에요 ('+l.length+'개). 열면 내 약 상자에 넣을 수 있어요.',url};
  if(navigator.share){try{await navigator.share(d)}catch(_){}return}
  try{await navigator.clipboard.writeText(d.text+' '+url);e.currentTarget.textContent='링크를 복사했어요 ✓'}catch(_){prompt('이 주소를 복사해서 보내세요',url)}});
const alertBox=t=>{const m=$('#imp');m.innerHTML='<p style="margin:0">'+esc(t)+'</p>';m.hidden=false};
(()=>{const m=location.hash.match(/^#share=([A-Za-z0-9_-]+)/);if(!m)return;let l=[];try{l=JSON.parse(b64d(m[1]))}catch(_){alertBox('받은 약 목록을 읽지 못했어요. 주소가 잘렸는지 확인해 주세요.');return}
  l=l.filter(x=>Array.isArray(x)&&/^\\d+$/.test(String(x[0]))).slice(0,40);if(!l.length)return;
  const box=$('#imp');box.innerHTML='<b>받은 약 목록 '+l.length+'개</b><ul style="margin:8px 0;padding-left:18px">'+l.map(x=>'<li>'+esc(x[1])+' <small class="note">'+esc(x[2])+(x[3]?' · 사용기한 '+esc(x[3]):'')+'</small></li>').join('')+'</ul><p class="note" style="margin:0 0 10px">이 목록은 서버에 저장되지 않고 이 기기에만 들어가요.</p><p style="display:flex;gap:8px;flex-wrap:wrap;margin:0"><button class="btn red" type="button" id="impOk">내 약 상자에 모두 넣기</button><button class="btn" type="button" id="impNo">닫기</button></p>';box.hidden=false;
  $('#impOk').addEventListener('click',()=>{l.forEach(x=>{BOX.addPerson(x[2]);BOX.add({seq:String(x[0]),name:String(x[1]).slice(0,60),who:String(x[2]||'나').slice(0,10),exp:/^\\d{4}-\\d{2}-\\d{2}$/.test(x[3])?x[3]:''})});box.innerHTML='<p style="margin:0">'+l.length+'개를 넣었어요 ✓</p>';history.replaceState(null,'','/mybox');draw();if(window.yakValue)setTimeout(window.yakValue,800)});
  $('#impNo').addEventListener('click',()=>{box.hidden=true;history.replaceState(null,'','/mybox')})})();
/* 복약 알림: 휴대폰 캘린더 파일(.ics) — 서버 저장 없음 */
$('#alClose').addEventListener('click',()=>{$('#alarm').hidden=true});
$('#alarm').addEventListener('submit',e=>{e.preventDefault();const t=[...document.querySelectorAll('.altimes label')].filter(l=>l.querySelector('input[type=checkbox]').checked).map(l=>l.querySelector('input[type=time]').value).filter(Boolean);
  if(!t.length){alert('알림 시간을 하나 이상 골라 주세요.');return}
  const n=new Date(),s=n.getFullYear()+'-'+String(n.getMonth()+1).padStart(2,'0')+'-'+String(n.getDate()).padStart(2,'0');
  location.href='/api/ics?'+new URLSearchParams({n:$('#alarm').dataset.name||'약',t:t.join(','),d:$('#alDays').value,s});if(window.yakValue)setTimeout(window.yakValue,1500)});
/* 회수·사용기한 웹 푸시 알림 — 알림 서버(저장소)가 연결돼 있을 때만 버튼이 보임 */
let PKEY='',syncT=0;
const pOn=()=>{try{return localStorage.getItem('yak_push')==='1'}catch(_){return false}};
const pSet=v=>{try{v?localStorage.setItem('yak_push','1'):(localStorage.removeItem('yak_push'),localStorage.removeItem('yak_push_fp'))}catch(_){}};
const u8=k=>{const s=k.replace(/-/g,'+').replace(/_/g,'/')+'='.repeat((4-k.length%4)%4);return Uint8Array.from(atob(s),c=>c.charCodeAt(0))};
const pItems=()=>{const m=new Map();BOX.get().forEach(x=>{const k=x.seq+'|'+(x.exp||'')+'|'+(x.lot||'');if(!m.has(k))m.set(k,[x.seq,x.name,x.exp||'',x.lot||''])});return [...m.values()].slice(0,80)};
async function pSync(force){if(!pOn())return;const reg=await navigator.serviceWorker.ready;const sub=await reg.pushManager.getSubscription();if(!sub){pSet(false);pDraw();return}
  const items=pItems(),fp=JSON.stringify(items);let old='';try{old=localStorage.getItem('yak_push_fp')||''}catch(_){}if(!force&&fp===old)return;
  const r=await fetch('/api/push?op=sub',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({sub:sub.toJSON(),items})});const j=await r.json().catch(()=>({}));if(!j.ok)throw new Error(j.error||'알림 서버 오류');try{localStorage.setItem('yak_push_fp',fp)}catch(_){}}
window.pushResync=()=>{if(!PKEY||!pOn())return;clearTimeout(syncT);syncT=setTimeout(()=>pSync(false).catch(()=>{}),1500)};
function pDraw(msg){const b=$('#pushBox');const den=('Notification' in window)&&Notification.permission==='denied';
  b.innerHTML=pOn()?'<p style="margin:0 0 8px"><b>🔔 회수·사용기한 알림이 켜져 있어요</b></p><p class="note" style="margin:0 0 10px">사용기한 30일·7일 전, 당일, 지났을 때, 그리고 약 상자의 약에 <b>새 회수 소식</b>이 나오면 하루 한 번(오전 9시쯤) 알려 드려요.</p><button class="btn" type="button" id="pOff">알림 끄기</button>'
   :'<p style="margin:0 0 8px"><b>🔔 회수·사용기한 알림 받기</b></p><p class="note" style="margin:0 0 10px">앱을 열지 않아도 사용기한이 다가오거나 갖고 있는 약에 회수 소식이 나오면 휴대폰 알림으로 알려 드려요. 켜면 약 이름·품목코드·사용기한·제조번호만 알림 서버에 저장돼요(사람 이름표는 보내지 않아요).</p>'+(den?'<p class="note" style="margin:0">이 사이트 알림이 꺼져(차단돼) 있어요. 브라우저 설정 → 사이트 설정 → 알림에서 허용해 주세요.</p>':'<button class="btn red" type="button" id="pOn">알림 켜기</button>');
  if(msg)b.insertAdjacentHTML('beforeend','<p class="note" style="margin:10px 0 0">'+esc(msg)+'</p>');b.hidden=false}
$('#pushBox').addEventListener('click',async e=>{const t=e.target;
  if(t.id==='pOn'){t.disabled=true;t.textContent='켜는 중…';try{const p=await Notification.requestPermission();if(p!=='granted'){pDraw('알림을 허용해야 받을 수 있어요.');return}
      const reg=await navigator.serviceWorker.ready;const sub=(await reg.pushManager.getSubscription())||await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:u8(PKEY)});
      pSet(true);await pSync(true);pDraw(BOX.get().length?'켰어요 ✓ 약을 넣거나 사용기한을 바꾸면 자동으로 반영돼요.':'켰어요 ✓ 이제 약을 넣고 사용기한을 입력해 주세요.');if(window.yakValue)setTimeout(window.yakValue,1200)}
    catch(er){pSet(false);pDraw('알림을 켜지 못했어요. 잠시 뒤 다시 해 주세요.')}}
  if(t.id==='pOff'){t.disabled=true;try{const reg=await navigator.serviceWorker.ready;const sub=await reg.pushManager.getSubscription();if(sub){await fetch('/api/push?op=unsub',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({endpoint:sub.endpoint})}).catch(()=>{});await sub.unsubscribe().catch(()=>{})}}catch(_){}pSet(false);pDraw('알림을 껐고, 알림 서버에서도 지웠어요.')}});
(async()=>{if(!('serviceWorker' in navigator))return;const ios=/iP(hone|ad|od)/.test(navigator.userAgent),sa=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
  if(!('PushManager' in window)||!('Notification' in window)){if(ios&&!sa){try{const j=await (await fetch('/api/push?op=key')).json();if(!j.ready)return}catch(_){return}const b=$('#pushBox');b.innerHTML='<p style="margin:0 0 6px"><b>🔔 회수·사용기한 알림</b></p><p class="note" style="margin:0">아이폰은 이 사이트를 <b>홈 화면에 추가</b>한 뒤, 홈 화면의 아이콘으로 열면 알림을 켤 수 있어요. (아래 공유 버튼 → ‘홈 화면에 추가’)</p>';b.hidden=false}return}
  try{const j=await (await fetch('/api/push?op=key')).json();if(!j.ok||!j.ready)return;PKEY=j.key}catch(_){return}
  pDraw();pSync(false).catch(()=>{})})();
draw();
const seqs=[...new Set(BOX.get().map(x=>x.seq))];
if(seqs.length)fetch('/api/recall?seqs='+seqs.join(',')).then(r=>r.json()).then(j=>{recalls=j.items||[];draw()}).catch(()=>{});
}</script>`;
fs.writeFileSync(new URL('../mybox.html', import.meta.url), page({ title: '우리 집 약 상자 — 사용기한·회수 약 알림 | 이 약, 어디 있지?', desc: '집에 있는 약을 가족별로 저장하고 사용기한이 지난 약, 회수된 약을 확인하세요. 바코드로 쉽게 넣을 수 있어요.', path: '/mybox', body, noindex: false }));
console.log('ok');
