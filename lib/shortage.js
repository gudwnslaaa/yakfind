// /api/shortage?seq=품목코드 → 약 페이지 배지용 / /shortage → 목록 페이지(?view=page)
import { esc, page, sendHtml, failPage, getQuery, ymdKst, oldNote, OLD_CACHE } from './_lib.js';
import { shortageKept } from './_shortage.js';

const fmt = v => v.length === 8 ? `${v.slice(0, 4)}.${v.slice(4, 6)}.${v.slice(6)}` : v;
const SRC = 'https://www.data.go.kr/data/15057899/openapi.do';

export default async function handler(req, res) {
  const q = getQuery(req);
  if (q.view === 'page') return listPage(res);
  const seq = String(q.seq || '').replace(/\D/g, '').slice(0, 12);
  const send = (o, cc) => { if (res.headersSent) return; res.statusCode = 200; res.setHeader('Content-Type', 'application/json; charset=utf-8'); res.setHeader('Cache-Control', cc); res.end(JSON.stringify(o)); };
  if (!seq) return send({ ok: false, items: [] }, 'public, s-maxage=86400');
  try {
    const got = await shortageKept();
    send({ ok: true, at: ymdKst(got.at), items: got.v.filter(r => r.seq === seq).slice(0, 3) }, got.old ? 'public, s-maxage=1800' : 'public, max-age=600, s-maxage=43200, stale-while-revalidate=86400');
  } catch { send({ ok: false, items: [] }, 'public, s-maxage=600'); } // 못 받았을 때 '없음'이라 하지 않고 배지만 안 보임
}

async function listPage(res) {
  try {
    const got = await shortageKept(), all = got.v, list = all.slice(0, 500);
    const months = new Map();
    for (const r of list) { const m = r.date.slice(0, 6); if (!months.has(m)) months.set(m, []); months.get(m).push(r); }
    const body = `
<nav class="crumb"><a href="/">약 검색</a> › 공급 중단 보고된 약</nav>
<h1>공급 중단이 보고된 약</h1>
<p class="sub">제약회사가 최근 2년 동안 식약처에 생산·수입·공급 중단을 보고한 약 ${all.length}개예요. 가장 최근 보고가 위에 있어요.</p>
${got.old ? oldNote(got.at) : ''}
<div class="box cta"><b>이렇게 보세요</b><p class="note" style="margin:6px 0 0">보고된 약이라도 약국에 남은 재고가 있을 수 있고, 그 뒤에 다시 공급되기도 해요. 약국에 전화로 먼저 물어보세요. 중단 이유와 다시 공급되는 날짜는 이 자료에 없어요.</p></div>
<p><input id="rq" type="search" placeholder="약 이름·회사로 찾기" aria-label="공급 중단 목록에서 찾기" style="width:100%;max-width:420px;height:46px;border:1px solid var(--line);border-radius:12px;padding:0 14px;font:inherit;font-size:16px;background:var(--bg);color:var(--ink)"></p>
${[...months].map(([m, l]) => `<h2>${m.slice(0, 4)}년 ${+m.slice(4)}월 <small class="note">${l.length}개</small></h2><ul class="list">${l.map(r => `<li class="dur rc" data-t="${esc((r.name + ' ' + r.entp).toLowerCase())}"><b>${r.seq ? `<a href="/drug/${esc(r.seq)}">${esc(r.name)}</a>` : esc(r.name)}</b><small>${esc(r.entp)} · ${esc(r.kind)} 중단 · 보고 ${esc(fmt(r.date))}${r.stop ? ` · 중단일 ${esc(fmt(r.stop))}` : ''}${r.why ? `<br>이유: ${esc(r.why)}` : ''}${r.plan ? `<br>회사가 적은 공급 계획: ${esc(r.plan)}` : ''}</small></li>`).join('')}</ul>`).join('')}
${all.length > list.length ? `<p class="note">최근 ${list.length}개만 보여 드려요.</p>` : ''}
<p class="note" style="margin-top:20px">자료: 식품의약품안전처 <a href="${SRC}" target="_blank" rel="noopener">의약품 생산·수입·공급 중단 정보</a>(공공데이터포털). 하루 한 번 받아요(정보 확인 ${ymdKst(got.at)}).</p>
<script>{const q=document.getElementById('rq');q.addEventListener('input',()=>{const v=q.value.trim().toLowerCase();for(const li of document.querySelectorAll('.rc'))li.hidden=v&&!li.dataset.t.includes(v)})}</script>`;
    sendHtml(res, 200, page({ title: '공급 중단이 보고된 약 목록 | 이 약, 어디 있지?', desc: `제약회사가 식약처에 생산·수입·공급 중단을 보고한 약 ${all.length}개를 최신순으로 확인하세요.`, path: '/shortage', body }), got.old ? OLD_CACHE : 43200);
  } catch (e) { failPage(res, '공급 중단 정보 서버 응답 없음'); }
}
