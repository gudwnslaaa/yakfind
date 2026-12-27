// 의약품 생산·수입·공급 중단 보고 (식약처, 공공데이터포털 15057899) — 하루 한 번만 받아 보관
// 안내 문서에는 중단일·사유·재고·공급 계획·구분 칸이 있지만, 실제 응답(2026.12.27 확인)은 회사·제품·코드·보고일만 줌.
// 그래서 무엇이 중단됐는지(생산/수입/공급)는 단정하지 않음. 나중에 칸이 채워져 오면 그때 저절로 보임
import { callAll, clean, nz, kept, loadKept, cacheFirst, DAY } from './_lib.js';

const d8 = v => { v = String(v || '').replace(/\D/g, '').slice(0, 8); return v.length === 8 ? v : ''; };
const YEARS = 2; // 오래된 보고로 지금 구하기 어렵다고 오해하지 않게 최근 2년만
async function shortageList() {
  const d = await callAll('supply', { type: 'json' }, 500, 60, 4);
  if (d.items.length < d.total) console.warn('공급중단 보고를 다 못 받음', d.items.length, d.total);
  if (!d.items.length) throw new Error('공급중단 보고가 비어 있음');
  const from = new Date(Date.now() - YEARS * 365 * DAY).toISOString().slice(0, 10).replace(/-/g, '');
  const seen = new Set();
  return d.items.filter(x => !/취하|삭제|신청중/.test(x.REPORT_PGS_CODE || '') && !/하지\s*않|비동의/.test(x.OPEN_AGREE_YN_NM || '')).map(x => ({
    seq: String(x.ITEM_SEQ || '').replace(/\D/g, ''), name: clean(x.ITEM_NAME), entp: clean(x.ENTP_NAME),
    kind: (String(x.SUSPEND_REPORT_FLAG || '').match(/생산|수입|공급/) || ['생산·수입·공급'])[0],
    date: d8(x.REPORT_DATE), stop: d8(x.SUSPEND_DATE), last: d8(x.LAST_SUPPLY_DATE),
    why: nz(x.SUSPEND_REASON).slice(0, 300), lack: nz(x.SUPPLY_LACK_PACI).slice(0, 300), plan: nz(x.SUPPLY_PLAN).slice(0, 300),
  })).filter(r => r.name && r.date >= from).sort((a, b) => b.date.localeCompare(a.date)).filter(r => { const k = r.seq || r.name; return !seen.has(k) && seen.add(k); }); // 같은 약을 여러 번 보고했으면 최근 것만
}

let memo = null, inflight = null, failAt = 0;
const HOUR = 3600e3, RETRY = 600e3;
// { v: [...], at, old }. 실패하면 보관 자료, 그것도 없으면 예외. 실패한 뒤 10분은 다시 부르지 않음(활용신청 전에도 호출이 쌓이지 않게)
export function shortageKept() {
  if (memo && Date.now() - memo.at < DAY) return Promise.resolve(memo);
  if (!inflight) inflight = (async () => {
    const b = await loadKept('shortage');
    if (b && Date.now() - b.at < DAY) return (memo = { v: b.v, at: b.at, old: false });
    if (Date.now() - failAt < RETRY || await cacheFirst('shortage-fail', null, RETRY)) {
      if (b) return { v: b.v, at: b.at, old: true };
      throw new Error('공급중단 정보를 아직 받을 수 없어요');
    }
    try {
      const r = await kept('shortage', shortageList, { every: DAY - HOUR });
      if (r.old) throw r.err;
      return (memo = r);
    } catch (e) {
      failAt = Date.now(); await kept('shortage-fail', async () => 1, { every: RETRY }).catch(() => {});
      console.warn('공급중단 보고 실패:', e && e.message);
      if (b) return { v: b.v, at: b.at, old: true };
      throw e;
    }
  })().finally(() => { inflight = null; });
  return inflight;
}
