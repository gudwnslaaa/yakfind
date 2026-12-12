// /status — 매일 아침 자동 점검용 페이지 (robots.txt가 /api/ 를 막아서, 서버가 대신 API를 불러 결과를 보여 줌)
// 각 API 처리 코드를 서버 안에서 바로 실행해요(CDN 캐시를 거치지 않아 공공데이터 응답을 그때그때 확인).
// 사이트맵·메뉴·링크에는 넣지 않아요. 검색엔진 색인 금지(noindex).
import yak from './yak.js';
import er from './er.js';
import clinic from './clinic.js';
import recall from './recall.js';
import { findPermit, esc } from './_lib.js';

const TIMEOUT = 8000;

// API 처리 코드를 흉내 낸 요청·응답으로 실행해 JSON 결과를 받음
function runHandler(handler, query) {
  return new Promise((resolve, reject) => {
    const headers = {};
    const res = {
      statusCode: 200,
      setHeader(k, v) { headers[String(k).toLowerCase()] = v; },
      getHeader(k) { return headers[String(k).toLowerCase()]; },
      writeHead(code, h) { this.statusCode = code; if (h) for (const k in h) this.setHeader(k, h[k]); return this; },
      end(body) {
        try { resolve({ status: this.statusCode, json: JSON.parse(String(body || '')) }); }
        catch (e) { reject(new Error(`JSON이 아닌 응답 (HTTP ${this.statusCode})`)); }
      },
    };
    const qs = new URLSearchParams(query).toString();
    Promise.resolve(handler({ query: { ...query }, url: '/api/x?' + qs, headers: { host: 'yakfind.vercel.app' }, method: 'GET' }, res)).catch(reject);
  });
}

const withTimeout = p => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error(`시간 초과 (${TIMEOUT / 1000}초)`)), TIMEOUT))]);

const CHECKS = [
  { name: '약 검색 (타이레놀)', run: () => runHandler(yak, { action: 'drug', q: '타이레놀' }), pass: j => j.ok === true && (j.items || []).length >= 1, rule: 'ok:true, items 1개 이상' },
  { name: '주변 약국 (서울시청)', run: () => runHandler(yak, { action: 'near', lat: '37.5665', lon: '126.978' }), pass: j => j.ok === true && (j.items || []).length >= 1, rule: 'ok:true, items 1개 이상' },
  { name: '응급실 (서울시청)', run: () => runHandler(er, { lat: '37.5665', lon: '126.978' }), pass: j => j.ok === true, rule: 'ok:true' },
  { name: '달빛어린이병원', run: () => runHandler(clinic, { mode: 'baby' }), pass: j => j.ok === true && (j.items || []).length >= 100, rule: 'ok:true, items 100개 이상' },
  { name: '회수 정보 (202005623)', run: () => runHandler(recall, { seqs: '202005623' }), pass: j => j.ok === true, rule: 'ok:true' },
  { name: '바코드 (8806723001704)', run: () => runHandler(yak, { action: 'barcode', code: '8806723001704' }), pass: j => j.ok === true && (j.items || []).length === 1, rule: 'ok:true, items 1개' },
  { name: '약 상세 데이터 (202005623)', run: async () => {
      const d = await findPermit('202005623');
      const nm = d ? String(d.ITEM_NAME || '') : '';
      return { status: 200, json: { ok: !!d, items: d ? [d] : [], error: d ? undefined : '허가정보를 찾지 못함', name: nm } };
    }, pass: j => j.ok === true && /타이레놀/.test(j.name || ''), rule: "이름에 '타이레놀' 포함" },
];

export default async function handler(req, res) {
  const started = Date.now();
  const results = await Promise.all(CHECKS.map(async c => {
    const t0 = Date.now();
    try {
      const { status, json } = await withTimeout(c.run());
      const items = Array.isArray(json.items) ? json.items.length : (json.items == null ? '-' : String(json.items));
      return { name: c.name, rule: c.rule, good: !!c.pass(json), ok: String(json.ok), items, error: json.error || (status >= 400 ? `HTTP ${status}` : ''), ms: Date.now() - t0, extra: json.name ? `이름: ${json.name}` : '' };
    } catch (e) {
      return { name: c.name, rule: c.rule, good: false, ok: '-', items: '-', error: String(e && e.message || e), ms: Date.now() - t0, extra: '' };
    }
  }));
  const goodN = results.filter(r => r.good).length;
  const kst = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date(started)).replace('T', ' ');

  const rows = results.map((r, i) => `<tr><td>${i + 1}</td><td>${esc(r.name)}</td><td>${r.good ? '정상' : '<b>비정상</b>'}</td><td>${esc(r.ok)}</td><td>${esc(String(r.items))}</td><td>${esc(r.error || '')}${r.extra ? ' ' + esc(r.extra) : ''}</td><td>${r.ms}</td><td>${esc(r.rule)}</td></tr>`).join('\n');
  const html = `<!doctype html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow"><title>상태 점검 | 이 약, 어디 있지?</title>
<style>body{font:15px/1.5 system-ui,sans-serif;margin:16px}table{border-collapse:collapse}td,th{border:1px solid #999;padding:4px 8px;text-align:left;vertical-align:top}</style></head>
<body>
<p>점검 시각(한국시간) ${kst}</p>
<p>전체: 정상 ${goodN}/${CHECKS.length}</p>
<table>
<tr><th>#</th><th>이름</th><th>결과</th><th>ok</th><th>items 개수</th><th>error</th><th>응답시간(ms)</th><th>기준</th></tr>
${rows}
</table>
<p>총 소요 ${Date.now() - started}ms · 각 항목 ${TIMEOUT / 1000}초 제한</p>
</body></html>`;
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  res.end(html);
}
