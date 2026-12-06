// /guide 목록과 글 페이지를 만들어요 (node scripts/build.mjs 로 함께 실행)
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { page, esc, crumbLd, itemListLd } from '../lib/_lib.js';
import { GUIDES } from '../lib/_guides.js';

const SITE = 'https://yakfind.vercel.app';
// ── 이미지: 직접 그린 SVG만 써요(저작권 걱정 없음) ──
// 1) 공유 미리보기 이미지(1200×630): 글 제목으로 자동 생성 → guide/og/<slug>.png
// 2) 본문 그림: 글 데이터의 figs 에 SVG를 넣고, 본문에 {{fig:이름}} 으로 자리 지정
const xmlEsc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function wrap(t, n) { const out = []; let line = ''; for (const w of t.split(' ')) { if ((line + ' ' + w).trim().length > n && line) { out.push(line); line = w; } else line = (line + ' ' + w).trim(); } if (line) out.push(line); return out; }
function ogImage(g) {
  const lines = wrap(g.h1, 15).slice(0, 3);
  const sub = wrap(g.ogSub || '', 30).slice(0, 1);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="#fff8f2"/><rect width="1200" height="18" fill="#d1291f"/>
<rect x="70" y="70" width="96" height="96" rx="22" fill="#d1291f"/><text x="118" y="140" font-family="Noto Sans CJK KR" font-weight="900" font-size="62" fill="#fff" text-anchor="middle">약</text>
<text x="190" y="135" font-family="Noto Sans CJK KR" font-weight="700" font-size="40" fill="#5b3a2e">이 약, 어디 있지? · 가이드</text>
${lines.map((l, i) => `<text x="70" y="${270 + i * 92}" font-family="Noto Sans CJK KR" font-weight="900" font-size="74" fill="#1f1512">${xmlEsc(l)}</text>`).join('')}
${sub.map(l => `<text x="70" y="${270 + lines.length * 92 + 20}" font-family="Noto Sans CJK KR" font-weight="500" font-size="36" fill="#7a5a4c">${xmlEsc(l)}</text>`).join('')}
<text x="70" y="585" font-family="Noto Sans CJK KR" font-weight="500" font-size="30" fill="#7a5a4c">공식 자료로 확인 · 마지막 확인 ${g.updated.replace(/-/g, '.')}</text>
<text x="1130" y="585" font-family="Noto Sans CJK KR" font-weight="700" font-size="30" fill="#d1291f" text-anchor="end">yakfind.vercel.app</text></svg>`;
  fs.mkdirSync(new URL('../guide/og/', import.meta.url), { recursive: true });
  const svgPath = new URL(`../guide/og/${g.slug}.svg`, import.meta.url).pathname, pngPath = svgPath.replace(/\.svg$/, '.png');
  fs.writeFileSync(svgPath, svg);
  try { execFileSync('rsvg-convert', ['-w', '1200', '-h', '630', '-o', pngPath, svgPath]); fs.unlinkSync(svgPath); return SITE + `/guide/og/${g.slug}.png`; }
  catch (e) { console.log('  (rsvg-convert 없음: 공유 이미지 건너뜀)'); fs.unlinkSync(svgPath); return undefined; }
}
const figHtml = f => `<figure class="fig"><div role="img" aria-label="${esc(f.alt)}">${f.svg}</div>${f.cap ? `<figcaption>${esc(f.cap)}</figcaption>` : ''}</figure>`;
const withFigs = g => g.body.replace(/\{\{fig:([\w-]+)\}\}/g, (_, k) => g.figs && g.figs[k] ? figHtml(g.figs[k]) : '');

const ymd = d => d.replace(/^(\d{4})-(\d{2})-(\d{2})$/, '$1년 $2월 $3일').replace(/ 0/g, ' ');
const out = (p, html) => fs.writeFileSync(new URL('../' + p, import.meta.url), html);
const CSS = `<style>.art h2{margin-top:28px}.art p,.art li{line-height:1.75}.art ul,.art ol{padding-left:22px}.meta{font-size:14px;color:var(--mute);margin:8px 0 0}
.tools{display:flex;gap:8px;flex-wrap:wrap;margin:16px 0}.tbl{overflow-x:auto}.tbl table{border-collapse:collapse;width:100%;min-width:480px;font-size:15px}.tbl th,.tbl td{border:1px solid var(--line);padding:8px 10px;text-align:left;vertical-align:top}.tbl th{background:var(--paper)}
.glist{list-style:none;padding:0;margin:0;display:grid;gap:10px}.glist a{display:block;border:1px solid var(--line);border-radius:14px;padding:14px 16px;text-decoration:none}.glist b{display:block;font-size:17px}.glist small{color:var(--mute)}
.fig{margin:20px 0;padding:14px;border:1px solid var(--line);border-radius:16px;background:var(--paper)}.fig svg{display:block;width:100%;height:auto;color:var(--ink)}.fig figcaption{font-size:14px;color:var(--mute);margin-top:8px;text-align:center}
@media(max-width:600px){.fig>div{overflow-x:auto;-webkit-overflow-scrolling:touch}.fig svg{min-width:640px}.fig figcaption::before{content:'← 그림을 옆으로 밀어서 보세요 · ';font-weight:700}}</style>`;

for (const g of GUIDES) {
  const path = '/guide/' + g.slug;
  const others = GUIDES.filter(x => x.slug !== g.slug);
  const og = ogImage(g);
  const body = `${CSS}
<nav class="crumb"><a href="/">약 검색</a> › <a href="/guide">가이드</a> › ${esc(g.h1)}</nav>
<article class="art">
<h1>${esc(g.h1)}</h1>
<p class="meta">처음 쓴 날 ${ymd(g.date)} · 마지막 확인 ${ymd(g.updated)} · 공식 자료 ${g.sources.length}곳 참고 · <a href="/about">작성 기준</a></p>
<p class="sub" style="font-size:17px;margin-top:12px">${g.lead}</p>
<div class="tools">${g.tools.map(([t, h], i) => `<a class="btn${i === 0 ? ' red' : ''}" href="${esc(h)}">${esc(t)}</a>`).join('')}</div>
${withFigs(g)}
<h2>자주 묻는 질문</h2>
${g.faq.map(([q, a]) => `<details class="sec" style="margin-bottom:8px"><summary><b>${esc(q)}</b></summary><p style="margin:8px 0 0">${esc(a)}</p></details>`).join('')}
<h2>출처</h2>
<ul class="note">${g.sources.map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join('')}</ul>
<p class="note">이 글은 공공기관 자료와 공식 안내를 정리한 정보예요. 진료나 복약 지도를 대신하지 않아요. 나이·질환·먹는 약에 따라 다를 수 있으니 의사·약사의 안내를 먼저 따르세요. 틀린 내용은 아래 ‘정보가 틀려요’로 알려 주세요.</p>
</article>
<div class="box cta"><b>지금 필요한 걸 바로 찾기</b><div class="tools" style="margin-bottom:0">${g.tools.map(([t, h]) => `<a class="btn" href="${esc(h)}">${esc(t)}</a>`).join('')}</div></div>
${others.length ? `<h2>다른 가이드</h2><ul class="glist">${others.map(x => `<li><a href="/guide/${x.slug}"><b>${esc(x.h1)}</b><small>${esc(x.desc.slice(0, 70))}…</small></a></li>`).join('')}</ul>` : ''}`;
  const jsonld = [
    { '@context': 'https://schema.org', '@type': 'Article', headline: g.title.slice(0, 110), description: g.desc, datePublished: g.date, dateModified: g.updated, inLanguage: 'ko-KR',
      mainEntityOfPage: SITE + path, image: og || SITE + '/og.png', author: { '@type': 'Organization', name: '이 약, 어디 있지?', url: SITE + '/' },
      publisher: { '@type': 'Organization', name: '이 약, 어디 있지?', url: SITE + '/' }, citation: g.sources.map(([name, url]) => ({ '@type': 'CreativeWork', name, url })) },
    crumbLd([['홈', '/'], ['가이드', '/guide'], [g.h1, path]]),
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: g.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ];
  out(`guide/${g.slug}.html`, page({ title: `${g.title} | 이 약, 어디 있지?`, desc: g.desc, path, body, jsonld, type: 'article', image: og }));
  console.log('ok guide/' + g.slug);
}

const idx = `${CSS}
<nav class="crumb"><a href="/">약 검색</a> › 가이드</nav>
<h1>약·병원 가이드</h1>
<p class="sub">밤·휴일에 약국과 병원을 찾을 때, 약을 같이 먹어도 되는지 헷갈릴 때 필요한 내용을 공식 자료로 정리했어요. 글마다 출처와 마지막 확인 날짜를 적어 두었어요.</p>
<ul class="glist" style="margin-top:18px">${GUIDES.map(x => `<li><a href="/guide/${x.slug}"><b>${esc(x.h1)}</b><small>${esc(x.desc)}</small><br><small>마지막 확인 ${ymd(x.updated)}</small></a></li>`).join('')}</ul>`;
out('guide/index.html', page({ title: '약·병원 가이드 — 공휴일 약국, 아이 응급실, 감기약 성분 겹침 | 이 약, 어디 있지?', desc: '공휴일 문 여는 약국 찾는 법, 밤에 아이 아플 때 응급실과 달빛어린이병원 고르는 법, 감기약 성분 겹침까지 공식 자료로 정리한 가이드예요.', path: '/guide', body: idx,
  jsonld: [itemListLd('약·병원 가이드', GUIDES.map(x => ({ name: x.h1, url: SITE + '/guide/' + x.slug }))), crumbLd([['홈', '/'], ['가이드', '/guide']])] }));
console.log('ok guide/index');

// 홈 화면 '최신 가이드' 칸 (index.html 의 <!--guides:start-->…<!--guides:end--> 사이를 새로 씀)
{
  const f = new URL('../index.html', import.meta.url);
  const home = fs.readFileSync(f, 'utf8');
  const latest = [...GUIDES].sort((a, b) => (b.date + b.updated).localeCompare(a.date + a.updated)).slice(0, 4);
  const block = `<!--guides:start--><section aria-labelledby="h-guide" style="margin-top:28px"><h2 id="h-guide">최신 가이드 <small><a href="/guide" style="display:inline-block;padding:10px 4px">전체 보기 →</a></small></h2>
<ul style="list-style:none;padding:0;margin:0;display:grid;gap:10px">${latest.map(g => `<li><a href="/guide/${g.slug}" style="display:block;border:1px solid var(--line);border-radius:14px;padding:12px 14px;text-decoration:none"><b style="display:block">${esc(g.h1)}</b><small style="color:var(--mute)">${esc(g.desc.slice(0, 60))}…</small></a></li>`).join('')}</ul></section><!--guides:end-->`;
  const next = home.replace(/<!--guides:start-->[\s\S]*?<!--guides:end-->/, block);
  if (next !== home) { fs.writeFileSync(f, next); console.log('ok index.html 최신 가이드'); }
}
