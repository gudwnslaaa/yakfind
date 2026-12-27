// /api/shortage?seq=품목코드 → 약 페이지 배지용 / /shortage → 목록 페이지(?view=page)
import { esc, dispName, page, sendHtml, failPage, getQuery, ymdKst, oldNote, OLD_CACHE } from './_lib.js';
import { shortageKept } from './_shortage.js';

const fmt = v => v.length === 8 ? `${v.slice(0, 4)}.${v.slice(4, 6)}.${v.slice(6)}` : v;
// '병원 주사·백신'인지 이름으로만 나눔 (자료에 제형 칸이 없음). '…주' 뒤에 숫자·괄호가 오거나 이름이 끝나면 주사제
// HOSP_NAMES: 이름에 표시가 없지만 병원에서만 쓰는 약 (투석액, 흡입마취제, 조영제, 알레르기 검사·치료용, 혈액제제, 안과 수술용)
const HOSP_NAMES = /페리퓨어|테렐액|가스트로그라핀|노보헬리젠|알러젠익스트렉트|스킨테스트|베리플라스트|하이셀멸균액/;
const isHosp = n => /주사|펜주|프리필드|시린지|백신|수액|투석|키트/.test(n) || HOSP_NAMES.test(n) || /[가-힣A-Za-z]주(?=$|[\s\d([])/.test(n.replace(/\([^()]*\)/g, ''));
const flat = s => s.toLowerCase().replace(/\s+/g, '');
const SRC = 'https://www.data.go.kr/data/15057899/openapi.do';

export default async function handler(req, res) {
  const q = getQuery(req);
  if (q.view === 'page') return listPage(res);
  const seq = String(q.seq || '').replace(/\D/g, '').slice(0, 12);
  const send = (o, cc) => { if (res.headersSent) return; res.statusCode = 200; res.setHeader('Content-Type', 'application/json; charset=utf-8'); res.setHeader('Cache-Control', cc); res.end(JSON.stringify(o)); };
  if (!seq) return send({ ok: false, items: [] }, 'public, s-maxage=86400');
  try {
    const got = await shortageKept();
    send({ ok: true, at: ymdKst(got.at), items: got.v.filter(r => r.seq === seq).slice(0, 3).map(r => ({ ...r, name: dispName(r.name) })) }, got.old ? 'public, s-maxage=1800' : 'public, max-age=600, s-maxage=43200, stale-while-revalidate=86400');
  } catch { send({ ok: false, items: [] }, 'public, s-maxage=600'); } // 못 받았을 때 '없음'이라 하지 않고 배지만 안 보임
}

async function listPage(res) {
  try {
    const got = await shortageKept(), all = got.v.map(r => { const name = dispName(r.name); return { ...r, name, hosp: isHosp(name) }; }), list = all.slice(0, 500);
    const months = new Map();
    for (const r of list) { const m = r.date.slice(0, 6); if (!months.has(m)) months.set(m, []); months.get(m).push(r); }
    const body = `
<nav class="crumb"><a href="/">약 검색</a> › 공급 중단 보고된 약</nav>
<h1>공급 중단이 보고된 약</h1>
<p class="sub">제약회사가 최근 2년 동안 식약처에 생산·수입·공급 중단을 보고한 약 ${all.length}개예요. 가장 최근 보고가 위에 있어요.</p>
${got.old ? oldNote(got.at) : ''}
<div class="box cta"><b>이렇게 보세요</b><p class="note" style="margin:6px 0 0">보고된 약이라도 약국에 남은 재고가 있을 수 있고, 그 뒤에 다시 공급되기도 해요. 약국에 전화로 먼저 물어보세요. 중단 이유와 다시 공급되는 날짜는 이 자료에 없어요.</p></div>
<p><input id="rq" type="search" placeholder="약 이름·회사로 찾기" aria-label="공급 중단 목록에서 찾기" style="width:100%;max-width:420px;height:46px;border:1px solid var(--line);border-radius:12px;padding:0 14px;font:inherit;font-size:16px;background:var(--bg);color:var(--ink)"></p>
<div class="filters" role="group" aria-label="종류로 거르기"><button type="button" class="fchip on" data-f="" aria-pressed="true">전체</button><button type="button" class="fchip" data-f="p" aria-pressed="false">약국에서 사는 약</button><button type="button" class="fchip" data-f="h" aria-pressed="false">병원 주사·백신</button></div>
<div id="none" role="status" hidden><p style="margin:20px 0 4px;font-weight:700"></p><p class="note" style="margin:0"></p></div>
${[...months].map(([m, l]) => `<h2 class="mon">${m.slice(0, 4)}년 ${+m.slice(4)}월 <small class="note">${l.length}개</small></h2><ul class="list">${l.map(r => `<li class="dur rc" data-t="${esc(flat(r.name + ' ' + r.entp))}" data-f="${r.hosp ? 'h' : 'p'}"><b>${r.seq ? `<a href="/drug/${esc(r.seq)}">${esc(r.name)}</a>` : esc(r.name)}</b><small>${esc(r.entp)} · ${esc(r.kind)} 중단 · 보고 ${esc(fmt(r.date))}${r.stop ? ` · 중단일 ${esc(fmt(r.stop))}` : ''}${r.why ? `<br>이유: ${esc(r.why)}` : ''}${r.plan ? `<br>회사가 적은 공급 계획: ${esc(r.plan)}` : ''}</small></li>`).join('')}</ul>`).join('')}
${all.length > list.length ? `<p class="note">최근 ${list.length}개만 보여 드려요.</p>` : ''}
<p class="note" style="margin-top:20px">자료: 식품의약품안전처 <a href="${SRC}" target="_blank" rel="noopener">의약품 생산·수입·공급 중단 정보</a>(공공데이터포털). 하루 한 번 받아요(정보 확인 ${ymdKst(got.at)}).</p>
<script>{const q=document.getElementById('rq'),none=document.getElementById('none'),chips=[...document.querySelectorAll('.fchip')];let f='';
const run=()=>{const v=q.value.toLowerCase().replace(/\\s+/g,'');let hit=0,all=0;
for(const h of document.querySelectorAll('.mon')){const ul=h.nextElementSibling;let n=0;for(const li of ul.children){const t=!v||li.dataset.t.includes(v),ok=t&&(!f||li.dataset.f===f);all+=t;n+=ok;li.hidden=!ok}h.hidden=ul.hidden=!n;h.querySelector('small').textContent=n+'개';hit+=n}
none.hidden=hit>0;if(!hit){const [a,b]=none.children;a.textContent=all?'이 종류에는 찾는 약이 없어요.':'찾는 약이 목록에 없어요. 공급 중단이 보고되지 않은 약이에요.';b.textContent=all?'[전체]를 누르면 '+all+'개가 있어요.':'최근 2년 안에 보고된 약만 담은 목록이에요.'}};
q.addEventListener('input',run);for(const c of chips)c.addEventListener('click',()=>{f=c.dataset.f;for(const x of chips){x.classList.toggle('on',x===c);x.setAttribute('aria-pressed',x===c)}run()});if(q.value)run()}</script>`;
    sendHtml(res, 200, page({ title: '공급 중단이 보고된 약 목록 | 이 약, 어디 있지?', desc: `제약회사가 식약처에 생산·수입·공급 중단을 보고한 약 ${all.length}개를 최신순으로 확인하세요.`, path: '/shortage', body }), got.old ? OLD_CACHE : 43200);
  } catch (e) { failPage(res, '공급 중단 정보 서버 응답 없음'); }
}
