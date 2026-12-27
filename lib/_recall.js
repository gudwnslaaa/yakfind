// 회수 목록 공통 함수 (라우트 아님)
import { callAll, clean, nz, kept, loadKept, DAY } from './_lib.js';

const d8 = v => { v = String(v || '').replace(/\D/g, ''); return v.length === 8 ? `${v.slice(0, 4)}.${v.slice(4, 6)}.${v.slice(6)}` : ''; };
export async function recallList() {
  const d = await callAll('recall', { type: 'json' }, 500, 4, 2);
  const seen = new Set();
  return d.items.map(x => ({
    seq: String(x.ITEM_SEQ || '').replace(/\D/g, ''), name: clean(x.PRDUCT), entp: clean(x.ENTRPS), reason: nz(x.RTRVL_RESN),
    date: String(x.RECALL_COMMAND_DATE || '').replace(/\D/g, ''), lot: [...new Set(nz(x.MNFCTUR_NO).split(/[,\s]+/).filter(Boolean))].join(', '), made: d8(x.MNFCTUR_DT), useBy: d8(x.USGPD),
  })).filter(r => { const k = r.seq + '|' + r.lot + '|' + r.date; if (seen.has(k)) return false; seen.add(k); return true; })
    .sort((a, b) => b.date.localeCompare(a.date));
}

// 회수 목록 + 받은 시각 { v: [...], at, old }
// 같은 서버 안에서는 6시간 동안 다시 받지 않고(동시에 온 요청도 한 번만 받음), 실패하면 보관 자료로.
const FRESH = 6 * 3600e3;
let memo = null, inflight = null;
export function recallKept() {
  if (memo && Date.now() - memo.at < FRESH) return Promise.resolve(memo);
  if (!inflight) {
    inflight = kept('recall', recallList, { every: DAY })
      .then(r => { if (!r.old) memo = r; return r; })
      .finally(() => { inflight = null; });
  }
  return inflight;
}
// 기다릴 시간이 없을 때: 보관 자료만 (없으면 null)
export const recallBackup = () => loadKept('recall');

