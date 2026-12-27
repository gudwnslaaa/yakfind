// /drug/품목기준코드 → 약 상세 페이지 (검색엔진이 읽을 수 있게 서버에서 완성)
import { call, callAll, esc, clean, ingredients, koName, showIngr, queryIngr, isRx, imgOf, shortName, dispName,
  page, sendHtml, notFound, failPage, getQuery, findPermit, upstreamOk, durFor, groupTaboo, durText, nz, dupOf, travelRiskOf, TRAVEL_NOTICE,
  kept, trimPermit, timeLeft, ymdKst, oldNote, OLD_CACHE } from './_lib.js';
import { recallKept, recallBackup } from './_recall.js';
import { groupSame, materialOf, SAME_TEXT } from './_same.js';

const DUR_INFO = {
  임부금기: ['임신 중에는 먹으면 안 돼요', '임신했거나 임신 가능성이 있으면 의사·약사와 먼저 상의하세요.'],
  특정연령대금기: ['특정 나이에서는 먹으면 안 돼요', '주로 어린이에게 해당해요. 나이 기준은 약사에게 확인하세요.'],
  노인주의: ['어르신은 주의가 필요해요', '65세 이상은 부작용이 더 잘 생길 수 있어요.'],
  용량주의: ['하루 최대 용량을 넘기지 마세요', '같은 성분이 든 다른 약과 겹치지 않게 주의하세요.'],
  투여기간주의: ['오래 먹으면 안 되는 약이에요', '정해진 기간보다 오래 먹지 마세요.'],
  효능군중복: ['같은 종류 약을 겹쳐 먹지 마세요', '효능이 같은 약을 함께 먹으면 부작용 위험이 커져요.'],
  서방정분할주의: ['쪼개거나 씹어 먹지 마세요', '천천히 녹도록 만든 약이라 통째로 삼켜야 해요.'],
};
const DUR_FAIL = '<p class="box" role="note" style="background:var(--warnbg);border-left:6px solid var(--warn)"><b>주의사항을 불러오지 못했어요. 약사에게 확인하세요.</b></p>';
function durHtml(dur) {
  // 못 받았을 때 '없어요'로 보이면 안 됨
  if (!dur) return `<h2 id="dur">먹을 때 주의할 점</h2>${DUR_FAIL}`;
  const order = ['임부금기', '특정연령대금기', '노인주의', '용량주의', '투여기간주의', '효능군중복', '서방정분할주의'];
  const blocks = order.filter(t => dur.rows[t]).map(t => {
    const r = dur.rows[t]; const [head, sub] = DUR_INFO[t];
    const txt = [...new Set(r.map(durText).filter(Boolean))].slice(0, 3).join(' / ');
    const extra = t === '효능군중복' ? [...new Set(r.map(x => nz(x.EFFECT_NAME) || nz(x.SERS_NAME)).filter(Boolean))].join(', ') : [...new Set(r.map(x => nz(x.INGR_NAME) || nz(x.INGR_KOR_NAME)).filter(Boolean))].join(', ');
    return `<li class="dur"><b>⚠ ${esc(head)}</b><small>${esc(sub)}${extra ? ` · 해당 성분·분류: ${esc(extra)}` : ''}${txt ? `<br>${esc(txt)}` : ''}</small></li>`;
  });
  const taboo = dur.rows['병용금기'] ? groupTaboo(dur.rows['병용금기']) : [];
  if (dur.failed && !blocks.length && !taboo.length) return `<h2 id="dur">먹을 때 주의할 점</h2>${DUR_FAIL}`;
  if (!blocks.length && !taboo.length) return `<h2 id="dur">먹을 때 주의할 점</h2><p class="note">식약처 DUR(의약품 안전사용 정보)에 등록된 금기·주의 사항이 없어요. 그래도 다른 약과 함께 먹을 땐 약사에게 물어보세요.</p>`;
  return `<h2 id="dur">먹을 때 주의할 점 <small class="note">식약처 DUR</small></h2>
${dur.failed ? DUR_FAIL.replace('주의사항을 불러오지 못했어요.', '주의사항 일부를 불러오지 못했어요.') : ''}
${blocks.length ? `<ul class="list">${blocks.join('')}</ul>` : ''}
${taboo.length ? `<h3 style="margin-top:18px">같이 먹으면 안 되는 성분 ${taboo.length}가지</h3>
<ul class="list">${taboo.slice(0, 30).map(g => `<li class="dur"><b>${esc(g.ingr)}</b><small>${g.why ? esc(g.why) : ''}${g.items.length ? `<br>예: ${g.items.map(x => x.seq ? `<a href="/drug/${esc(x.seq)}">${esc(x.name)}</a>` : esc(x.name)).join(', ')}` : ''}</small></li>`).join('')}</ul>
${taboo.length > 30 ? `<p class="note">외 ${taboo.length - 30}가지가 더 있어요.</p>` : ''}` : ''}
<p class="note"><a href="/check">먹고 있는 다른 약과 같이 먹어도 되는지 확인하기 →</a></p>`;
}


// 제목 바로 아래 '먼저 확인하세요' — 새 정보를 만들지 않고 식약처 DUR·e약은요에 있는 것만 뽑아 짧게
const ALCO = /음주|알코올|알콜|(^|[^수])술[을과이에]|술\s*마시/;
function firstSentence(txt, re) {
  const parts = clean(txt).split(/(?<=[.。]|다\.|요\.)\s+/);
  const hit = parts.find(x => re.test(x));
  return hit ? hit.replace(/\s+/g, ' ').trim().slice(0, 160) : '';
}
function alertHtml({ dur, easy, dups, rx }) {
  const li = [];
  const rows = dur ? dur.rows : {};
  if (rows['임부금기']) li.push(['임신 중이면 먹지 마세요', '임신했거나 임신 가능성이 있으면 의사·약사와 먼저 상의하세요.']);
  if (rows['특정연령대금기']) { const t = [...new Set(rows['특정연령대금기'].map(durText).filter(Boolean))][0] || ''; li.push(['정해진 나이에서는 먹으면 안 돼요', t ? `식약처 안내: ${t.slice(0, 80)}` : '주로 어린이에게 해당해요. 나이 기준은 약사에게 확인하세요.']); }
  if (rows['노인주의']) li.push(['65세 이상은 주의가 필요해요', '부작용이 더 잘 생길 수 있어요. 약사에게 먼저 말씀하세요.']);
  if (easy) {
    const a = firstSentence([easy.ATPNWARNQESITM, easy.ATPNQESITM, easy.INTRCQESITM].filter(Boolean).join(' '), ALCO);
    if (a) li.push(['술을 마신다면 주의하세요', `식약처 안내: ${a}`]);
  }
  const taboo = rows['병용금기'] ? groupTaboo(rows['병용금기']).length : 0;
  if (taboo) li.push([`같이 먹으면 안 되는 성분 ${taboo}가지`, '다른 약을 먹고 있다면 아래 목록이나 ‘같이 먹어도 되나요?’에서 확인하세요.']);
  if (dups && dups.length && !rx) li.push(['다른 감기약·진통제와 겹치기 쉬워요', `${dups.join(', ')} 성분이 든 약을 함께 먹지 마세요.`]);
  if (!li.length) return '';
  return `<div class="box" role="note" style="background:var(--warnbg);border-left:6px solid var(--warn)"><b>먼저 확인하세요</b>
<ul style="margin:8px 0 0;padding-left:18px">${li.slice(0, 5).map(([h, t]) => `<li style="margin:4px 0"><b>${esc(h)}</b><br><small>${esc(t)}</small></li>`).join('')}</ul>
<p class="note" style="margin:8px 0 0">${rows && Object.keys(rows).length ? '<a href="#dur">자세한 주의사항 보기 ↓</a> · ' : ''}식약처 자료를 옮긴 안내예요. 걱정되면 약사에게 물어보세요.</p></div>`;
}

// 길면 4줄만 보이고 '더 보기'로 펼치는 항목. 경고(ATPNWARNQESITM)는 늘 펼쳐 둠
const FOLD = new Set(['ATPNQESITM', 'INTRCQESITM', 'SEQESITM']);
const FOLD_JS = `<script>document.querySelectorAll('[data-fold]').forEach((p,i)=>{p.classList.add('clamp');if(p.scrollHeight<=p.clientHeight+4){p.classList.remove('clamp');return}p.id=p.id||'fold'+i;const b=document.createElement('button');b.type='button';b.className='morebtn';b.setAttribute('aria-controls',p.id);const d=o=>{p.classList.toggle('clamp',!o);b.setAttribute('aria-expanded',o);b.textContent=o?'접기 ▴':'더 보기 ▾'};d(false);b.addEventListener('click',()=>d(p.classList.contains('clamp')));p.after(b)})</script>`;
// 약 이름 아래 작은 배지 (식약처 DUR에 등록된 것만)
function durBadges(dur) {
  const b = [['임부금기', '임부 금기'], ['노인주의', '노인 주의'], ['특정연령대금기', '연령 금기']].filter(([t]) => dur && dur.rows[t]);
  return `<p class="badges2" id="badges" aria-label="식약처 안전 정보"${b.length ? '' : ' hidden'}>${b.map(([, n]) => `<a href="#dur">${n}</a>`).join('')}</p>`;
}
// 공급 중단 보고 배지를 누르면 펼쳐지는 설명 (회수와 다르다는 점을 분명히)
const SHORT_INFO = `<div class="shortinfo" id="shortInfo" hidden><p>제약회사가 이 약을 더는 만들거나 들여오지 않겠다고 식약처에 알린 거예요. 약에 문제가 있다는 뜻은 아니에요(회수와 달라요). 약국에 남은 재고가 있을 수 있으니 먼저 물어보고, 계속 드셔야 하는 약이면 다음 진료 때 같은 성분 약으로 바꿀 수 있는지 의사·약사에게 물어보세요.</p><p><a href="/shortage">공급 중단 보고된 약 목록 보기</a> <span class="note">· 자료: 식품의약품안전처</span></p></div>`;

export default async function handler(req, res) {
  const seq = String(getQuery(req).seq || '').replace(/\D/g, '').slice(0, 12);
  if (!seq) return notFound(res, '품목코드가 없어요.');
  let d, easy = null, same = [], grp = null, sameTotal = 0, dur = null, recalls = [], str = [], partial = false, sameLate = false;
  let at = Date.now(), old = false, rcAt = null, rcOld = false;
  // 회수 목록: 6시간 안에 받은 게 있으면 그걸, 아니면 새로 받고, 실패하면 보관 자료로
  const recallOf = async wait => {
    const r = await Promise.race([recallKept().catch(() => null), new Promise(ok => setTimeout(() => ok(null), wait))]);
    const got = r || await recallBackup();
    if (!got) return null;
    rcAt = got.at; rcOld = !r || !!got.old;
    return got.v.filter(x => x.seq === seq);
  };
  try {
    // 허가정보: 새로 받고, 실패하면 마지막으로 성공한 자료로 (없음이 확실할 때만 null)
    const pm = await kept('permit:' + seq, async () => {
      const x = await findPermit(seq);
      if (!x && !(await upstreamOk())) throw new Error('허가정보 서버 응답 없음');
      return x ? trimPermit(x) : null;
    });
    d = pm.v; at = pm.at; old = pm.old;
    if (!d) {
      // 마스크·거즈 같은 의약외품은 허가정보에 없어서, 회수 이력이 있으면 회수 안내만 보여줌
      const list = await recallOf(Math.max(1000, Math.min(8000, timeLeft() - 1000)));
      if (list === null) return failPage(res, '회수 정보 서버 응답 없음'); // 모르는 채로 '없는 약'이라 하지 않음
      if (!list.length) return notFound(res, '이 품목코드의 약을 찾지 못했어요. 허가가 취소됐거나 주소가 잘못됐을 수 있어요.');
      const r0 = list[0];
      const body = `<nav class="crumb"><a href="/recall">회수·판매중지 약</a> › ${esc(r0.name)}</nav>
<h1>${esc(r0.name)}</h1><p class="sub">${esc(r0.entp)} · 의약외품 등 (의약품 허가정보에 없는 제품)</p>
<div class="box" style="background:var(--redbg);border-left:6px solid var(--red)"><b>⚠ 회수·판매중지된 제품이에요</b><p class="note" style="margin:6px 0 0;color:var(--ink)">${list.map(r => `${esc(r.date.replace(/(\d{4})(\d{2})(\d{2})/, '$1.$2.$3'))} · ${esc(r.reason || '사유 비공개')}${r.lot ? ` · <b>제조번호 ${esc(r.lot)}</b>` : ''}${r.useBy ? ` · 사용기한 ${esc(r.useBy)}` : ''}`).join('<br>')}<br>갖고 있는 제품의 제조번호가 같을 때만 해당돼요. 같다면 쓰지 말고 산 곳에 문의하세요.</p></div>
<p class="note">회수 정보 확인 ${ymdKst(rcAt)}</p>
<p><a class="btn" href="/recall">회수 목록 전체 보기</a></p>`;
      return sendHtml(res, 200, page({ title: `${r0.name} 회수·판매중지 정보 | 이 약, 어디 있지?`, desc: `${r0.name} 회수·판매중지 이유와 제조번호를 확인하세요.`, path: `/drug/${seq}`, body, noindex: true }), Date.now() - rcAt > 86400e3 ? OLD_CACHE : 21600);
    }
    const ing = ingredients(d);
    // 공공데이터가 느릴 때 한 항목 때문에 페이지 전체가 오래 걸리지 않게, 부가 정보는 8초까지만(페이지 남은 시간이 더 적으면 그만큼만) 기다림
    const wait = Math.max(500, Math.min(8000, timeLeft() - 1500));
    const LATE = Symbol('late');
    const within = p => Promise.race([p, new Promise(r => setTimeout(() => r(LATE), wait))]);
    const rcP = recallOf(wait); // 회수 목록도 함께 받기 시작
    const strP = materialOf(seq).catch(() => null);
    const [e, s, du, st] = (await Promise.all([
      isRx(d) ? null : call('easy', { itemSeq: seq, numOfRows: 1, type: 'json' }).catch(() => null),
      ing.length ? callAll('permit', { item_ingr_name: queryIngr(ing), type: 'json' }, 100, 5, 5)
        .then(async s => ({ total: s.total, looked: s.items.length, g: await groupSame(d, await strP, s.items, 4000) })).catch(() => null) : null,
      durFor(seq).catch(() => null),
      strP,
    ].map(within))).map(v => { if (v === LATE) { partial = true; return null; } return v; });
    const rc = await rcP;
    if (s === null && ing.length) sameLate = true;
    str = st || []; if (st === null) partial = true;
    dur = du; recalls = rc || [];
    if (!du || du.failed || rc === null || rcOld || (!isRx(d) && e === null)) partial = true;
    easy = e && e.items[0] || null;
    if (s) {
      grp = s.g; same = grp.same; sameTotal = s.total > s.looked ? s.total : 0;
    }
  } catch (e) {
    return failPage(res, e.message);
  }

  const name = dispName(d.ITEM_NAME), sname = shortName(name), ing = ingredients(d), rx = isRx(d);
  const img = imgOf(d) || imgOf({ ITEMIMAGE: easy && easy.ITEMIMAGE });
  const ingText = ing.map(x => koName(x) || x).join(', ');
  const efcy = easy ? clean(easy.EFCYQESITM) : '';
  const desc = `${sname}(${clean(d.ENTP_NAME)}, ${rx ? '전문' : '일반'}의약품) 성분 ${ingText || '정보 없음'}. ${efcy ? (efcy.length > 60 ? efcy.slice(0, 60).replace(/[,，][^,，]*$/, '') + ' 등에 써요. ' : efcy + ' ') : ''}${same.length ? `함량·제형까지 같은 약 ${same.length}개와 ` : '같은 성분 약과 '}먹는 법·주의사항, 지금 문 연 약국까지 확인하세요.`.slice(0, 155);
  const parts = [['효능', 'EFCYQESITM'], ['먹는 법', 'USEMETHODQESITM'], ['꼭 알아둘 경고', 'ATPNWARNQESITM'], ['주의사항', 'ATPNQESITM'], ['같이 먹으면 안 되는 것', 'INTRCQESITM'], ['부작용', 'SEQESITM'], ['보관법', 'DEPOSITMETHODQESITM']];
  const strTxt = str.slice(0, 4).map(x => `${x.name} ${x.amt}${x.unit}`).join(', ');
  const script = `안녕하세요, ${sname} 있나요?` + (ing.length && !rx ? ` 없으면 ${strTxt ? `같은 성분·같은 함량(${strTxt})` : `같은 성분(${ing.slice(0, 3).map(x => koName(x) || x).join(', ')})`} 제품이 있는지 알려 주세요.` : '');
  const dups = dupOf(ing), risks = travelRiskOf(ing);
  const today = ymdKst(at); // 보관 자료면 그 자료를 받은 날
  const others = grp ? grp.dose.length + grp.other.length : 0;
  const faq = [
    [`${sname}은(는) 처방전 없이 살 수 있나요?`, rx ? '아니요. 전문의약품이라 의사의 처방이 있어야 약국에서 받을 수 있어요.' : '네. 일반의약품이라 약국에서 처방전 없이 살 수 있어요. 먹기 전에 약사에게 먹는 법을 확인하세요.'],
    [`${sname}의 성분과 함량은?`, str.length ? `${str[0].per ? str[0].per + '에 ' : ''}${str.map(x => `${x.name} ${x.amt}${x.unit}`).join(', ')}이(가) 들어 있어요.` : (ing.length ? `${ing.map(x => koName(x) || x).join(', ')}이(가) 들어 있어요.` : '성분 정보가 없어요.')],
    [`${sname}과(와) 같은 성분 약은?`, same.length ? `성분·함량·제형이 같은 제품이 ${same.length}개 있어요(예: ${same.slice(0, 3).map(x => shortName(x.name)).join(', ')}). 바꿔 먹기 전에 약사에게 확인하세요.` : others ? `함량과 제형까지 같은 제품은 찾지 못했어요. 성분은 같지만 함량이나 제형이 다른 제품은 ${others}개 있어요. 바꿔 먹기 전에 약사에게 확인하세요.` : (sameLate ? '같은 성분 제품 목록을 불러오지 못했어요. 잠시 후 새로고침해 주세요.' : '성분 구성이 똑같은 다른 제품은 찾지 못했어요.')],
    ...(dups.length ? [[`${sname}을(를) 다른 감기약·진통제와 같이 먹어도 되나요?`, `${dups.join(', ')}은(는) 여러 감기약·진통제에 들어 있는 성분이에요. 다른 약과 함께 먹으면 같은 성분을 두 번 먹게 될 수 있으니, 성분이 겹치는지 먼저 확인하세요.`]] : []),
  ];
  const thumb = x => { const u = x.img; return `<span class="thumb">${u ? `<img src="${esc(u)}" alt="" loading="lazy" onerror="this.remove()">` : ''}</span>`; };

  const it = x => `<li><a class="it" href="/drug/${esc(x.seq)}">${thumb(x)}<span><b>${esc(x.name)}</b><small>${esc(x.entp)} · ${x.rx ? '전문' : '일반'}${x.form ? ' · ' + esc(x.form) : ''}${x.dose ? ' · ' + esc(x.dose) : ''}</small></span></a></li>`;
  const ul = l => `<ul class="list">${l.slice(0, 40).map(it).join('')}</ul>${l.length > 40 ? `<p class="note">${l.length}개 중 40개만 보여 드려요.</p>` : ''}`;
  const sameHtml = `<h2 id="same">같은 성분 제품</h2>` + (!grp ? `<p class="note">${sameLate ? '같은 성분 제품 목록을 불러오는 데 시간이 걸리고 있어요. 잠시 후 새로고침해 주세요.' : '성분 정보가 없어서 같은 성분 제품을 찾지 못했어요.'}</p>` : `
<h3>${SAME_TEXT.same(rx)} <small class="note">${same.length}개</small></h3>
${same.length ? `<p class="note" style="margin:6px 0 10px">${SAME_TEXT.sameNote(rx)}</p>${ul(same)}` : '<p class="note">함량과 제형까지 같은 제품은 찾지 못했어요.</p>'}
${grp.dose.length ? `<details class="fold"><summary>함량이 다른 제품 ${grp.dose.length}개<small>${SAME_TEXT.dose}</small></summary><p class="note" style="margin:0 0 10px">${SAME_TEXT.doseSub}</p>${ul(grp.dose)}</details>` : ''}
${grp.other.length ? `<details class="fold"><summary>제형이 다른 제품 ${grp.other.length}개<small>${SAME_TEXT.other}</small></summary>${ul(grp.other)}</details>` : ''}
${grp.inj ? `<p class="note">병원에서 쓰는 주사제 ${grp.inj}개</p>` : ''}
<p class="note">${sameTotal ? `이 성분이 든 제품이 ${sameTotal}개나 돼서 그중 일부 안에서 찾았어요. ` : ''}자료: 식약처 의약품 허가정보. 제형은 제품 이름을 보고 나눴어요.</p>`);
  const edi = [...new Set(String(d.EDI_CODE || '').split(/[,\s]+/).filter(Boolean))];
  const proHtml = `<details class="fold" id="pro"><summary>전문가용 정보</summary><dl class="pro">
${edi.length ? `<dt>보험코드</dt><dd>${edi.map(c => `<span style="display:inline-flex;align-items:center;margin:0 12px 6px 0">${esc(c)}<button class="btn" type="button" data-copy="${esc(c)}">복사</button></span>`).join('')}</dd>` : ''}
<dt>품목기준코드</dt><dd>${esc(seq)}</dd>
${d.ITEM_PERMIT_DATE ? `<dt>허가일</dt><dd>${esc(d.ITEM_PERMIT_DATE.replace(/(\d{4})(\d{2})(\d{2})/, '$1.$2.$3'))}</dd>` : ''}
<dt>구분</dt><dd>${rx ? '전문의약품' : '일반의약품'}</dd>
<dt>원문</dt><dd><a href="https://nedrug.mfds.go.kr/pbp/CCBBB01/getItemDetail?itemSeq=${esc(seq)}" target="_blank" rel="noopener">식약처 의약품안전나라에서 보기 ↗</a></dd>
</dl><p class="note" style="margin:12px 0 0">자료: 식품의약품안전처 의약품 허가정보</p></details>
<script>{document.getElementById('pro').addEventListener('click',async e=>{const b=e.target.closest('[data-copy]');if(!b)return;try{await navigator.clipboard.writeText(b.dataset.copy);b.textContent='복사했어요'}catch(_){b.textContent='복사가 안 돼요'}setTimeout(()=>b.textContent='복사',1800)});
fetch('/api/shortage?seq=${esc(seq)}').then(r=>r.json()).then(j=>{const r=j.ok&&j.items[0];if(!r)return;const p=document.getElementById('badges'),x=document.getElementById('shortInfo'),b=document.createElement('button'),t=r.kind+' 중단 보고 · '+r.date.replace(/(\\d{4})(\\d{2})(\\d{2})/,'$1.$2.$3');const d=o=>{x.hidden=!o;b.setAttribute('aria-expanded',o);b.textContent=t+(o?' ▴':' ▾')};b.type='button';b.className='short';b.setAttribute('aria-controls','shortInfo');b.onclick=()=>d(x.hidden);d(false);p.append(b);p.hidden=false}).catch(()=>{})}</script>`;

  const body = `
<nav class="crumb"><a href="/">약 검색</a> › ${esc(sname)}</nav>
<h1>${esc(name)}</h1>
${durBadges(dur)}${SHORT_INFO}
${old ? oldNote(at) : ''}
${recalls.length ? `<div class="box" style="background:var(--redbg);border-left:6px solid var(--red)"><b>⚠ 이 약은 회수·판매중지 목록에 있어요</b><p class="note" style="margin:6px 0 0;color:var(--ink)">${recalls.slice(0, 5).map(r => `${esc(r.date.replace(/(\d{4})(\d{2})(\d{2})/, '$1.$2.$3'))} · ${esc(r.reason || '사유 비공개')}${r.lot ? ` · <b>제조번호 ${esc(r.lot)}</b>` : ''}`).join('<br>')}<br>갖고 있는 약의 포장에 적힌 제조번호가 같을 때만 해당돼요. 같다면 먹지 말고 산 약국에 문의하세요. <a href="/recall">회수 목록 전체 보기</a></p></div>` : ''}
<p class="sub">${esc(clean(d.ENTP_NAME))} · <span class="tag ${rx ? 'rx' : 'otc'}">${rx ? '전문의약품' : '일반의약품'}</span>${d.PRDUCT_TYPE ? ' · ' + esc(clean(d.PRDUCT_TYPE).replace(/\[\d+\]/, '')) : ''}</p>
<nav class="jump" aria-label="바로가기">${same.length ? `<a class="hot" href="#same">같은 성분·함량 약 ${same.length}개 ↓</a>` : others ? '<a class="hot" href="#same">같은 성분 약 보기 ↓</a>' : ''}<a href="/?q=${encodeURIComponent(sname)}">지금 문 연 약국</a><a href="/check?seqs=${esc(seq)}">같이 먹어도 되나요?</a></nav>
${alertHtml({ dur, easy, dups, rx })}
${img ? `<a class="photo" href="${esc(img)}" target="_blank" rel="noopener"><img src="${esc(img)}" alt="${esc(sname)} 낱알 사진"></a><p class="cap">식약처 제공 낱알 사진 · 눌러서 크게 보기 · 포장이나 색은 실제와 다를 수 있어요</p>` : ''}

<h2>성분</h2>
${ing.length ? `<div class="chips">${ing.map(x => koName(x) ? `<a href="/ingredient/${encodeURIComponent(koName(x))}" style="background:var(--paper);border-radius:8px;padding:4px 10px;font-weight:500">${esc(showIngr(x))} →</a>` : `<span>${esc(showIngr(x))}</span>`).join('')}</div>` : '<p class="note">성분 정보가 없어요.</p>'}
${str.length ? `<div class="box" style="margin-top:10px"><b>${esc(str[0].per ? str[0].per + '에 든 양' : '들어 있는 양')}</b><ul style="margin:6px 0 0;padding-left:18px">${str.map(x => `<li>${esc(x.name)} <b>${esc(x.amt + x.unit)}</b></li>`).join('')}</ul></div>` : ''}
${risks.length ? `<div class="box" style="background:var(--redbg);border-left:6px solid var(--red)"><b>✈ 해외여행 주의</b><p class="note" style="margin:6px 0 0;color:var(--ink)">이 약의 <b>${esc(risks.join(', '))}</b> 성분은 일본 등 일부 나라에서 반입이 제한되거나 사전 허가가 필요해요. 여행 전에 <a href="${TRAVEL_NOTICE}" target="_blank" rel="noopener">외교부 재외공관 안내</a>와 가는 나라의 규정을 확인하세요.</p></div>` : ''}
${rx ? '<p class="box">전문의약품이라 처방전이 있어야 살 수 있어요. 처방전을 받았다면 약국에 이 약이 있는지 전화로 먼저 물어보세요.</p>' : ''}

<div class="box cta">
  <b>이 약, 지금 사러 가시나요?</b>
  <p class="note" style="margin:6px 0 10px">약국마다 갖춘 약이 달라요. 문 연 약국을 찾아 전화로 먼저 물어보세요.</p>
  <p style="margin:0 0 12px" id="askText">“${esc(script)}”</p>
  <p style="display:flex;gap:8px;flex-wrap:wrap;margin:0"><a class="btn red" href="/?q=${encodeURIComponent(sname)}">지금 문 연 약국 찾기</a><button class="btn" type="button" id="askCopy">물어볼 말 복사</button></p>
</div>
<p style="display:flex;gap:8px;flex-wrap:wrap;margin:14px 0"><button class="btn" type="button" id="boxBtn">★ 우리 집 약 상자에 넣기</button><button class="btn" type="button" id="shareBtn">가족에게 보내기</button><a class="btn" href="/check?seqs=${esc(seq)}">같이 먹어도 되나요?</a><a class="btn" href="/travel?seqs=${esc(seq)}">✈ 해외용 영문 약 카드</a></p>
<script>{const b=document.getElementById('boxBtn'),K='yak_mine',seq=${JSON.stringify(String(seq))},nm=${JSON.stringify(String(sname)).replace(/</g, "\\u003c")};
const get=()=>{try{return JSON.parse(localStorage.getItem(K))||[]}catch(e){return[]}};const on=()=>get().some(x=>x.seq===seq);
const draw=()=>{b.textContent=on()?'★ 약 상자에 있어요 (약 상자 열기)':'☆ 우리 집 약 상자에 넣기'};draw();
try{const V='yak_viewed';const v=(JSON.parse(localStorage.getItem(V))||[]).filter(x=>x.seq!==seq);v.unshift({seq,name:nm,at:Date.now()});localStorage.setItem(V,JSON.stringify(v.slice(0,10)))}catch(e){}
const cp=async(t,btn,ok)=>{try{await navigator.clipboard.writeText(t)}catch(e){const a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch(_){}a.remove()}const o=btn.textContent;btn.textContent=ok;setTimeout(()=>btn.textContent=o,1800)};
document.getElementById('askCopy').addEventListener('click',e=>cp(document.getElementById('askText').textContent.replace(/[“”]/g,''),e.currentTarget,'복사했어요 ✓'));
document.getElementById('shareBtn').addEventListener('click',async e=>{const d={title:document.title,text:nm+' — 성분·같은 성분 약·문 연 약국',url:location.href.split('#')[0]};if(navigator.share){try{await navigator.share(d);return}catch(_){return}}cp(d.text+' '+d.url,e.currentTarget,'링크를 복사했어요 ✓')});
b.addEventListener('click',()=>{if(on()){location.href='/mybox';return}const a=get();a.unshift({seq,name:nm,who:'나',at:Date.now()});try{localStorage.setItem(K,JSON.stringify(a.slice(0,80)))}catch(e){}draw();if(window.yakValue)setTimeout(window.yakValue,800)});
try{if((JSON.parse(localStorage.getItem('yak_viewed'))||[]).length>=3&&window.yakValue)setTimeout(window.yakValue,6000)}catch(e){}}</script>

${easy ? `<h2>효능과 먹는 법</h2>` + parts.filter(([, k]) => clean(easy[k])).map(([t, k]) => `<section class="sec"><h3>${t}</h3><p${FOLD.has(k) ? ' data-fold' : ''}>${esc(clean(easy[k]))}</p></section>`).join('<br>') + FOLD_JS : ''}

${durHtml(dur)}

${sameHtml}
<h2>자주 묻는 질문</h2>
${faq.map(([q, a]) => `<details class="sec" style="margin-bottom:8px"><summary><b>${esc(q)}</b></summary><p style="margin:8px 0 0">${esc(a)}</p></details>`).join('')}
<p class="note" style="margin-top:24px">자료: 식품의약품안전처 의약품 허가정보·의약품개요정보(e약은요)·DUR · 정보 확인 ${today} · ${rcAt ? `회수 정보 확인 ${ymdKst(rcAt)}` : '회수 정보를 불러오지 못했어요'} · 이 페이지는 정보 안내이며 진료·복약지도를 대신하지 않아요.</p>
${proHtml}`;

  const jsonld = {
    '@context': 'https://schema.org', '@type': 'Drug', name, url: `https://yakfind.vercel.app/drug/${seq}`,
    ...(img ? { image: img } : {}),
    activeIngredient: ing.join(', '),
    manufacturer: { '@type': 'Organization', name: clean(d.ENTP_NAME) },
    prescriptionStatus: rx ? 'https://schema.org/PrescriptionOnly' : 'https://schema.org/OTC',
    ...(efcy ? { description: efcy.slice(0, 300) } : {}),
  };
  const faqLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
  if (str.length) jsonld.activeIngredient = str.map(x => `${x.name} ${x.amt}${x.unit}`).join(', ');
  // 함량을 아직 다 확인하지 못했으면(grp.more) 하루 뒤 다시 만들어 이어서 확인
  sendHtml(res, 200, page({ title: `${sname} 성분·효능·같은 성분 약 | 이 약, 어디 있지?`, desc, path: `/drug/${seq}`, body, related: ing.map(x => koName(x) || x), jsonld: sameLate ? [jsonld] : [jsonld, faqLd], image: img || undefined }), old || partial ? OLD_CACHE : grp && grp.more ? 86400 : 2592000);
}
