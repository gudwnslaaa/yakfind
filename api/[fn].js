// 모든 /api/<이름> 요청을 받는 하나뿐인 서버 함수 (Vercel 무료 요금제 함수 12개 한도 대비)
// 실제 처리 코드는 lib/<이름>.js 에 있어요. 새 API를 만들면 lib/에 파일을 만들고 아래 ROUTES에 한 줄 추가하세요.
// 주의: Next.js가 아닌 프로젝트라 [...path] 같은 여러 단계 경로는 안 돼요. /api/이름 한 단계만 받아요.
import yak from '../lib/yak.js';
import drugPage from '../lib/drug-page.js';
import regionPage from '../lib/region-page.js';
import topicPage from '../lib/topic-page.js';
import durCheck from '../lib/dur-check.js';
import pillIndex from '../lib/pill-index.js';
import pill from '../lib/pill.js';
import er from '../lib/er.js';
import clinic from '../lib/clinic.js';
import recall from '../lib/recall.js';
import sitemap from '../lib/sitemap.js';
import status from '../lib/status.js';
import push from '../lib/push.js';
import ics from '../lib/ics.js';
import warm from '../lib/warm.js';
import same from '../lib/same.js';
import shortage from '../lib/shortage.js';
import { withDeadline, failPage } from '../lib/_lib.js';

const ROUTES = {
  yak, 'drug-page': drugPage, 'region-page': regionPage, 'topic-page': topicPage, 'dur-check': durCheck,
  'pill-index': pillIndex, pill, er, clinic, recall, sitemap, status, push, ics, warm, same, shortage,
  ping: (req, res) => { res.statusCode = 200; res.setHeader('Content-Type', 'application/json; charset=utf-8'); res.setHeader('Cache-Control', 'no-store'); res.end('{"ok":true}'); },
};

export default async function handler(req, res) {
  // 토스 미니앱(intoss://yakfind, *.tossmini.com)에서도 같은 공공데이터 API를 읽을 수 있게 허용. 공개 정보라 * 로 열어 둠(캐시와도 안전)
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Access-Control-Max-Age', '86400');
  if (req.method === 'OPTIONS') { res.statusCode = 204; return res.end(); }
  const q = req.query || {};
  const name = String(q.fn || new URL(req.url || '/', 'http://x').pathname.split('/')[2] || '');
  const run = Object.prototype.hasOwnProperty.call(ROUTES, name) ? ROUTES[name] : null;
  if (!run) {
    res.statusCode = 404; res.setHeader('Content-Type', 'application/json; charset=utf-8');
    return res.end(JSON.stringify({ ok: false, error: '없는 주소예요.' }));
  }
  if (req.query) delete req.query.fn; // 각 처리 코드는 예전처럼 자기 쿼리만 보게
  // 페이지 하나를 만드는 시간 제한 (함수 한도 60초보다 훨씬 짧게): 공공데이터 호출은 25초 안에서만,
  // 그래도 28초까지 응답을 못 보냈으면 503 + Retry-After로 끝냄. 하루 한 번 도는 예약 작업(push, warm)만 55초.
  const budget = name === 'push' || name === 'warm' ? 55000 : 25000;
  const isPage = PAGES.has(name) || (name === 'clinic' && q.mode === 'page') || ((name === 'recall' || name === 'shortage') && q.view === 'page');
  const guard = setTimeout(() => {
    if (res.headersSent || res.writableEnded) return;
    if (isPage) return failPage(res, '응답 시간 초과');
    res.statusCode = 503; res.setHeader('Retry-After', '300'); res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Content-Type', 'application/json; charset=utf-8'); res.end(JSON.stringify({ ok: false, error: '응답 시간 초과' }));
  }, budget + 3000);
  try { return await withDeadline(budget, () => run(req, res)); }
  finally { clearTimeout(guard); }
}
// HTML 페이지를 내는 처리 코드 (시간 초과 때 503 안내 페이지로)
const PAGES = new Set(['drug-page', 'region-page', 'topic-page']);
