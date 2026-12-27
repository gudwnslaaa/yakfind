// /moonlight → 전국 달빛어린이병원·소아전문센터 (밤·휴일 소아 진료)
import { esc, clean, DAYS, fmt, OLD_SIDO, page, sendHtml, failPage, notFound, getQuery, itemListLd, crumbLd, oldNote, OLD_CACHE } from './_lib.js';
import { babyKept } from './_clinic.js';

const HOL = "['2026-12-25','2027-01-01','2027-02-06','2027-02-07','2027-02-08','2027-02-09','2027-03-01','2027-05-01','2027-05-03','2027-05-05','2027-05-13','2027-06-06','2027-07-17','2027-07-19','2027-08-15','2027-08-16','2027-09-14','2027-09-15','2027-09-16','2027-10-03','2027-10-04','2027-10-09','2027-10-11','2027-12-25','2027-12-27']";
const txt = h => { if (!h) return '휴진'; const [s, c] = h.split('-'); return `${fmt(s)}~<wbr>${fmt(c)}`; };
const late = h => h && +h.split('-')[1] >= 2000;
// 지역 주소: 시·도(/moonlight/서울)와 도 안의 시·군(/moonlight/수원)
export const SHORT = { 서울특별시: '서울', 부산광역시: '부산', 대구광역시: '대구', 인천광역시: '인천', 전남광주통합특별시: '광주', 대전광역시: '대전', 울산광역시: '울산', 세종특별자치시: '세종', 경기도: '경기', 강원특별자치도: '강원', 충청북도: '충북', 충청남도: '충남', 전북특별자치도: '전북', 경상북도: '경북', 경상남도: '경남', 제주특별자치도: '제주' };
const LABEL = { 광주: '광주·전남' };
const ALIAS = { 전남: '광주' };
export function regionOfBaby(x) {
  const t = clean(x.addr).split(' '); const sido = OLD_SIDO[t[0]] || t[0]; const ss = SHORT[sido];
  let city = null, cityLabel = null;
  if (t[1] && /[시군]$/.test(t[1]) && !/구$/.test(t[1])) { city = t[1].replace(/[시군]$/, ''); cityLabel = t[1]; if (Object.values(SHORT).includes(city)) { city = ss + city; cityLabel = ss + ' ' + cityLabel; } }
  return { sido, ss, city, cityLabel };
}
export function babyRegions(list) {
  const map = new Map();
  for (const x of list) { const r = regionOfBaby(x); if (!r.ss) continue;
    if (!map.has(r.ss)) map.set(r.ss, { slug: r.ss, label: LABEL[r.ss] || r.ss, n: 0, sido: r.sido, kind: 'sido' }); map.get(r.ss).n++;
    if (r.city) { if (!map.has(r.city)) map.set(r.city, { slug: r.city, label: r.cityLabel, short: r.cityLabel.replace(/^\S+ /, ''), n: 0, parent: r.ss, kind: 'city' }); map.get(r.city).n++; } }
  return map;
}


// 화면에서 도는 코드 (진료 중 표시, 내 주변 찾기). 전국 화면은 병원 자료를 버튼을 누를 때 따로 받아요.
const CLIENT = String.raw`{
const H=new Set(__HOL__);const n=new Date(),ymd=n.getFullYear()+'-'+String(n.getMonth()+1).padStart(2,'0')+'-'+String(n.getDate()).padStart(2,'0');
const qi=H.has(ymd)?7:(n.getDay()+6)%7,m=n.getHours()*60+n.getMinutes();
const tm=t=>{t=String(t).replace(/\D/g,'');if(t.length<3)return null;t=t.padStart(4,'0');return +t.slice(0,2)*60+ +t.slice(2)};
const st=hs=>{const h=String(hs).split('|')[qi];let open=false,left=null;if(h){const [s,e]=h.split('-').map(tm);if(s!==null&&e!==null){open=e>s?(m>=s&&m<e):(m>=s||m<e);left=(e-m+1440)%1440}}return {open,left}};
const mark=li=>{const c=li.querySelector('[data-d="'+qi+'"]');if(c)c.classList.add('today');const {open,left}=st(li.dataset.h);li.dataset.open=open?1:0;const b=li.querySelector('.now');b.hidden=false;
  if(open&&left<=30){b.className='tag now soon';b.textContent='곧 마감 · '+left+'분'}else if(open){b.className='tag now open';b.textContent='지금 진료 중'}else{b.className='tag now closed';b.textContent='지금 진료 안 함'}};
let lis=[...document.querySelectorAll('.ph')];lis.forEach(mark);
let onlyOpen=false;const apply=()=>{for(const li of lis)li.hidden=onlyOpen&&li.dataset.open!=='1'};
const ob=document.getElementById('mopen');ob.addEventListener('click',e=>{onlyOpen=!onlyOpen;e.currentTarget.classList.toggle('ink',onlyOpen);apply()});
const rad=x=>x*Math.PI/180,dist=(a,b,c,d)=>{const R=6371,x=rad(c-a),y=rad(d-b),h=Math.sin(x/2)**2+Math.cos(rad(a))*Math.cos(rad(c))*Math.sin(y/2)**2;return 2*R*Math.asin(Math.sqrt(h))};
const km=d=>d<1?Math.round(d*1000)+'m':d.toFixed(1)+'km';
const NATION=!!document.getElementById('mreg'),msg=document.getElementById('mmsg'),ul=document.getElementById('mnear');
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const F=t=>{t=String(t||'').replace(/\D/g,'');if(t.length<3)return '';t=t.padStart(4,'0');return t.slice(0,2)+':'+t.slice(2)};
const D=['월','화','수','목','금','토','일','공휴일'];
const card=(x,d)=>{const map=x.lat?'https://map.kakao.com/link/map/'+encodeURIComponent(x.name)+','+x.lat+','+x.lon:'https://map.naver.com/p/search/'+encodeURIComponent(x.name);
  return '<li class="ph" data-h="'+E(x.h.join('|'))+'"><div class="hd"><h3>'+E(x.name)+'</h3><span class="badges"><span class="tag now closed" hidden></span>'+(x.h[6]?'<span class="tag otc">일요일</span>':'')+(x.h[7]?'<span class="tag otc">공휴일</span>':'')+'</span></div>'
  +'<div class="addr">'+E(x.addr)+' <span class="dist">· '+km(d)+'</span></div><div class="hrs">'+D.map((w,i)=>'<div class="'+(x.h[i]?'':'off')+'" data-d="'+i+'"><b>'+w+'</b>'+(x.h[i]?F(x.h[i].split('-')[0])+'~<wbr>'+F(x.h[i].split('-')[1]):'휴진')+'</div>').join('')+'</div>'
  +(x.note?'<p class="note" style="margin:0 0 8px">'+E(x.note)+'</p>':'')+'<div class="acts">'+(x.tel?'<a class="btn red" href="tel:'+E(String(x.tel).replace(/[^\d]/g,''))+'">전화 '+E(x.tel)+'</a>':'')+'<a class="btn" href="'+E(map)+'" target="_blank" rel="noopener">지도 보기</a><button class="rep" type="button" data-report="'+E(x.name+' ('+x.addr+')')+'">정보가 틀려요</button></div></li>'};
let data=null;const load=async()=>{if(data)return data;const r=await fetch('/api/clinic?mode=baby');const j=await r.json();if(!j.ok)throw new Error('x');return data=j.items};
if(NATION){load().then(a=>{const k=a.filter(x=>st(x.h.join('|')).open).length;const s=document.getElementById('msum');s.textContent='지금 진료 중 '+k+'곳 · 전국 '+a.length+'곳';s.hidden=false}).catch(()=>{})}
document.getElementById('mgeo').addEventListener('click',()=>{if(!navigator.geolocation){msg.textContent=NATION?'위치 기능을 쓸 수 없어요. 아래에서 지역을 골라 주세요.':'위치 기능을 쓸 수 없어요.';return}msg.textContent='위치 확인 중…';
  navigator.geolocation.getCurrentPosition(async p=>{const la=p.coords.latitude,lo=p.coords.longitude;
    if(NATION){let a;try{a=await load()}catch(e){msg.textContent='병원 정보를 받아오지 못했어요. 아래에서 지역을 골라 주세요.';return}
      const arr=a.filter(x=>x.lat).map(x=>[dist(la,lo,x.lat,x.lon),x]).sort((p,q)=>p[0]-q[0]).slice(0,10);
      ul.innerHTML=arr.map(([d,x])=>card(x,d)).join('');lis=[...ul.children];lis.forEach(mark);ul.hidden=false;ob.hidden=false;apply();msg.textContent='가까운 10곳이에요.';return}
    const arr=lis.filter(li=>li.dataset.lat).map(li=>[dist(la,lo,+li.dataset.lat,+li.dataset.lon),li]).sort((a,b)=>a[0]-b[0]).slice(0,20);
    ul.innerHTML='';for(const [d,li] of arr){const c=li.cloneNode(true);c.querySelector('.dist').textContent='· '+km(d);ul.appendChild(c)}
    ul.hidden=false;document.getElementById('mall').hidden=true;lis=[...ul.children];apply();msg.textContent='가까운 20곳이에요.'},
  ()=>{msg.textContent=NATION?'위치를 확인하지 못했어요. 아래에서 지역을 골라 주세요.':'위치를 확인하지 못했어요.'},{timeout:10000,maximumAge:120000})});
}`;

export default async function handler(req, res) {
  try {
    const got = await babyKept();
    const all = got.v;
    let region = String(getQuery(req).region || '').trim(); region = ALIAS[region] || region;
    const regs = babyRegions(all);
    const cur = region ? regs.get(region) : null;
    if (region && !cur) return notFound(res, `'${region}' 지역의 달빛어린이병원을 찾지 못했어요.`);
    const list = cur ? all.filter(x => { const r = regionOfBaby(x); return cur.kind === 'sido' ? r.ss === cur.slug : r.city === cur.slug; }) : all;
    const sidos = [...regs.values()].filter(r => r.kind === 'sido').sort((a, b) => a.label.localeCompare(b.label, 'ko'));
    const cities = cur ? [...regs.values()].filter(r => r.kind === 'city' && r.parent === (cur.kind === 'sido' ? cur.slug : cur.parent)).sort((a, b) => b.n - a.n) : [];
    const chip = (r, on) => `<a class="fchip${on ? ' on' : ''}" style="display:inline-flex;align-items:center;text-decoration:none;flex:none" href="/moonlight/${encodeURIComponent(r.slug)}">${esc(r.short || r.label)} ${r.n}</a>`;
    const where = cur ? cur.label : '';
    const groups = new Map();
    for (const x of list) { let s = x.addr.split(' ')[0] || '기타'; s = OLD_SIDO[s] || s; if (!groups.has(s)) groups.set(s, []); groups.get(s).push(x); }
    const order = [...groups.keys()].sort((a, b) => a.localeCompare(b, 'ko'));
    const nNight = list.filter(x => x.h.slice(0, 5).some(late)).length, nSun = list.filter(x => x.h[6]).length, nHol = list.filter(x => x.h[7]).length;
    const card = x => {
      const map = x.lat ? `https://map.kakao.com/link/map/${encodeURIComponent(x.name)},${x.lat},${x.lon}` : `https://map.naver.com/p/search/${encodeURIComponent(x.name)}`;
      return `<li class="ph" data-h="${esc(x.h.join('|'))}" data-lat="${esc(x.lat || '')}" data-lon="${esc(x.lon || '')}">
<div class="hd"><h3>${esc(x.name)}</h3><span class="badges"><span class="tag now closed" hidden></span>${x.h[6] ? '<span class="tag otc">일요일</span>' : ''}${x.h[7] ? '<span class="tag otc">공휴일</span>' : ''}</span></div>
<div class="addr">${esc(x.addr)} <span class="dist"></span></div>
<div class="hrs">${DAYS.map((d, i) => `<div class="${x.h[i] ? '' : 'off'}" data-d="${i}"><b>${d}</b>${x.h[i] ? txt(x.h[i]) : '휴진'}</div>`).join('')}</div>
${x.note ? `<p class="note" style="margin:0 0 8px">${esc(x.note)}</p>` : ''}
<div class="acts">${x.tel ? `<a class="btn red" href="tel:${esc(x.tel.replace(/[^\d]/g, ''))}">전화 ${esc(x.tel)}</a>` : ''}<a class="btn" href="${esc(map)}" target="_blank" rel="noopener">지도 보기</a><button class="rep" type="button" data-report="${esc(x.name + ' (' + x.addr + ')')}">정보가 틀려요</button></div></li>`;
    };
    const head = `
<nav class="crumb"><a href="/">약 검색</a> › ${cur ? `<a href="/moonlight">달빛어린이병원</a> › ${cur.kind === 'city' ? `<a href="/moonlight/${encodeURIComponent(cur.parent)}">${esc(regs.get(cur.parent).label)}</a> › ${esc(cur.short)}` : esc(cur.label)}` : '달빛어린이병원'}</nav>
<h1>${cur ? esc(where) + ' ' : ''}달빛어린이병원${cur ? '' : '·소아전문센터'}</h1>
<p class="sub">밤이나 휴일에 아이가 아플 때 응급실 대신 갈 수 있는 ${cur ? esc(where) + ' ' : '전국 '}소아 진료 병원 ${list.length}곳이에요. 평일 밤(오후 8시 이후) 진료 ${nNight}곳, 일요일 ${nSun}곳, 공휴일 ${nHol}곳이에요.</p>
${got.old ? oldNote(got.at) : ''}
<div class="box" style="background:var(--redbg);border-left:6px solid var(--red)"><b>숨쉬기 힘들어하거나, 의식이 흐리거나, 경련이 멈추지 않으면 바로 119</b><p style="margin:8px 0 0"><a class="btn red" href="tel:119">119 전화</a> <a class="btn" href="/er">가까운 응급실</a></p></div>
<p class="note" style="margin:12px 0 0">해열제 먹이는 간격이 헷갈리면 → <a href="/fever"><b>아이 해열제 교차복용 정리·먹인 시간 기록</b></a></p>`;
    // 전국 화면: 전체 목록 대신 '내 주변'과 '지역 고르기'만 (목록은 지역 페이지에서)
    const nation = cur ? '' : `
<p id="msum" class="tag open" style="display:inline-block;margin:14px 0 0;font-size:15px" hidden></p>
<p style="margin:14px 0"><button class="btn red" id="mgeo" type="button">📍 내 주변 가까운 10곳 보기</button> <button class="btn" id="mopen" type="button" hidden>지금 진료 중인 곳만</button> <span class="note" id="mmsg"></span></p>
<ul class="list" id="mnear" hidden></ul>
<h2 id="mreg">지역에서 고르기</h2>
<p class="note" style="margin-top:0">지역을 누르면 그 지역 병원의 요일별 진료시간과 지금 진료 중인지 볼 수 있어요.</p>
${sidos.map(r => { const cs = [...regs.values()].filter(c => c.kind === 'city' && c.parent === r.slug).sort((a, b) => b.n - a.n);
  return `<section style="margin:0 0 12px"><a class="btn" style="display:flex;justify-content:space-between;align-items:center" href="/moonlight/${encodeURIComponent(r.slug)}"><b>${esc(r.label)}</b><span class="note">${r.n}곳 →</span></a>${cs.length > 1 ? `<div style="display:flex;gap:6px;flex-wrap:wrap;margin:6px 0 0">${cs.map(c => chip(c, false)).join('')}</div>` : ''}</section>`; }).join('')}`;
    const regional = !cur ? '' : `
<p style="margin:16px 0"><button class="btn red" id="mgeo" type="button">내 위치에서 가까운 순으로 보기</button> <button class="btn" id="mopen" type="button">지금 진료 중인 곳만</button> <span class="note" id="mmsg"></span></p>
<nav class="scroll" aria-label="지역별 보기" style="display:flex;gap:8px;flex-wrap:nowrap;overflow-x:auto;padding-bottom:6px;margin-bottom:8px;scrollbar-width:thin"><a class="fchip" style="display:inline-flex;align-items:center;text-decoration:none;flex:none" href="/moonlight">전국 ${all.length}</a>${sidos.map(r => chip(r, cur.slug === r.slug || cur.parent === r.slug)).join('')}</nav>
${cities.length ? `<nav class="scroll" aria-label="시·군별 보기" style="display:flex;gap:8px;flex-wrap:nowrap;overflow-x:auto;padding-bottom:6px;margin-bottom:8px">${cities.map(r => chip(r, cur.slug === r.slug)).join('')}</nav>` : ''}
<div id="mall">${order.map((s, i) => `<section id="s${i}"><h2>${esc(s)} <small class="note">${groups.get(s).length}곳</small></h2><ul class="list">${groups.get(s).map(card).join('')}</ul></section>`).join('')}</div>
<ul class="list" id="mnear" hidden></ul>`;
    const body = head + nation + regional + `
<p class="note" style="margin-top:20px">진료시간은 병원이 국립중앙의료원에 신고한 정보예요. 접수 마감이 진료 종료보다 이를 수 있으니 가기 전에 꼭 전화로 확인하세요. 자료: 국립중앙의료원 전국 병·의원 찾기 서비스.</p>
<script>${CLIENT.replace('__HOL__', HOL)}</script>`;
    const names = list.slice(0, 3).map(x => x.name).join(', ');
    sendHtml(res, 200, page({ title: cur ? `${where} 달빛어린이병원 ${list.length}곳 — 밤·주말·공휴일 진료시간 | 이 약, 어디 있지?` : `달빛어린이병원 ${list.length}곳 — 밤·휴일 소아 진료 병원 찾기 | 이 약, 어디 있지?`,
      desc: cur ? `${where} 달빛어린이병원 ${list.length}곳(${names} 등)의 평일 밤·토요일·일요일·공휴일 진료시간과 전화번호, 지금 진료 중인지 확인하세요.` : `밤이나 주말·공휴일에 아이가 아플 때 갈 수 있는 달빛어린이병원·소아전문센터 ${list.length}곳. 요일별 진료시간, 지금 진료 중인지, 전화번호까지 확인하세요.`,
      path: cur ? `/moonlight/${encodeURIComponent(region)}` : '/moonlight', body,
      jsonld: [!cur ? itemListLd('지역별 달빛어린이병원', sidos.map(r => ({ name: `${r.label} 달빛어린이병원 ${r.n}곳`, url: `https://yakfind.vercel.app/moonlight/${encodeURIComponent(r.slug)}` }))) : itemListLd(`${where} 달빛어린이병원`, list.map(x => ({ item: { '@type': 'MedicalClinic', name: x.name, address: x.addr, ...(x.tel ? { telephone: x.tel } : {}), ...(x.lat ? { geo: { '@type': 'GeoCoordinates', latitude: +x.lat, longitude: +x.lon } } : {}) } }))),
        crumbLd(cur ? [['홈', '/'], ['달빛어린이병원', '/moonlight'], [where, `/moonlight/${encodeURIComponent(region)}`]] : [['홈', '/'], ['달빛어린이병원', '/moonlight']])] }), got.old ? OLD_CACHE : 43200);
  } catch (e) { failPage(res, e.message); }
}
