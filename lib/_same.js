// 같은 성분 제품을 함량·제형으로 나누기 (약 페이지와 /api/same이 함께 씀)
//  same: 함량·제형이 같은 제품 / dose: 함량이 다르거나 판단이 안 되는 제품 / form: 제형이 다른 제품 / inj: 주사제·수액 개수
// 추천이나 순위가 아니라 허가정보에 적힌 값으로만 나눔. 순서는 식약처 자료 순서 그대로.
import { call, clean, alive, ingredients, ingrSet, isRx, imgOf, dispName, shortName, parseMaterial, cacheFirst, DAY } from './_lib.js';

// ---- 제형: 제품 이름에서 읽음 (허가목록에는 제형 칸이 없음) ----
const UNITS = '밀리그램|밀리그람|마이크로그램|마이크로그람|밀리리터|밀리리타|그램|그람|국제단위|단위|퍼센트|mcg|mg|㎎|㎍|μg|µg|mL|㎖|g|IU|아이유|%';
const bare = name => shortName(name).replace(new RegExp(`[\\d.,/]+\\s*(${UNITS})`, 'gi'), '').replace(/\d+\s*시간/g, '').replace(/[\d.,/\s\-·]+/g, '');
const INJ = /주사|수액|주입액|프리필드|시린지|오토인젝터|바이알|앰[플풀]|주(사?제|사?액)?$|주(?=솔로스타|플렉스|퀵펜|펜|백$|키트)|펜주/;
const FORMS = [
  ['서방정', /서방.*정|이알정|지속정|(?:CR|SR|ER|XR|이알|씨알|에스알|엑스알)서?방?정/i],
  ['서방캡슐', /서방.*캡슐|(?:CR|SR|ER|XR|이알|씨알|에스알|엑스알)캡슐/i],
  ['입에서 녹는 정', /구강붕해|오디정|ODT|OD정|속붕정|확산정|구강용해/i],
  ['씹어 먹는 정', /츄어블|추어블|츄정|저작정/],
  ['물에 녹이는 정', /발포정/],
  ['장용정', /장용.*정/], ['장용캡슐', /장용.*캡슐/],
  ['트로키', /트로키|트로치/], ['설하정', /설하정/], ['질정', /질정|질좌/],
  ['연질캡슐', /연질캡슐|연질캅셀/], ['캡슐', /캡슐|캅셀/],
  ['건조시럽', /건조시럽|시럽용/], ['시럽', /시럽/], ['현탁액', /현탁/],
  ['좌약', /좌약|좌제/],
  ['눈약', /점안|안연고|안약/], ['코에 뿌리는 약', /비강|나잘|나살|점비/], ['귀약', /점이/],
  ['붙이는 약', /패취|패치|플라스타|파스$|카타플라스마|첩부|밴드/],
  ['연고', /연고/], ['크림', /크림/], ['겔', /[겔젤]$/], ['로션', /로션/],
  ['바르는 액', /외용액|네일라카|샴푸|스프레이|에어로[솔졸]|가글/],
  ['과립', /과립|세립/], ['가루약', /산$/], ['마시는 액', /액$/],
  ['정제', /정(?=[A-Za-z]*$)/],
];
export function formOf(name, rx) {
  const b = bare(name);
  if (rx && INJ.test(b)) return '주사제';
  const hit = FORMS.find(([, re]) => re.test(b));
  if (hit) return hit[0];
  return rx && /펜$/.test(b) ? '주사제' : ''; // 다른 제형 글자가 없는 전문약 '…펜'은 펜 주사
}

// ---- 함량 ----
const MG = { mg: 1, '㎎': 1, 밀리그램: 1, 밀리그람: 1, g: 1000, 그램: 1000, 그람: 1000, mcg: .001, '㎍': .001, 'μg': .001, 'µg': .001, 마이크로그램: .001, 마이크로그람: .001 };
const IU = new Set(['iu', '아이유', '국제단위', '단위']);
const toUnit = (n, u) => { u = String(u || '').trim(); const k = MG[u] || MG[u.toLowerCase()]; return k ? ['mg', +(n * k).toPrecision(6)] : IU.has(u.toLowerCase()) ? ['IU', n] : /^(%|퍼센트)$/.test(u) ? ['%', n] : null; };
// 이름에 적힌 함량: "…정5/50밀리그램" → { kind: 'mg', n: [5, 50] }
export function nameDose(name) {
  const s = dispName(name).replace(/(\d),(?=\d{3})/g, '$1');
  const m = s.match(new RegExp(`(\\d+(?:\\.\\d+)?(?:\\s*/\\s*\\d+(?:\\.\\d+)?)*)\\s*(${UNITS.replace('밀리리터|밀리리타|', '').replace('mL|㎖|', '')})(?![A-Za-z])`, 'i'));
  if (!m) return null;
  const vals = m[1].split('/').map(x => toUnit(+x, m[2]));
  return vals.every(Boolean) ? { kind: vals[0][0], n: vals.map(v => v[1]) } : null;
}
const LIQUID = new Set(['시럽', '건조시럽', '현탁액', '마시는 액', '눈약', '코에 뿌리는 약', '귀약', '연고', '크림', '겔', '로션', '바르는 액']);
const PIECE = new Set(['정제', '서방정', '서방캡슐', '입에서 녹는 정', '씹어 먹는 정', '물에 녹이는 정', '장용정', '장용캡슐', '트로키', '설하정', '질정', '연질캡슐', '캡슐', '좌약']);
// 허가 상세정보의 성분량(1정당 등). 액체·연고는 1mL(1g)당으로, 가루약·붙이는 약은 한 포(장)의 총량까지 같아야 같은 것으로 봄
function matDose(str, form) {
  if (!str || !str.length) return null;
  const vals = str.map(x => toUnit(+x.amt, x.unit));
  if (vals.some(v => !v || !(v[1] > 0))) return null;
  let n = vals.map(v => v[1]).sort((a, b) => a - b), tail = '';
  if (!PIECE.has(form)) {
    const t = String(str[0].total || '').replace(/(\d),(?=\d{3})/g, '$1').match(/([\d.]+)\s*(밀리리터|mL|㎖|밀리그램|밀리그람|mg|그램|그람|g)/i);
    if (!t || !(+t[1] > 0)) return null;
    const vol = /밀리리터|mL|㎖/i.test(t[2]), size = vol ? +t[1] : toUnit(+t[1], t[2])[1] / 1000;
    if (LIQUID.has(form)) n = n.map(x => x / size); else tail = String(+size.toPrecision(3));
    tail += vol ? 'mL' : 'g';
  }
  return { kind: vals.map(v => v[0]).sort().join(), n, tail };
}
const eq = (a, b) => a.kind === b.kind && (a.tail || '') === (b.tail || '') && a.n.length === b.n.length && a.n.every((x, i) => Math.abs(x - b.n[i]) <= Math.max(x, b.n[i]) * .005);
// true 같음 / false 다름 / null 자료가 모자라 아직 모름
export function sameDose(t, c, single, form) {
  if (t.name && c.name && t.name.kind === c.name.kind && (single || t.name.n.length === c.name.n.length && t.name.n.length > 1)) return eq(t.name, c.name);
  if (t.mat && c.mat) return eq(t.mat, c.mat);
  if (single && PIECE.has(form)) {
    if (t.mat && c.name) return eq(t.mat, { ...c.name, tail: '' });
    if (t.name && c.mat) return eq({ ...t.name, tail: '' }, c.mat);
  }
  return null;
}

// 품목 하나의 성분량 (거의 바뀌지 않아 90일 보관) — 약 페이지의 '1정에 든 양'과 같은 자료
const MAT_AGE = 80 * DAY;
export const materialOf = seq => cacheFirst('mat:' + seq, async () => {
  const d = await call('permitDtl', { item_seq: seq, numOfRows: 1, type: 'json' });
  const x = d.items.find(i => i.ITEM_SEQ === seq) || d.items[0];
  return x ? parseMaterial(x.MATERIAL_NAME) : [];
}, MAT_AGE);
const materialKept = seq => cacheFirst('mat:' + seq, null, MAT_AGE);

const LOOKUPS = 12; // 이름에 함량이 없는 제품을 한 번에 새로 조회하는 개수 (호출 한도 보호). 나머지는 다음에 이어서
// 화면에 보일 함량. 시럽·연고처럼 낱개가 아닌 것은 '100mL에 3.2g'처럼 기준량을 함께 씀
const sizeOf = t => { const m = String(t || '').replace(/(\d),(?=\d{3})/g, '$1').match(/([\d.]+)\s*(밀리리터|mL|㎖|밀리그램|밀리그람|mg|그램|그람|g)/i); return m ? +m[1] + (/밀리리터|mL|㎖/i.test(m[2]) ? 'mL' : /밀리|mg/i.test(m[2]) ? 'mg' : 'g') + '에 ' : ''; };
const doseText = (form, dose, str) => dose ? dose.n.join('/') + dose.kind : (str && str.length && !PIECE.has(form) ? sizeOf(str[0].total) : '') + (str || []).slice(0, 3).map(x => `${x.amt}${x.unit}`).join('/') + (str && str.length > 3 ? ' 외' : '');

export async function groupSame(d, str, items, ms = 5000) {
  const end = Date.now() + ms, key = ingrSet(d), single = ingredients(d).length === 1, rx = isRx(d);
  const form = formOf(d.ITEM_NAME, rx);
  const me = { name: nameDose(d.ITEM_NAME), mat: matDose(str, form) };
  const seen = new Set([d.ITEM_SEQ]);
  const out = { form, same: [], dose: [], other: [], inj: 0, more: false };
  const list = items.filter(alive).filter(x => ingrSet(x) === key && !seen.has(x.ITEM_SEQ) && seen.add(x.ITEM_SEQ))
    .map(x => ({ x, form: formOf(x.ITEM_NAME, isRx(x)), name: nameDose(x.ITEM_NAME), str: null, mat: null }));
  const hold = [];
  for (const c of list) {
    if (c.form === '주사제') { out.inj++; continue; }
    c.to = !form || !c.form ? 'dose' : c.form !== form ? 'other' : null;
    if (!c.to) { const r = sameDose(me, c, single, form); if (r === null) hold.push(c); else c.to = r ? 'same' : 'dose'; }
  }
  if (hold.length && (me.mat || me.name)) {
    const put = (c, s) => { c.str = s; c.mat = matDose(s, form); };
    const late = p => Promise.race([p, new Promise(r => setTimeout(() => r(null), Math.max(0, end - Date.now())))]);
    await Promise.all(hold.map(async c => { const s = await late(materialKept(c.x.ITEM_SEQ).catch(() => null)); if (s) put(c, s); }));
    const todo = hold.filter(c => !c.str), now = todo.slice(0, LOOKUPS); let i = 0;
    await Promise.all(Array.from({ length: 4 }, async () => {
      while (i < now.length && Date.now() < end) { const c = now[i++]; const s = await late(materialOf(c.x.ITEM_SEQ).catch(() => null)); if (s) put(c, s); }
    }));
    out.more = hold.some(c => !c.str);
  }
  for (const c of hold) c.to = sameDose(me, c, single, form) === true ? 'same' : 'dose';
  for (const c of list) if (c.to) out[c.to].push({
    seq: c.x.ITEM_SEQ, name: dispName(c.x.ITEM_NAME), entp: clean(c.x.ENTP_NAME), rx: isRx(c.x), img: imgOf(c.x), form: c.form, dose: doseText(c.form, c.name, c.str),
  });
  return out;
}

// 화면 문구 (약 페이지·홈이 같은 말을 쓰게)
export const SAME_TEXT = {
  same: rx => rx ? '함량·제형이 같은 제품' : '약국에서 대신 물어볼 수 있는 제품',
  sameNote: rx => rx ? '성분·함량·제형이 같은 제품이에요. 처방약은 마음대로 바꿀 수 없으니 의사·약사와 상의하세요.' : '성분·함량·제형이 같은 제품이에요. 사기 전에 약사에게 한 번 더 확인하세요.',
  dose: '함량이 달라요. 먹는 양이 바뀌니 약사에게 확인하세요',
  doseSub: '함량을 확인하지 못한 제품도 여기에 있어요.',
  other: '제형(시럽·서방정·좌약 등)이 달라요. 먹는 법이 바뀌니 약사에게 확인하세요',
};
