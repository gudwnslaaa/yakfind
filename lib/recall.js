// /api/recall            → 의약품 회수·판매중지 전체 목록 (최신순, CDN 6시간)
// /api/recall?seqs=a,b   → 그중 품목코드가 맞는 것만
import { GUIDES } from './_guides.js';
import { callAll, clean, nz, getQuery } from './_lib.js';
import { recallList, recallKept } from './_recall.js';
import recallPage from './_recall-page.js';
export { recallList };

const d8 = v => { v = String(v || '').replace(/\D/g, ''); return v.length === 8 ? `${v.slice(0, 4)}.${v.slice(4, 6)}.${v.slice(6)}` : ''; };
export default async function handler(req, res) {
  if (getQuery(req).view === 'page') return recallPage(req, res);
  if (getQuery(req).view === 'rss') return recallRss(req, res);
  const seqs = String(getQuery(req).seqs || '').split(',').map(s => s.replace(/\D/g, '')).filter(Boolean);
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  try {
    const got = await recallKept();
    const all = got.v;
    const items = seqs.length ? all.filter(r => seqs.includes(r.seq)) : all;
    res.statusCode = 200;
    res.setHeader('Cache-Control', got.old ? 'public, s-maxage=1800' : 'public, s-maxage=21600, stale-while-revalidate=86400, stale-if-error=604800');
    res.end(JSON.stringify({ ok: true, total: all.length, at: got.at, old: got.old || undefined, items }));
  } catch (e) {
    res.statusCode = 502; res.setHeader('Cache-Control', 'no-store');
    res.end(JSON.stringify({ ok: false, error: '회수 정보를 받아오지 못했어요.' }));
  }
}

// /rss.xml → 최근 회수·판매중지 의약품 (네이버 서치어드바이저 RSS 제출용 — 사이트에서 가장 자주 바뀌는 정보)
const x = v => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const rfc = ymd => { const m = String(ymd).match(/^(\d{4})(\d{2})(\d{2})$/); return (m ? new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], 0)) : new Date()).toUTCString(); };
async function recallRss(req, res) {
  const SITE = 'https://yakfind.vercel.app';
  try {
    const got = await recallKept();
    const all = got.v.filter(r => r.seq && r.name).slice(0, 30);
    const items = all.map(r => `  <item>
    <title>${x(`[회수·판매중지] ${r.name}`)}</title>
    <link>${SITE}/drug/${r.seq}</link>
    <guid isPermaLink="false">recall-${x(r.seq)}-${x(r.date)}-${x(r.lot || 'all')}</guid>
    <pubDate>${rfc(r.date)}</pubDate>
    <description>${x(`${r.entp} · ${r.reason || '사유 비공개'}${r.lot ? ` · 제조번호 ${r.lot}` : ''}${r.useBy ? ` · 사용기한 ${r.useBy}` : ''}. 갖고 있는 약의 제조번호가 같을 때만 해당돼요.`)}</description>
  </item>`).join('\n');
    const gItems = GUIDES.map(g => `  <item>
    <title>${x(g.title)}</title>
    <link>${SITE}/guide/${g.slug}</link>
    <guid isPermaLink="true">${SITE}/guide/${g.slug}</guid>
    <pubDate>${rfc(g.updated.replace(/-/g, ''))}</pubDate>
    <description>${x(g.desc)}</description>
  </item>`).join('\n');
    const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>이 약, 어디 있지? — 약·병원 가이드와 회수·판매중지 소식</title>
  <link>${SITE}/recall</link>
  <atom:link href="${SITE}/rss.xml" rel="self" type="application/rss+xml"/>
  <description>공휴일 약국·아이 진료·감기약 성분 겹침 가이드와, 식약처가 발표한 의약품 회수·판매중지 정보를 알려 드려요. 같은 성분 약 찾기, 지금 문 연 약국 찾기도 함께 이용하세요.</description>
  <language>ko</language>
  <lastBuildDate>${rfc([...GUIDES.map(g => g.updated.replace(/-/g, '')), ...(all.length ? [all[0].date] : [])].sort().pop())}</lastBuildDate>
${gItems}
${items}
</channel>
</rss>
`;
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/rss+xml; charset=utf-8');
    res.setHeader('Cache-Control', got.old ? 'public, s-maxage=1800' : 'public, s-maxage=21600, stale-while-revalidate=86400, stale-if-error=604800');
    res.end(body);
  } catch (e) {
    res.statusCode = 503; res.setHeader('Retry-After', '300'); res.setHeader('Cache-Control', 'no-store'); res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.end('잠시 후 다시 시도해 주세요.');
  }
}
