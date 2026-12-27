// 인기 약 페이지 미리 열어 두기 (Vercel Cron, vercel.json의 crons 참고)
//   GET /api/warm?part=0&of=10 → popular.xml의 약(POPULAR_SEQS)을 of묶음으로 나눈 것 중 part번째(0부터)를 열어 봄
// 배포하면 CDN 저장본이 비워지므로, 검색엔진이나 방문자보다 먼저 열어 CDN과 보관 자료(Runtime Cache)를 채워 둬요.
// 이미 저장된 페이지는 CDN이 바로 답해서 공공데이터를 부르지 않아요.
// 묶음 하나는 약 20개. 약이 많이 늘면 vercel.json의 of와 예약 줄 수를 함께 늘리세요.
import { SITE } from './_lib.js';
import { POPULAR_SEQS } from './_sitemap-data.js';

const TOGETHER = 3;          // 동시에 여는 페이지 수
const START_UNTIL = 40000;   // 이 시간이 지나면 새 페이지를 열기 시작하지 않음
const END_AT = 54000;        // 열던 페이지도 여기까지만 기다림 (함수 한도 60초)
const MAX_FAIL = 3;          // 연달아 이만큼 실패하면 공공데이터가 아픈 것으로 보고 그만둠

export default async function handler(req, res) {
  const json = (st, o) => { if (res.headersSent) return; res.statusCode = st; res.setHeader('Content-Type', 'application/json; charset=utf-8'); res.setHeader('Cache-Control', 'no-store'); res.end(JSON.stringify(o)); };
  const h = req.headers || {}, secret = process.env.CRON_SECRET;
  // Vercel 예약 작업만 실행. CRON_SECRET을 설정해 두면 그 값까지 확인
  if (!/vercel-cron/i.test(h['user-agent'] || '') || (secret && h.authorization !== 'Bearer ' + secret)) return json(403, { ok: false, error: '예약 작업 전용이에요.' });
  const q = req.query || {}, of = Number(q.of), part = Number(q.part);
  if (!Number.isInteger(of) || !Number.isInteger(part) || of < 1 || of > 50 || part < 0 || part >= of) return json(400, { ok: false, error: 'part, of 값이 잘못됐어요.' });

  const base = process.env.WARM_BASE || SITE, t0 = Date.now();
  const list = POPULAR_SEQS.filter((_, i) => i % of === part);
  const out = { part, of, total: list.length, cached: 0, made: 0, old: 0, failed: [], skipped: 0, stopped: false };
  let next = 0, streak = 0;
  const worker = async () => {
    while (next < list.length && !out.stopped && Date.now() - t0 < START_UNTIL) {
      const seq = list[next++];
      let bad = '', hit = false, old = false;
      try {
        const r = await fetch(`${base}/drug/${seq}`, { headers: { 'User-Agent': 'yakfind-warm' }, signal: AbortSignal.timeout(Math.max(1000, END_AT - (Date.now() - t0))) });
        const body = await r.text();
        if (!r.ok) bad = String(r.status);
        hit = r.headers.get('x-vercel-cache') === 'HIT';
        old = body.includes('에 받은 자료를 보여 드려요');
      } catch (e) { bad = e && e.name === 'TimeoutError' ? '시간 초과' : '연결 실패'; }
      if (bad) out.failed.push(`${seq}:${bad}`); else if (old) out.old++; else if (hit) out.cached++; else out.made++;
      // 404는 그 약만의 문제라 세지 않음. 보관 자료로 나온 페이지는 공공데이터가 실패했다는 뜻
      if ((bad && bad !== '404') || (old && !hit)) { if (++streak >= MAX_FAIL) out.stopped = true; } else if (!hit) streak = 0;
    }
  };
  await Promise.all(Array.from({ length: TOGETHER }, worker));
  out.skipped = list.length - next;
  out.ms = Date.now() - t0;
  const ok = !out.stopped && !out.failed.length && !out.skipped;
  console[ok ? 'log' : 'warn']('미리 열기', JSON.stringify(out));
  return json(200, { ok, ...out });
}
