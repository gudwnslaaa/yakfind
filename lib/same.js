// /api/same?seq=품목코드 → 홈의 '같은 성분 제품 보기' (약 페이지와 같은 기준으로 나눔)
import { callAll, clean, alive, ingredients, ingrSet, koName, queryIngr, isRx, imgOf, dispName, getQuery, kept, findPermit, upstreamOk, trimPermit, timeLeft } from './_lib.js';
import { groupSame, materialOf, SAME_TEXT } from './_same.js';

export default async function handler(req, res) {
  const send = (st, o, cc) => { if (res.headersSent) return; res.statusCode = st; res.setHeader('Content-Type', 'application/json; charset=utf-8'); res.setHeader('Cache-Control', cc); if (st === 503) res.setHeader('Retry-After', '300'); res.end(JSON.stringify(o)); };
  const seq = String(getQuery(req).seq || '').replace(/\D/g, '').slice(0, 12);
  if (!seq) return send(400, { ok: false, error: '품목코드가 없어요.' }, 'no-store');
  try {
    const { v: d } = await kept('permit:' + seq, async () => {
      const x = await findPermit(seq);
      if (!x && !(await upstreamOk())) throw new Error('허가정보 서버 응답 없음');
      return x ? trimPermit(x) : null;
    });
    if (!d) return send(404, { ok: false, error: '이 약을 찾지 못했어요.' }, 'public, s-maxage=300');
    const ing = ingredients(d);
    if (!ing.length) return send(200, { ok: true, text: { same: '', sameNote: '', dose: '', doseSub: '', other: '' }, same: [], dose: [], other: [], inj: 0, mixed: [], mixedTotal: 0 }, 'public, s-maxage=3600');
    const qi = queryIngr(ing);
    const [s, str] = await Promise.all([callAll('permit', { item_ingr_name: qi, type: 'json' }, 100, 5, 5), materialOf(seq).catch(() => null)]);
    const g = await groupSame(d, str, s.items, Math.max(500, Math.min(6000, timeLeft() - 1500)));
    const key = ingrSet(d), seen = new Set([seq]);
    const mixed = s.items.filter(alive).filter(x => ingrSet(x) !== key && !seen.has(x.ITEM_SEQ) && seen.add(x.ITEM_SEQ));
    const rx = isRx(d);
    send(200, { ok: true, ...g, text: { same: SAME_TEXT.same(rx), sameNote: SAME_TEXT.sameNote(rx), dose: SAME_TEXT.dose, doseSub: SAME_TEXT.doseSub, other: SAME_TEXT.other },
      ingr: koName(qi) || qi, total: s.total, looked: s.items.length, mixedTotal: mixed.length,
      mixed: mixed.slice(0, 40).map(x => ({ seq: x.ITEM_SEQ, name: dispName(x.ITEM_NAME), entp: clean(x.ENTP_NAME), rx: isRx(x), img: imgOf(x) })) },
    `public, s-maxage=${g.more || !str ? 1800 : 86400}, stale-while-revalidate=86400`);
  } catch (e) {
    send(503, { ok: false, error: '같은 성분 제품을 불러오지 못했어요. 잠시 후 다시 눌러 주세요.' }, 'no-store');
  }
}
