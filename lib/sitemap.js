// /sitemaps/drugs.xml, /sitemaps/pharmacy.xml → 검색엔진용 주소 목록
import { GUIDES } from './_guides.js';
import { POPULAR_SEQS, MOONLIGHT_REGIONS, PHARMACY_REGIONS } from './_sitemap-data.js';
import { callAll, SIDO, getQuery, SITE, INGR_LIST, SYMPTOMS } from './_lib.js';

// 주소는 문자열 또는 { loc, lastmod } (lastmod는 정확히 아는 경우에만 — 가이드의 마지막 확인일)
const xml = urls => `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => { const o = typeof u === 'string' ? { loc: u } : u; return `  <url><loc>${o.loc.replace(/&/g, '&amp;')}</loc>${o.lastmod ? `<lastmod>${o.lastmod}</lastmod>` : ''}</url>`; }).join('\n')}\n</urlset>\n`;

export default async function handler(req, res) {
  const type = String(getQuery(req).type || '');
  try {
    let urls = [];
    if (type === 'guides') {
      // 가이드 글 — 새 사이트가 먼저 수집되길 바라는 페이지(직접 쓴 글, 출처·확인일 있음)
      const last = GUIDES.map(g => g.updated).sort().pop();
      urls = [{ loc: `${SITE}/guide`, lastmod: last }, ...GUIDES.map(g => ({ loc: `${SITE}/guide/${g.slug}`, lastmod: g.updated })), `${SITE}/about`];
    } else if (type === 'drugs') {
      // 2026-12: 새 사이트가 비슷한 약 페이지 4,700여 개를 한꺼번에 내밀면 구글이 수집을 미뤄서 잠시 비워 둠.
      // 약 페이지는 그대로 열리고, 성분·증상·가이드 페이지의 링크로 찾아가게 함. 색인이 늘면 나눠서 다시 넣기.
      urls = [];
    } else if (type === 'drugs-all') {
      // (보관) 예전 drugs.xml 내용 — e약은요에 실린 일반의약품 전체
      const d = await callAll('easy', { type: 'json' }, 100, 80, 8);
      const seen = new Set();
      for (const x of d.items) { const s = String(x.ITEMSEQ || '').replace(/\D/g, ''); if (s && !seen.has(s)) { seen.add(s); urls.push(`${SITE}/drug/${s}`); } }
    } else if (type === 'home') {
      urls = [`${SITE}/`, `${SITE}/pharmacy`, `${SITE}/convenience`, `${SITE}/check`, `${SITE}/pill`, `${SITE}/disposal`, `${SITE}/er`, `${SITE}/recall`, `${SITE}/shortage`, `${SITE}/ingredient`, `${SITE}/symptom`,
        ...INGR_LIST.map(x => `${SITE}/ingredient/${encodeURIComponent(x.ko)}`), ...SYMPTOMS.map(x => `${SITE}/symptom/${encodeURIComponent(x[0])}`)];
    } else if (type === 'popular') {
      // 검색이 많은 제품의 약 페이지 — 주소 목록은 lib/_sitemap-data.js에 보관(공공데이터를 부르지 않음).
      // 전문약도 정보 페이지로만 포함하고 순위·추천 표시는 하지 않음
      urls = POPULAR_SEQS.map(q => `${SITE}/drug/${q}`);
    } else if (type === 'pharmacy') {
      // 시·군·구와 달빛병원 지역 목록도 lib/_sitemap-data.js에서 (공공데이터 실패로 주소가 빠지는 일이 없게)
      urls.push(`${SITE}/pharmacy`, `${SITE}/moonlight`, `${SITE}/clinic`, `${SITE}/scan`, `${SITE}/mybox`, `${SITE}/holiday`, `${SITE}/travel`, `${SITE}/privacy`, `${SITE}/fever`);
      for (const r of MOONLIGHT_REGIONS) urls.push(`${SITE}/moonlight/${encodeURIComponent(r)}`);
      for (const s of SIDO) {
        urls.push(`${SITE}/pharmacy/${encodeURIComponent(s)}`);
        for (const g of PHARMACY_REGIONS[s] || []) urls.push(`${SITE}/pharmacy/${encodeURIComponent(s)}/${encodeURIComponent(g)}`);
      }
    } else {
      res.statusCode = 404; return res.end('not found');
    }
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, s-maxage=86400, stale-while-revalidate=604800');
    res.end(xml(urls));
  } catch (e) {
    res.statusCode = 503; res.setHeader('Retry-After', '300'); res.setHeader('Cache-Control', 'no-store'); res.setHeader('Content-Type', 'text/plain; charset=utf-8'); res.end('잠시 후 다시 시도해 주세요: ' + e.message);
  }
}
