// 공용 도구: 공공데이터 호출, 성분 정리, 페이지 틀
// 파일 이름이 _ 로 시작해서 Vercel이 주소로 열지 않고, 다른 함수에서 가져다 씁니다.
import { AsyncLocalStorage } from 'node:async_hooks';
import { getCache, waitUntil } from '@vercel/functions';
import { relatedGuides } from './_guides.js';

export const SITE = 'https://yakfind.vercel.app';
const UPSTREAM = process.env.UPSTREAM || 'https://apis.data.go.kr';
export const ROUTES = {
  permit: '/1471000/DrugPrdtPrmsnInfoService08/getDrugPrdtPrmsnInq08',
  easy: '/1471000/DrbEasyDrugInfoService/getDrbEasyDrugList',
  area: '/B552657/ErmctInsttInfoInqireService/getParmacyListInfoInqire',
  pill: '/1471000/MdcinGrnIdntfcInfoService03/getMdcinGrnIdntfcInfoList03',
  erLoc: '/B552657/ErmctInfoInqireService/getEgytLcinfoInqire',
  erList: '/B552657/ErmctInfoInqireService/getEgytListInfoInqire',
  erBed: '/B552657/ErmctInfoInqireService/getEmrrmRltmUsefulSckbdInfoInqire',
  recall: '/1471000/MdcinRtrvlSleStpgeInfoService05/getMdcinRtrvlSleStpgeItem05',
  permitDtl: '/1471000/DrugPrdtPrmsnInfoService08/getDrugPrdtPrmsnDtlInq08',
  supply: '/1471000/MdcinPrdctnIncmeSuplyService2/getMdcinPrdctnIncmeSuplyList',
  baby: '/B552657/HsptlAsembySearchService/getBabyListInfoInqire',
  hospNear: '/B552657/HsptlAsembySearchService/getHsptlMdcncLcinfoInqire',
  hospList: '/B552657/HsptlAsembySearchService/getHsptlMdcncListInfoInqire',
  durList: '/1471000/DURPrdlstInfoService03/getDurPrdlstInfoList03',
  dur_병용금기: '/1471000/DURPrdlstInfoService03/getUsjntTabooInfoList03',
  dur_특정연령대금기: '/1471000/DURPrdlstInfoService03/getSpcifyAgrdeTabooInfoList03',
  dur_임부금기: '/1471000/DURPrdlstInfoService03/getPwnmTabooInfoList03',
  dur_용량주의: '/1471000/DURPrdlstInfoService03/getCpctyAtentInfoList03',
  dur_투여기간주의: '/1471000/DURPrdlstInfoService03/getMdctnPdAtentInfoList03',
  dur_노인주의: '/1471000/DURPrdlstInfoService03/getOdsnAtentInfoList03',
  dur_효능군중복: '/1471000/DURPrdlstInfoService03/getEfcyDplctInfoList03',
  dur_서방정분할주의: '/1471000/DURPrdlstInfoService03/getSeobangjeongPartitnAtentInfoList03',
};
export const DUR_TYPES = ['병용금기', '특정연령대금기', '임부금기', '노인주의', '용량주의', '투여기간주의', '효능군중복', '서방정분할주의'];

const unxml = s => s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');
const tag = (xml, name) => { const m = xml.match(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`)); return m ? unxml(m[1]).trim() : ''; };
function parseXml(xml) {
  const items = [];
  for (const m of xml.matchAll(/<item>([\s\S]*?)<\/item>/g)) {
    const row = {};
    for (const f of m[1].matchAll(/<([A-Za-z0-9_]+)\s*\/>|<([A-Za-z0-9_]+)>([\s\S]*?)<\/\2>/g)) {
      if (f[1]) row[f[1].toUpperCase()] = ''; else row[f[2].toUpperCase()] = unxml(f[3]).trim();
    }
    items.push(row);
  }
  return { gateway: tag(xml, 'returnAuthMsg') || (xml.includes('<cmmMsgHeader>') ? tag(xml, 'errMsg') || '오류' : ''),
    code: tag(xml, 'resultCode'), total: parseInt(tag(xml, 'totalCount'), 10) || items.length, items };
}
function parseJson(j) {
  const root = j.response || j; const h = root.header || {}; const b = root.body || {};
  let items = b.items ?? [];
  if (items && !Array.isArray(items) && items.item) items = items.item;
  if (items && !Array.isArray(items)) items = [items];
  items = (items || []).map(x => x && x.item && typeof x.item === 'object' && !Array.isArray(x.item) ? x.item : x);
  items = (items || []).filter(x => x && typeof x === 'object').map(x => {
    const r = {}; for (const [k, v] of Object.entries(x)) r[k.trim().toUpperCase()] = v == null || typeof v === 'object' || v === 'null' ? '' : String(v); return r;
  });
  return { gateway: '', code: String(h.resultCode ?? '00'), total: Number(b.totalCount) || items.length, items };
}

// ---- 페이지 하나에 쓸 수 있는 시간 ----
// api/[fn].js가 요청마다 마감 시각을 정해 두면, 그 요청 안의 모든 call()이 남은 시간만큼만 기다려요.
const _deadline = new AsyncLocalStorage();
export const withDeadline = (ms, fn) => _deadline.run({ end: Date.now() + ms }, fn);
export const timeLeft = () => { const s = _deadline.getStore(); return s ? s.end - Date.now() : Infinity; };

// 공공데이터 오류. kind: timeout(시간 초과) · network(연결 끊김) · 5xx · http(그 밖의 HTTP 오류) · format(JSON·XML 아님)
//                    · limit(호출 한도 초과) · gateway(인증키 등) · code(결과 코드 오류) · deadline(페이지 시간 다 씀)
export class UpstreamError extends Error { constructor(msg, kind) { super(msg); this.kind = kind; } }
const RETRY = new Set(['timeout', 'network', '5xx']);
const PER_TRY = 10000;

async function callOnce(url, ms) {
  let r, text;
  try {
    r = await fetch(url, { signal: AbortSignal.timeout(ms) });
    text = await r.text();
  } catch (e) {
    const t = e && (e.name === 'TimeoutError' || e.name === 'AbortError');
    throw new UpstreamError(t ? `응답 시간 초과(${Math.round(ms / 1000)}초)` : '서버 연결 실패', t ? 'timeout' : 'network');
  }
  if (!r.ok) throw new UpstreamError(`HTTP ${r.status}`, r.status >= 500 ? '5xx' : 'http');
  let d;
  const s = text.trimStart();
  if (s.startsWith('{')) {
    try { d = parseJson(JSON.parse(s)); } catch { throw new UpstreamError('JSON 형식이 아닌 응답', 'format'); }
  } else if (s.startsWith('<') && /<(response|OpenAPI_ServiceResponse)[\s>]/.test(s)) {
    d = parseXml(s);
  } else {
    throw new UpstreamError('JSON·XML 형식이 아닌 응답', 'format');
  }
  if (d.gateway) throw new UpstreamError(d.gateway, /LIMITED/i.test(d.gateway) ? 'limit' : 'gateway');
  if (d.code && d.code !== '00' && d.code !== '0') throw new UpstreamError('오류 ' + d.code, d.code === '22' ? 'limit' : 'code');
  return d;
}

// 공공 API 한 번 호출. 한 번에 10초까지 기다리고, 시간 초과·연결 끊김·5xx면 한 번만 다시 시도. 실패하면 예외.
export async function call(route, params) {
  const KEY = process.env.DATA_GO_KR_KEY;
  if (!KEY) throw new UpstreamError('인증키가 설정되지 않았어요.', 'gateway');
  const url = UPSTREAM + ROUTES[route] + '?' + new URLSearchParams({ serviceKey: KEY, pageNo: 1, ...params });
  for (let i = 0; ; i++) {
    const left = timeLeft();
    if (left < 1500) throw new UpstreamError('페이지 시간 제한에 걸림', 'deadline');
    try {
      return await callOnce(url, Math.min(PER_TRY, left - 500));
    } catch (e) {
      if (i === 0 && RETRY.has(e.kind) && timeLeft() > 2500) continue;
      throw e;
    }
  }
}
// 공공데이터 서버가 '정상'이라면서 빈 결과를 주는 때가 있어, 결과가 비면 누구나 아는 약(게보린)으로 한 번 더 확인
let _okAt = 0, _okVal = true;
export async function upstreamOk() {
  if (Date.now() - _okAt < 120000) return _okVal;
  try { const d = await call('permit', { item_name: '게보린', numOfRows: 1, type: 'json' }); _okVal = d.total > 0; }
  catch { _okVal = false; }
  _okAt = Date.now(); return _okVal;
}
// 여러 쪽을 이어 받기 (최대 maxPages쪽, 동시에 batch개씩). 한 쪽이라도 실패하면 예외
export async function callAll(route, params, rows, maxPages = 40, batch = 6) {
  let first = await call(route, { ...params, numOfRows: rows });
  // 서버가 한 번에 주는 개수를 줄여 보내면 그 개수에 맞춰 다시 셈
  if (first.items.length && first.items.length < rows && first.total > first.items.length) {
    rows = first.items.length; first = await call(route, { ...params, numOfRows: rows });
  }
  const pages = Math.min(maxPages, Math.ceil(first.total / rows));
  const items = [...first.items];
  for (let p = 2; p <= pages; p += batch) {
    const nums = Array.from({ length: Math.min(batch, pages - p + 1) }, (_, i) => p + i);
    // 한 쪽이라도 못 받으면 전체를 실패로 봄 (빠진 목록이 오래 저장되지 않게)
    const got = await Promise.all(nums.map(n => call(route, { ...params, numOfRows: rows, pageNo: n })));
    for (const g of got) items.push(...g.items);
  }
  return { total: first.total, items };
}

export const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const clean = v => String(v ?? '').replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/[ \t]+/g, ' ').trim();

// ---- 성분 ----
const FORM_WORDS = /\b(granules?|micronized|powder|coated|encapsulated|fine|direct compression|dc|anhydrous|hydrate|monohydrate|dihydrate|trihydrate|sesquihydrate)\b/gi;
export const ingrKey = s => s.toLowerCase().replace(/\d+(\.\d+)?\s*%/g, ' ').replace(FORM_WORDS, ' ').replace(/[^a-z0-9가-힣]+/g, ' ').trim();
export function ingredients(d) {
  const seen = new Map();
  for (const part of String(d.ITEM_INGR_NAME || '').replace(/\[[A-Z]?\d+\]/g, '').split(/[\/|;]+/)) {
    const name = part.trim(); if (/^as\b/i.test(name)) continue; const k = ingrKey(name);
    if (k && !seen.has(k)) seen.set(k, name.replace(FORM_WORDS, '').replace(/\s*\d+(\.\d+)?\s*%/g, '').replace(/\s+/g, ' ').trim() || name);
  }
  return [...seen.values()];
}
export const ingrSet = d => [...new Set(ingredients(d).map(ingrKey))].sort().join('|');
const KO = {'acetaminophen':'아세트아미노펜','ibuprofen':'이부프로펜','dexibuprofen':'덱시부프로펜','naproxen':'나프록센','naproxen sodium':'나프록센나트륨','aspirin':'아스피린','caffeine':'카페인','isopropylantipyrine':'이소프로필안티피린','chlorpheniramine maleate':'클로르페니라민말레산염','pseudoephedrine hydrochloride':'슈도에페드린염산염','phenylephrine hydrochloride':'페닐레프린염산염','dextromethorphan hydrobromide':'덱스트로메토르판브롬화수소산염','guaifenesin':'구아이페네신','dl methylephedrine hydrochloride':'dl-메틸에페드린염산염','loratadine':'로라타딘','cetirizine hydrochloride':'세티리진염산염','fexofenadine hydrochloride':'펙소페나딘염산염','famotidine':'파모티딘','pamabrom':'파마브롬','magnesium oxide':'산화마그네슘','ascorbic acid':'아스코르브산','thiamine nitrate':'질산티아민','riboflavin':'리보플라빈','loperamide hydrochloride':'로페라미드염산염','simethicone':'시메티콘','bisacodyl':'비사코딜','ketoprofen':'케토프로펜','diclofenac sodium':'디클로페낙나트륨','noscapine':'노스카핀'};
export const koName = n => KO[ingrKey(n)] || '';
// 한글 성분명 → 검색용 영문 (예: 아세트아미노펜 → Acetaminophen)
export const INGR_LIST = Object.entries(KO).map(([en, ko]) => ({ ko, key: en, q: en.replace(/^dl /, '').replace(/\b\w/g, c => c.toUpperCase()) }));
export const findIngr = name => { const n = String(name || '').trim(); const k = ingrKey(n); return INGR_LIST.find(x => x.ko === n || x.key === k) || null; };
export const showIngr = n => koName(n) ? `${koName(n)} (${n})` : n;
const COMMON = new Set(['acetaminophen','caffeine','ibuprofen','chlorpheniramine maleate','ascorbic acid','thiamine nitrate','riboflavin','magnesium oxide','pyridoxine hydrochloride']);
export const queryIngr = ing => ing.find(x => !COMMON.has(ingrKey(x))) || ing[0];
export const isRx = d => /전문/.test(d.SPCLTY_PBLC || '');
export const alive = d => !/취소|취하|폐지/.test(d.CANCEL_NAME || '') && !/수출용/.test(d.ITEM_NAME || '');
export const imgOf = d => { const u = String(d.BIG_PRDT_IMG_URL || d.ITEMIMAGE || '').trim(); return /^https?:\/\//.test(u) ? u.replace(/^http:/, 'https:') : ''; };
// 이름에 붙은 '(수출명:…)', '[수출명:…]', '(수출명2:…)'는 국내 소비자에겐 필요 없어서 화면에선 뗌. 괄호 안에 괄호가 또 있어도 됨
const EXPORT_NAME = /\s*[([]\s*수출명\s*\d*\s*[:：](?:[^()[\]]|\([^()]*\)|\[[^[\]]*\])*[)\]]|\s*[([]?\s*수출명\s*\d*\s*[:：].*$/g;
export const dispName = n => clean(n).replace(EXPORT_NAME, '').trim() || clean(n);
export const shortName = n => dispName(n).replace(/\(.*?\)/g, '').trim();
// 목록 구조화 데이터(검색엔진용)
export const itemListLd = (name, items) => ({ '@context': 'https://schema.org', '@type': 'ItemList', name, numberOfItems: Math.min(items.length, 50), itemListElement: items.slice(0, 50).map((x, i) => ({ '@type': 'ListItem', position: i + 1, ...x })) });
export const crumbLd = list => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: list.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: 'https://yakfind.vercel.app' + path })) });

export const SYMPTOMS = [['두통', '두통'], ['발열', '열'], ['감기', '감기'], ['기침', '기침'], ['콧물', '콧물'], ['코막힘', '코막힘'], ['인후통', '목 아플 때'], ['소화불량', '소화불량'], ['속쓰림', '속쓰림'], ['설사', '설사'], ['변비', '변비'], ['멀미', '멀미'], ['알레르기', '알레르기'], ['근육통', '근육통'], ['관절통', '관절통'], ['생리통', '생리통'], ['치통', '치통'], ['구내염', '입병(구내염)'], ['무좀', '무좀'], ['습진', '습진'], ['여드름', '여드름'], ['불면', '잠 못 잘 때'], ['숙취', '숙취'], ['피로', '피로']];

// ---- 품목 찾기 (품목코드 → 허가정보) ----
// 찾지 못하면 null — 단, 조회 중 하나라도 실패했으면 '없음'이라고 단정하지 않고 예외를 냄
export async function findPermit(seq) {
  let failed = null;
  const soft = p => p.catch(e => { failed = failed || e; return null; });
  const d0 = await soft(call('permit', { item_seq: seq, numOfRows: 5, type: 'json' }));
  const hit0 = d0 && d0.items.find(x => x.ITEM_SEQ === seq);
  if (hit0) return hit0;
  // 이름을 다른 자료에서 찾아 이름으로 다시 조회 (e약은요 → 낱알식별 → DUR → 허가 상세 순)
  const [e, pl, du] = await Promise.all([
    soft(call('easy', { itemSeq: seq, numOfRows: 1, type: 'json' })),
    soft(call('pill', { item_seq: seq, numOfRows: 3, type: 'json' })),
    soft(call('durList', { itemSeq: seq, numOfRows: 3, type: 'json' })),
  ]);
  const pick = (d, k) => d && (d.items.find(x => (x.ITEMSEQ || x.ITEM_SEQ) === seq) || {})[k];
  let name = pick(e, 'ITEMNAME') || pick(pl, 'ITEM_NAME') || pick(du, 'ITEM_NAME');
  // 세 곳에 다 없는 약(우루사캡슐250밀리그램 등)은 허가 상세정보에서 이름을 찾음
  if (!name) name = pick(await soft(call('permitDtl', { item_seq: seq, numOfRows: 1, type: 'json' })), 'ITEM_NAME');
  if (!name) { if (failed) throw failed; return null; }
  const base = clean(name).split(/\(|수출명|\[/)[0].trim();
  const tried = new Set();
  // 검색어에 %가 있으면 공공데이터가 오류(01)를 내서 % 앞까지만 씀 (라미실덤겔1% → 라미실덤겔1)
  for (const q0 of [shortName(name).slice(0, 30), base.slice(0, 30), shortName(name).replace(/[\d.]+\s*(밀리그램|밀리그람|mg|그램|g).*$/i, '').slice(0, 20)]) {
    const q = q0.split('%')[0].trim();
    if (!q || q.length < 2 || tried.has(q)) continue; tried.add(q);
    const d = await soft(call('permit', { item_name: q, numOfRows: 100, type: 'json' }));
    const hit = d && d.items.find(x => x.ITEM_SEQ === seq);
    if (hit) return hit;
  }
  if (failed) throw failed;
  return null;
}
// 약 상세 페이지에 꼭 필요한 허가정보 칸만 (보관용)
const PERMIT_KEYS = ['ITEM_SEQ', 'ITEM_NAME', 'ENTP_NAME', 'ITEM_INGR_NAME', 'SPCLTY_PBLC', 'PRDUCT_TYPE', 'ITEM_PERMIT_DATE', 'BIG_PRDT_IMG_URL', 'CANCEL_NAME', 'EDI_CODE'];
export const trimPermit = d => Object.fromEntries(PERMIT_KEYS.filter(k => d[k]).map(k => [k, d[k]]));

// ---- 함량 (허가 상세정보 MATERIAL_NAME: "총량 : 1정615.04밀리그램|성분명 : 아세트아미노펜|분량 : 500|단위 : 밀리그램|…;…") ----
const UNIT = { '밀리그램': 'mg', '밀리그람': 'mg', '그램': 'g', '마이크로그램': 'μg', '밀리리터': 'mL', '국제단위': 'IU', '단위': '단위' };
export function parseMaterial(raw) {
  const out = [], seen = new Set();
  for (const part of String(raw || '').split(';')) {
    const o = {};
    for (const kv of part.split('|')) { const i = kv.indexOf(':'); if (i > 0) o[kv.slice(0, i).trim()] = kv.slice(i + 1).trim(); }
    let name = o['성분명'], amt = o['분량'], unit = o['단위'];
    if (!name) continue;
    const m = String(o['성분정보'] || '').match(/^(.+?)\(으\)로서\s*([\d.]+)\s*([가-힣A-Za-z]+)/);
    if (m) { name = m[1].trim(); amt = m[2]; unit = m[3]; }
    const per = (String(o['총량'] || '').match(/^1\s*[가-힣A-Za-z]+(\s*\([^)]*\))?/) || [''])[0].trim();
    const key = name + amt + unit; if (seen.has(key)) continue; seen.add(key);
    out.push({ name, amt: amt ? String(+amt || amt) : '', unit: UNIT[unit] || unit || '', per, total: String(o['총량'] || '').slice(0, 80) });
  }
  return out;
}
export async function strengthOf(seq) {
  const d = await call('permitDtl', { item_seq: seq, numOfRows: 1, type: 'json' });
  const x = d.items.find(i => i.ITEM_SEQ === seq) || d.items[0];
  return x ? parseMaterial(x.MATERIAL_NAME) : [];
}
// 여러 약에 흔히 들어 있어 겹쳐 먹기 쉬운 성분
export const DUP_INGR = { acetaminophen: '아세트아미노펜', ibuprofen: '이부프로펜', dexibuprofen: '덱시부프로펜', naproxen: '나프록센', aspirin: '아스피린', chlorpheniramine: '클로르페니라민', diphenhydramine: '디펜히드라민', pseudoephedrine: '슈도에페드린', phenylephrine: '페닐레프린', caffeine: '카페인', dextromethorphan: '덱스트로메토르판', methylephedrine: '메틸에페드린' };
export const dupOf = ing => [...new Set(ing.map(x => String(x).toLowerCase()).flatMap(x => Object.keys(DUP_INGR).filter(k => x.includes(k) && !(k === 'ibuprofen' && x.includes('dexibuprofen')))))].map(k => DUP_INGR[k]);
// 일본 등 일부 나라 반입 제한 성분 (외교부 재외공관 안내 기준)
export const TRAVEL_RISK = { pseudoephedrine: '슈도에페드린', codeine: '코데인', tramadol: '트라마돌', methylphenidate: '메틸페니데이트', amphetamine: '암페타민' };
export const TRAVEL_NOTICE = 'https://www.mofa.go.kr/jp-osaka-ko/brd/m_26891/view.do?seq=1945798';
export const travelRiskOf = ing => [...new Set(ing.map(x => String(x).toLowerCase()).flatMap(x => Object.keys(TRAVEL_RISK).filter(k => x.includes(k))))].map(k => TRAVEL_RISK[k]);

// ---- DUR (의약품 안전사용 정보) ----
const nz = v => { v = clean(v).replace(/^["'\-\s]+|["'\s]+$/g, ''); return v && v !== 'null' ? v : ''; };
// 품목코드 하나의 DUR 정보 → { types: [...], rows: {유형: [행...]}, failed: 한 유형이라도 못 받았으면 true }
export async function durFor(seq) {
  let types = null, failed = false;
  try {
    const d = await call('durList', { itemSeq: seq, numOfRows: 20, type: 'json' });
    if (d.total <= 50) {
      types = new Set();
      for (const r of d.items) if (r.ITEM_SEQ === seq) for (const t of String(r.TYPE_NAME || '').split(/[,/]/)) { const k = t.trim().replace(/\s/g, ''); if (k) types.add(k); }
    }
  } catch (e) { /* 아래에서 전부 조회 */ }
  // 요약 목록에 빠지는 경우가 있어 병용금기·효능군중복은 항상 직접 조회
  const want = types ? DUR_TYPES.filter(t => types.has(t) || t === '병용금기' || t === '효능군중복') : DUR_TYPES;
  const rows = {};
  await Promise.all(want.map(async t => {
    try {
      const d = t === '병용금기' ? await callAll('dur_' + t, { itemSeq: seq, type: 'json' }, 100, 5, 5) : await call('dur_' + t, { itemSeq: seq, numOfRows: 50, type: 'json' });
      const list = d.items.filter(r => !r.ITEM_SEQ || r.ITEM_SEQ === seq);
      if (list.length) rows[t] = list;
    } catch (e) { failed = true; /* '없음'으로 보이지 않게 표시 */ }
  }));
  return { types: DUR_TYPES.filter(t => rows[t]), rows, failed };
}
// 병용금기 행들을 상대 성분별로 묶기
export function groupTaboo(list) {
  const m = new Map();
  for (const r of list) {
    const k = nz(r.MIXTURE_INGR_KOR_NAME) || nz(r.MIXTURE_INGR_ENG_NAME) || '알 수 없음';
    const g = m.get(k) || { ingr: k, eng: nz(r.MIXTURE_INGR_ENG_NAME), why: nz(r.PROHBT_CONTENT), items: [] };
    if (r.MIXTURE_ITEM_NAME && g.items.length < 3 && !g.items.some(x => x.seq === r.MIXTURE_ITEM_SEQ)) g.items.push({ seq: r.MIXTURE_ITEM_SEQ, name: shortName(r.MIXTURE_ITEM_NAME) });
    m.set(k, g);
  }
  return [...m.values()];
}
export const durText = r => nz(r.PROHBT_CONTENT) || nz(r.REMARK);
export { nz };

// ---- 영업시간 ----
export const DAYS = ['월', '화', '수', '목', '금', '토', '일', '공휴일'];
export const toMin = t => { t = String(t || '').replace(/\D/g, ''); if (t.length < 3) return null; t = t.padStart(4, '0'); return +t.slice(0, 2) * 60 + +t.slice(2); };
export const fmt = t => { t = String(t || '').replace(/\D/g, ''); if (t.length < 3) return ''; t = t.padStart(4, '0'); return t.slice(0, 2) + ':' + t.slice(2); };
export function hoursOf(p) {
  return DAYS.map((_, i) => { const s = p[`DUTYTIME${i + 1}S`], c = p[`DUTYTIME${i + 1}C`]; return fmt(s) && fmt(c) ? { s, c, text: `${fmt(s)}~${fmt(c)}` } : null; });
}
export const isLate = h => { if (!h) return false; const c = toMin(h.c), s = toMin(h.s); return c !== null && (c >= 1320 || (s !== null && c <= s)); };
export const is24 = h => { if (!h) return false; const c = toMin(h.c), s = toMin(h.s); return (s === 0 && c >= 1440) || s === c; };

// 가짜·빈 전화번호(000-0000 등) 거르기
export const realTel = t => { const d = String(t || '').replace(/\D/g, ''); return d.length >= 8 && !/^0\d{1,2}0{6,}$/.test(d) && !/0000000/.test(d) ? clean(t) : ''; };
// 같은 약국 중복(띄어쓰기만 다른 이름 + 같은 주소) 거르기
export function dedupe(list) {
  const seen = new Set();
  return list.filter(p => { const k = clean(p.DUTYNAME).replace(/\s/g, '') + '|' + clean(p.DUTYADDR).replace(/\s/g, '').replace(/\(.*\)$/, ''); if (seen.has(k)) return false; seen.add(k); return true; });
}

// ---- 지역 ----
// 2026.7.1 광주광역시+전라남도 → 전남광주통합특별시. 공공데이터에 옛 이름이 섞여 있어 세 이름을 모두 조회
export const SIDO = ['서울특별시','부산광역시','대구광역시','인천광역시','전남광주통합특별시','대전광역시','울산광역시','세종특별자치시','경기도','강원특별자치도','충청북도','충청남도','전북특별자치도','경상북도','경상남도','제주특별자치도'];
export const SIDO_ALIAS = { '전남광주통합특별시': ['전남광주통합특별시', '광주광역시', '전라남도'] };
export const OLD_SIDO = { '광주광역시': '전남광주통합특별시', '전라남도': '전남광주통합특별시' };
export const sidoNames = s => SIDO_ALIAS[s] || [s];
// 주소 → { label: '용인시 수지구', q: '수지구', slug: '용인시-수지구' }  (세종처럼 시·군·구가 없으면 null)
export function regionOf(addr) {
  const t = clean(addr).split(' ');
  if (!t[1] || !/(시|군|구)$/.test(t[1])) return null;
  if (/시$/.test(t[1]) && t[2] && /구$/.test(t[2])) return { label: `${t[1]} ${t[2]}`, q: t[2], slug: `${t[1]}-${t[2]}` };
  return { label: t[1], q: t[1], slug: t[1] };
}

// ---- 페이지 틀 ----
const CSS = `[hidden]{display:none!important}.rep{border:0;background:none;color:var(--mute);font:inherit;font-size:14px;text-decoration:underline;text-underline-offset:3px;cursor:pointer;min-height:44px;padding:0 6px}.qbar{display:none}@media(max-width:760px){body{padding-bottom:calc(68px + env(safe-area-inset-bottom))}.qbar{display:grid;grid-template-columns:repeat(5,1fr);position:fixed;left:0;right:0;bottom:0;z-index:50;background:var(--bg);border-top:1px solid var(--line);padding:6px 4px calc(6px + env(safe-area-inset-bottom));box-shadow:0 -4px 16px rgba(0,0,0,.12)}.qbar a{display:flex;flex-direction:column;align-items:center;gap:2px;color:var(--ink);text-decoration:none;font-size:14px;font-weight:600;min-height:52px;justify-content:center;border-radius:10px}.qbar a:active{background:var(--paper)}.qbar .q119{color:var(--red)}}html.big body{zoom:1.15}.fontbtn{border:1px solid var(--line);background:var(--bg);color:var(--ink);border-radius:10px;height:40px;padding:0 12px;font:inherit;font-weight:800;font-size:17px;cursor:pointer;white-space:nowrap;min-width:48px}:root{color-scheme:light dark;--bg:light-dark(#ffffff,#15171a);--paper:light-dark(#f6f3ee,#1f2226);--ink:light-dark(#1b1d20,#eceae6);--mute:light-dark(#5f646b,#a3a7ad);--line:light-dark(#e3ded6,#33373c);--red:light-dark(#d1291f,#ff6a5e);--redbg:light-dark(#fdecea,#3a1f1d);--ok:light-dark(#1f6f45,#7fd3a3);--okbg:light-dark(#e6f4ec,#1d3327);--warnbg:light-dark(#fff1d6,#3a2e14);--warn:light-dark(#8a5a00,#f3c96b)}
*{box-sizing:border-box;min-width:0}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.65 "Noto Sans KR",system-ui,sans-serif;overflow-x:clip;word-break:keep-all;overflow-wrap:break-word}
h1,h2,h3{font-family:"Gothic A1","Noto Sans KR",sans-serif;line-height:1.2;text-wrap:balance;margin:0}a{color:inherit}
.band{padding:clamp(18px,3vw,40px) max(5vw,16px)}.wrap{max-width:980px;margin:0 auto}
header.band{border-bottom:1px solid var(--line);padding-top:16px;padding-bottom:16px}
.top{display:flex;gap:14px;align-items:center;flex-wrap:wrap;justify-content:space-between}.hdbtn{margin-left:auto}
.brand{display:flex;gap:10px;align-items:center;text-decoration:none;font:800 20px "Gothic A1",sans-serif}
.sign{width:38px;height:38px;border-radius:10px;background:var(--red);color:#fff;display:grid;place-items:center;font:800 22px/1 "Gothic A1",sans-serif}
form.s{display:flex;gap:8px;flex:1;max-width:420px}form.s input{flex:1;height:44px;border:1px solid var(--line);border-radius:12px;padding:0 14px;font:inherit;font-size:16px;background:var(--bg);color:var(--ink)}
.btn{display:inline-flex;align-items:center;min-height:44px;padding:0 16px;border-radius:12px;border:1px solid var(--line);background:var(--paper);color:var(--ink);font:inherit;font-weight:600;text-decoration:none;cursor:pointer;white-space:nowrap}
.btn.red{background:var(--red);border-color:var(--red);color:#fff}.btn.ink{background:var(--ink);color:var(--bg);border-color:var(--ink)}
.crumb{font-size:14px;color:var(--mute);margin-bottom:4px}.crumb a{color:var(--mute);display:inline-block;padding:10px 0}
h1{font-size:clamp(26px,4vw,40px);font-weight:800}h2{font-size:21px;font-weight:800;margin:32px 0 12px}
.sub{color:var(--mute);margin:6px 0 0}
.tag{display:inline-block;font-size:13px;font-weight:600;border-radius:6px;padding:1px 8px;white-space:nowrap}
.rx{background:var(--redbg);color:var(--red)}.otc,.open{background:var(--okbg);color:var(--ok)}.soon,.late{background:var(--warnbg);color:var(--warn)}.closed{background:var(--paper);color:var(--mute)}
.photo{display:block;width:100%;max-width:560px;border-radius:14px;overflow:hidden;border:1px solid var(--line);margin:18px 0 6px;background:#fff}.photo img{display:block;width:100%;aspect-ratio:780/426;object-fit:cover}
@media(max-width:600px){.photo img{aspect-ratio:auto;height:180px;object-fit:contain}}
.badges2{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 0}.badges2 a{display:inline-flex;align-items:center;min-height:32px;border-radius:8px;padding:2px 10px;font-size:14px;font-weight:700;text-decoration:none;background:var(--warnbg);color:var(--warn)}.badges2 .short{display:inline-flex;align-items:center;gap:4px;min-height:32px;border-radius:8px;padding:2px 10px;font:inherit;font-size:14px;font-weight:700;text-align:left;cursor:pointer;background:light-dark(#ffe2bf,#452a0c);color:light-dark(#8a3c00,#ffb877);border:1px solid light-dark(#d98232,#a8642a)}.shortinfo{margin:8px 0 0;padding:12px 14px;border-radius:12px;background:light-dark(#fff4e6,#2e2013);border:1px solid light-dark(#efc79a,#6b4522);font-size:15px;line-height:1.65}.shortinfo p{margin:0}.shortinfo p+p{margin-top:8px}
.clamp{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:4;overflow:hidden}.morebtn{border:0;background:none;color:var(--ink);font:inherit;font-size:15px;font-weight:700;min-height:44px;padding:0;cursor:pointer;text-decoration:underline;text-underline-offset:4px}
details.fold{border:1px solid var(--line);border-radius:14px;margin:12px 0;padding:0 16px}details.fold>summary{cursor:pointer;padding:14px 0;min-height:44px;font-weight:700}details.fold[open]{padding-bottom:16px}details.fold>summary small{display:block;font-weight:400;font-size:14px;color:var(--mute)}
.pro{display:grid;grid-template-columns:auto minmax(0,1fr);gap:8px 16px;margin:0}.pro dt{color:var(--mute)}.pro dd{margin:0;overflow-wrap:anywhere}.pro .btn{min-height:44px;margin-left:8px}
.cap{font-size:13px;color:var(--mute);margin:0 0 8px}
.chips{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.chips span{background:var(--paper);border-radius:8px;padding:4px 10px;font-weight:500}
.box{background:var(--paper);border-radius:16px;padding:18px 20px;margin:20px 0}.box.cta{border-top:5px solid var(--red)}
.sec p{margin:6px 0 0;white-space:pre-line;max-width:72ch}
.list{display:flex;flex-direction:column;gap:8px;list-style:none;padding:0;margin:0}
.it{display:flex;gap:12px;align-items:center;border:1px solid var(--line);border-radius:14px;padding:12px 14px;text-decoration:none;color:var(--ink)}a.it:hover{border-color:var(--ink)}
.it b{display:block}.it small{color:var(--mute);font-size:14px}
.thumb{flex:none;width:64px;height:44px;border-radius:8px;background:var(--paper);overflow:hidden}.thumb img{width:100%;height:100%;object-fit:cover;display:block}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;list-style:none;padding:0;margin:0}
.grid a{display:flex;justify-content:space-between;gap:8px;border:1px solid var(--line);border-radius:12px;padding:12px 14px;text-decoration:none}.grid a:hover{border-color:var(--ink)}.grid small{color:var(--mute)}
.stats{display:flex;flex-wrap:wrap;gap:10px;margin:16px 0}.stats div{background:var(--paper);border-radius:12px;padding:10px 16px}.stats b{font-size:22px;display:block}
.filters{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0}.fchip{min-height:40px;padding:0 14px;border-radius:999px;border:1px solid var(--line);background:var(--bg);color:var(--ink);cursor:pointer;font:inherit;font-weight:500}.fchip.on{background:var(--ink);color:var(--bg);border-color:var(--ink)}
.ph{border:1px solid var(--line);border-radius:14px;padding:14px 16px}.ph .hd{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap}.ph h3{font-size:18px}
.ph .addr{color:var(--mute);font-size:14px;margin:2px 0 8px}.ph .badges{display:flex;gap:6px;flex-wrap:wrap}
.hrs{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:4px;margin:10px 0;font-size:13px;text-align:center}
.hrs div{background:var(--paper);border-radius:8px;padding:6px 2px}.hrs b{display:block;font-size:12px;color:var(--mute);font-weight:500}.hrs .off{opacity:.55}.hrs .today{outline:2px solid var(--red)}
.acts{display:flex;gap:8px;flex-wrap:wrap}
.note{font-size:14px;color:var(--mute)}
li.dur{border:1px solid var(--line);border-left:4px solid var(--warn);border-radius:12px;padding:10px 14px}li.dur b{display:block}li.dur small{color:var(--mute);font-size:14px}li.dur a{color:var(--ink)}
footer{border-top:1px solid var(--line);color:var(--mute);font-size:14px;margin-top:40px}footer p{margin:4px 0;max-width:80ch}footer a{color:var(--mute)}
.jump{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0 4px}.jump a{display:inline-flex;align-items:center;min-height:44px;padding:0 14px;border-radius:999px;border:1px solid var(--line);background:var(--paper);color:var(--ink);text-decoration:none;font-weight:700;font-size:15px}.jump a.hot{background:var(--red);border-color:var(--red);color:#fff}
.todayline{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:10px 0;font-size:16px}.todayline b{font-size:17px}.todayline button{border:1px solid var(--line);background:var(--bg);color:var(--ink);border-radius:999px;min-height:40px;padding:0 12px;font:inherit;font-size:14px;cursor:pointer}
.ph .hrs.fold{display:none}
.insttoast{position:fixed;left:12px;right:12px;bottom:calc(84px + env(safe-area-inset-bottom));z-index:60;background:#1f2937;color:#fff;border-radius:16px;padding:14px 16px;box-shadow:0 10px 30px rgba(0,0,0,.3);display:grid;gap:4px;max-width:520px;margin:0 auto}.insttoast b{font-size:17px}.insttoast span,.insttoast small{font-size:15px;opacity:.9}.insttoast p{display:flex;gap:8px;margin:8px 0 0}.insttoast button{flex:1;min-height:46px;border-radius:12px;border:0;font:inherit;font-weight:800;font-size:16px;cursor:pointer}.insttoast [data-a=ok]{background:#d1291f;color:#fff}.insttoast [data-a=no]{background:#fff;color:#111}
html.big .qbar a{font-size:16px}html.big .note,html.big small,html.big .cap{font-size:16px!important}html.big .btn,html.big .fchip,html.big .chip{min-height:52px;font-size:18px}html.big .tools a .tx>span{display:none}html.big .todayline{font-size:19px}html.big .todayline b{font-size:20px}html.big .hrs{font-size:16px}html.big input,html.big select{font-size:19px!important;min-height:54px}
.swipe{display:none}
@media(max-width:600px){.tbl.stack table,.tbl.stack tbody,.tbl.stack tr,.tbl.stack td{display:block;width:auto;min-width:0!important}.tbl.stack thead,.tbl.stack tr.hd{display:none}.tbl.stack tr{border:1px solid var(--line);border-radius:12px;margin:0 0 10px;padding:8px 12px}.tbl.stack td{border:0!important;padding:3px 0!important}.tbl.stack td[data-label]::before{content:attr(data-label);display:block;font-size:13px;color:var(--mute);font-weight:500}.tbl.stack td:first-child{font-weight:700;font-size:17px}.swipe{display:block;font-size:14px;color:var(--mute);margin:4px 0 0}}
@media(max-width:600px){.hrs{grid-template-columns:repeat(4,minmax(0,1fr))}form.s{max-width:none;flex-basis:100%}}`;

// 휴대폰에서 표가 옆으로 넘치지 않게: 칸 합치기(rowspan·colspan)가 없는 표는 카드처럼 세로로 보여 줌(머리글을 각 칸 이름으로)
export function stackTables(html) {
  return String(html).replace(/<div class="tbl"><table>([\s\S]*?)<\/table><\/div>/g, (all, inner) => {
    if (/rowspan|colspan/.test(inner)) return all + '<p class="swipe">← 표를 옆으로 밀어서 보세요</p>';
    const head = inner.match(/<tr>((?:\s*<th[^>]*>[\s\S]*?<\/th>)+)\s*<\/tr>/);
    if (!head) return all;
    const labels = [...head[1].matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].map(m => m[1].replace(/<[^>]+>/g, '').trim());
    const body = inner.replace(head[0], `<tr class="hd">${head[1]}</tr>`).replace(/<tr>([\s\S]*?)<\/tr>/g, (r, cells) => {
      let i = 0; return '<tr>' + cells.replace(/<td(?![^>]*data-label)([^>]*)>/g, (m, a) => `<td${a} data-label="${(labels[i++] || '').replace(/"/g, '&quot;')}">`) + '</tr>';
    });
    return `<div class="tbl stack"><table>${body}</table></div>`;
  });
}

export function page({ title, desc, path, body, jsonld, image, noindex, type, related }) {
  const url = SITE + path;
  const rel = relatedGuides({ path, ingr: related || [] });
  const relHtml = rel.length ? `<section class="box" style="margin-top:24px" aria-label="관련 가이드"><b>관련 가이드</b><ul style="margin:8px 0 0;padding-left:18px">${rel.map(g => `<li style="margin:6px 0"><a href="/guide/${g.slug}"><b>${esc(g.h1)}</b></a><br><small class="note">${esc(g.desc.slice(0, 64))}…</small></li>`).join('')}</ul></section>` : '';
  return `<!DOCTYPE html>
<html lang="ko"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${esc(url)}">
${noindex ? '<meta name="robots" content="noindex">' : ''}
<meta property="og:type" content="${type || 'website'}"><meta property="og:site_name" content="이 약, 어디 있지?">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${esc(url)}"><meta property="og:image" content="${esc(image || SITE + '/og.png')}">
<meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="#d1291f">
<link rel="alternate" type="application/rss+xml" title="회수·판매중지 의약품 소식" href="/rss.xml">
<link rel="manifest" href="/manifest.webmanifest"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="약 찾기">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%23d1291f'/%3E%3Ctext x='32' y='45' font-size='38' font-weight='800' text-anchor='middle' fill='white' font-family='sans-serif'%3E%EC%95%BD%3C/text%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Gothic+A1:wght@600;800&family=Noto+Sans+KR:wght@400;500;700&display=swap" rel="stylesheet">
<style>${CSS}</style>
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld).replace(/</g, '\\u003c')}</script>` : ''}
<script defer src="/_vercel/insights/script.js"></script>
<script>try{if(localStorage.getItem('yak_big')==='1')document.documentElement.classList.add('big')}catch(e){}</script>
</head><body>
<header class="band"><div class="wrap top">
  <a class="brand" href="/"><span class="sign" aria-hidden="true">약</span>이 약, 어디 있지?</a>
  <span class="hdbtn"><button type="button" class="fontbtn" data-font aria-pressed="false" aria-label="글씨 크게 보기" title="글씨 크게 보기">가+</button></span><form class="s" action="/" method="get" role="search"><input name="q" type="search" placeholder="약 이름 검색" aria-label="약 이름" required minlength="2"><button class="btn ink" type="submit">찾기</button></form>
</div></header>
<main class="band"><div class="wrap">${stackTables(body)}
${relHtml}
<p style="margin-top:28px;display:flex;gap:8px;flex-wrap:wrap;align-items:center"><button class="btn" type="button" id="shareBtn">이 페이지 공유하기</button><button class="btn" type="button" data-report="">정보가 틀려요? 알려주기</button><span class="note" style="margin-left:4px">문의: <a href="#" data-report="문의" data-mail>이메일 보내기</a></span> <span class="note" id="shareMsg"></span></p>
<script>{const b=document.getElementById('shareBtn'),m=document.getElementById('shareMsg');b.addEventListener('click',async()=>{const d={title:document.title,url:location.href};try{if(navigator.share){await navigator.share(d);return}await navigator.clipboard.writeText(location.href);m.textContent='주소를 복사했어요. 카톡에 붙여넣어 보내세요.'}catch(e){if(e&&e.name==='AbortError')return;m.textContent=location.href}})}</script>
<script>{const D=['월','화','수','목','금','토','일','공휴일'];
const fix=li=>{if(li.dataset.fx)return;const g=li.querySelector('.hrs');if(!g)return;li.dataset.fx=1;const t=g.querySelector('.today');const txt=t?(t.classList.contains('off')?'휴무':t.textContent.replace(t.querySelector('b')?.textContent||'','').trim()):'';
const row=document.createElement('div');row.className='todayline';row.innerHTML='<b>오늘 '+(txt?txt.replace(/~/,' ~ '):'시간 정보 없음')+'</b><button type="button" aria-expanded="false">요일별 시간 ▾</button>';
g.classList.add('fold');g.before(row);row.querySelector('button').onclick=e=>{const o=g.classList.toggle('fold');e.currentTarget.setAttribute('aria-expanded',String(!o));e.currentTarget.textContent=o?'요일별 시간 ▾':'접기 ▴'}};
const sortOpen=ul=>{if(ul.dataset.sorted)return;const lis=[...ul.children].filter(x=>x.classList.contains('ph'));if(lis.length<2||!lis.some(x=>x.dataset.open==='1'))return;ul.dataset.sorted=1;lis.sort((a,b)=>(b.dataset.open==='1')-(a.dataset.open==='1')).forEach(x=>ul.appendChild(x))};
const run=()=>{document.querySelectorAll('li.ph').forEach(fix);document.querySelectorAll('ul.list').forEach(sortOpen)};
run();new MutationObserver(()=>run()).observe(document.body,{childList:true,subtree:true});}</script>
</div></main>
<footer class="band"><div class="wrap">
<p id="instRow" hidden style="margin:0 0 10px"><button class="btn red" type="button" id="instBtn">📲 홈 화면에 앱처럼 추가</button></p><p id="instIos" class="note" hidden style="margin:0 0 10px">아이폰: 아래 <b>공유 버튼(□↑)</b>을 누르고 <b>‘홈 화면에 추가’</b>를 고르세요.</p>
<script>{let ev=null;const row=document.getElementById('instRow'),btn=document.getElementById('instBtn'),ios=document.getElementById('instIos');const sa=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(()=>{}));
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ev=e;row.hidden=false});
if(!sa&&/iphone|ipad|ipod/i.test(navigator.userAgent)){row.hidden=false;btn.onclick=()=>{ios.hidden=!ios.hidden}}
else btn.onclick=async()=>{if(!ev)return;ev.prompt();await ev.userChoice.catch(()=>{});ev=null;row.hidden=true};}</script>
<script>{/* 쓸모를 느낀 순간(약 상자 저장·약국 찾기 등)에만 '홈 화면에 추가' 안내 — 2주에 한 번까지 */
const K='yak_inst_ask',sa=matchMedia('(display-mode: standalone)').matches||navigator.standalone,ios=/iphone|ipad|ipod/i.test(navigator.userAgent);let ev=null;
addEventListener('beforeinstallprompt',e=>{ev=e});
window.yakValue=()=>{if(sa||document.querySelector('.insttoast'))return;let last=0;try{last=+localStorage.getItem(K)||0}catch(e){}if(Date.now()-last<12096e5)return;if(!ev&&!ios)return;
 try{localStorage.setItem(K,String(Date.now()))}catch(e){}
 const t=document.createElement('div');t.className='insttoast';t.setAttribute('role','dialog');t.setAttribute('aria-label','홈 화면에 추가');
 t.innerHTML='<b>📲 홈 화면에 추가할까요?</b><span>다음에 앱처럼 바로 열려요. 밤에 급할 때 찾기 쉬워요.</span>'+(ios?'<small>아래 공유 버튼(□↑)을 누르고 ‘홈 화면에 추가’를 고르세요.</small>':'')+'<p><button type="button" data-a="ok">'+(ios?'알겠어요':'추가하기')+'</button><button type="button" data-a="no">나중에</button></p>';
 document.body.appendChild(t);t.addEventListener('click',async e=>{const a=e.target.dataset.a;if(!a)return;if(a==='ok'&&ev){ev.prompt();await ev.userChoice.catch(()=>{});ev=null}t.remove()})};}</script>
  <p><a href="/">약 검색</a> · <a href="/er">가까운 응급실</a> · <a href="/scan">바코드로 약 찾기</a> · <a href="/mybox">우리 집 약 상자</a> · <a href="/moonlight">달빛어린이병원</a> · <a href="/clinic">문 연 병원</a> · <a href="/guide">약·병원 가이드</a> · <a href="/about">소개·운영 원칙</a> · <a href="/check">같이 먹어도 되나요?</a> · <a href="/pill">모양으로 약 찾기</a> · <a href="/pharmacy">지역별 약국 영업시간</a> · <a href="/convenience">편의점 상비약</a> · <a href="/symptom">증상별 약</a> · <a href="/ingredient">성분별 약</a> · <a href="/disposal">남은 약 버리는 법</a> · <a href="/recall">회수·판매중지 약</a> · <a href="/shortage">공급 중단 보고된 약</a> · <a href="/travel">해외용 영문 약 카드</a> · <a href="/holiday">설 연휴 문 여는 약국</a> · <a href="/privacy">개인정보처리방침</a></p>
  <p>약 정보: 식품의약품안전처 의약품 제품 허가정보·의약품개요정보(e약은요). 약국 정보: 국립중앙의료원 전국 약국 정보. 공공데이터포털(data.go.kr) 제공.</p>
  <p>영업시간은 약국이 신고한 정보라 실제와 다를 수 있어요. 방문 전에 꼭 전화로 확인하세요. 이 사이트는 정보 안내만 하며 약을 팔지 않습니다. 복용은 약사나 의사와 상담하세요.</p>
</div></footer>
<nav class="qbar" aria-label="빠른 메뉴"><a class="q119" href="tel:119"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/></svg><span>119</span></a><a href="/#h-ph"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.5 20.5 3.5 13.5a5 5 0 0 1 7-7l7 7a5 5 0 0 1-7 7Z"/><path d="m8.5 8.5 7 7"/></svg><span>문 연 약국</span></a><a href="/er"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/></svg><span>응급실</span></a><a href="/scan"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 8v8M10 8v8M13 8v8M17 8v8"/></svg><span>바코드</span></a><a href="/mybox"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M12 10.5v6M9 13.5h6"/></svg><span>약 상자</span></a></nav>
<script>{const t=()=>{const on=document.documentElement.classList.toggle('big');try{localStorage.setItem('yak_big',on?'1':'0')}catch(e){}document.querySelectorAll('[data-font]').forEach(b=>{b.textContent=on?'가−':'가+';b.title=on?'글씨 보통으로':'글씨 크게 보기';b.setAttribute('aria-pressed',on)})};document.querySelectorAll('[data-font]').forEach(b=>{b.addEventListener('click',t);const on=document.documentElement.classList.contains('big');b.textContent=on?'가−':'가+';b.title=on?'글씨 보통으로':'글씨 크게 보기';b.setAttribute('aria-pressed',on)})}</script>
<script>{const M=["gudwnslaaa","naver.com"].join("@");const go=w=>{const sub="[이 약, 어디 있지?] 정보 오류 신고"+(w?" - "+w:"");const body="페이지: "+location.href+"\\n"+(w?"대상: "+w+"\\n":"")+"\\n틀린 내용:\\n\\n맞는 내용(알고 계시면):\\n";location.href="mailto:"+M+"?subject="+encodeURIComponent(sub)+"&body="+encodeURIComponent(body)};document.querySelectorAll("[data-mail]").forEach(e=>e.textContent=M);document.addEventListener("click",e=>{const b=e.target.closest("[data-report]");if(b){e.preventDefault();go(b.dataset.report||"")}})}</script>
</body></html>`;
}

export function sendHtml(res, status, html, cacheSec) {
  if (res.headersSent) return; // 시간 제한으로 이미 응답한 뒤
  res.statusCode = status;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  // 성공한 페이지는 다음에 다시 만들다 실패해도 CDN이 이전 페이지를 7일까지 대신 보여 주게(stale-if-error)
  const sie = status === 200 ? ', stale-if-error=604800' : '';
  res.setHeader('Cache-Control', cacheSec ? `public, max-age=600, s-maxage=${cacheSec}, stale-while-revalidate=${cacheSec}${sie}` : 'no-store');
  res.end(html);
}
export const notFound = (res, msg) => sendHtml(res, 404, page({ title: '페이지를 찾을 수 없어요 | 이 약, 어디 있지?', desc: msg, path: '/', noindex: true,
  body: `<h1>페이지를 찾을 수 없어요</h1><p class="sub">${esc(msg)}</p><p><a class="btn ink" href="/">처음 화면으로</a></p>` }), 300);
// 공공데이터도 보관 자료도 없을 때만. 503 + Retry-After (검색엔진이 '없는 페이지'로 처리하지 않고 나중에 다시 옴)
export const failPage = (res, msg) => { if (res.headersSent) return; res.setHeader('Retry-After', '300'); return sendHtml(res, 503, page({ title: '잠시 후 다시 시도해 주세요 | 이 약, 어디 있지?', desc: msg, path: '/', noindex: true,
  body: `<h1>잠시 후 다시 시도해 주세요</h1><p class="sub">공공데이터 서버에서 정보를 받아오지 못했어요. (${esc(msg)})</p><p><a class="btn ink" href="/">처음 화면으로</a></p>` }), 0); };
export const getQuery = req => req.query || Object.fromEntries(new URL(req.url, 'http://x').searchParams);

// ---- 마지막으로 성공한 자료 보관 (Vercel Runtime Cache) ----
// 배포해도 남아요. 공공데이터가 실패하면 이 자료로 페이지를 만들고, 받은 날짜를 보여 줘요.
// 무료 요금제는 쓰기 한도(월 20만 단위, 8KB가 1단위)가 있어, 같은 자료는 every 동안 다시 쓰지 않아요.
// 다시 쓸지는 작은 표시(t:)만 읽어 판단해요(읽기 1단위).
const KEEP_TTL = 90 * 86400;          // 보관 기간 90일
const MAX_BYTES = 1900000;            // 항목당 2MB 제한보다 조금 작게
const _wrote = new Map();
const store = () => getCache({ namespace: 'yakfind-keep-v1' });
export const DAY = 86400e3;

function remember(key, v, every) {
  const now = Date.now();
  if (now - (_wrote.get(key) || 0) < every) return;
  _wrote.set(key, now);
  const job = (async () => {
    const c = store();
    const stamp = await c.get('t:' + key);
    if (typeof stamp === 'number' && now - stamp < every) return;
    const body = { at: now, v };
    if (Buffer.byteLength(JSON.stringify(body)) > MAX_BYTES) { console.warn('보관 생략(2MB 넘음):', key); return; }
    await c.set('d:' + key, body, { ttl: KEEP_TTL });
    await c.set('t:' + key, now, { ttl: KEEP_TTL });
  })().catch(e => console.warn('보관 실패:', key, e && e.message));
  try { waitUntil(job); } catch { /* Vercel 밖에서는 그냥 진행 */ }
}
export async function loadKept(key) {
  try { const b = await store().get('d:' + key); return b && b.v != null && b.at ? b : null; } catch { return null; }
}
// fresh()가 성공하면 그 값을 보관하고 { v, at: 지금, old: false },
// 실패(예외)하면 보관 자료로 { v, at: 받은 시각, old: true }. 보관 자료도 없으면 원래 예외를 다시 냄.
// fresh()가 null을 주면(정말 없음) 보관하지 않고 그대로 돌려줌.
export async function kept(key, fresh, { every = 7 * DAY } = {}) {
  try {
    const v = await fresh();
    if (v != null) remember(key, v, every);
    return { v, at: Date.now(), old: false };
  } catch (e) {
    const b = await loadKept(key);
    if (b) { console.warn('보관 자료 사용:', key, e && e.message); return { v: b.v, at: b.at, old: true, err: e }; }
    throw e;
  }
}
// 거의 바뀌지 않는 자료: 보관본이 maxAge보다 새것이면 공공데이터를 부르지 않고 그걸 씀. fresh가 null이면 보관본만 찾음(없으면 null)
export async function cacheFirst(key, fresh, maxAge) {
  const b = await loadKept(key);
  if (b && Date.now() - b.at < maxAge) return b.v;
  if (!fresh) return null;
  return (await kept(key, fresh, { every: maxAge })).v;
}
// 한국 날짜 2026.12.24
export const ymdKst = t => new Date(t + 9 * 3600e3).toISOString().slice(0, 10).replace(/-/g, '.');
// 보관 자료로 만든 페이지 맨 위 안내
export const oldNote = at => `<p class="note" role="status" style="margin:10px 0 0">공공데이터 서버가 지금 응답하지 않아 <b>${ymdKst(at)}</b>에 받은 자료를 보여 드려요. 바뀐 내용이 있을 수 있으니 방문 전에 꼭 전화로 확인하세요.</p>`;
// 보관 자료로 만든 페이지는 CDN에 30분만 (곧 새 자료로 바뀌게)
export const OLD_CACHE = 1800;
