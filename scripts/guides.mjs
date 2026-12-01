// /guide 목록과 글 페이지를 만들어요 (node scripts/build.mjs 로 함께 실행)
import fs from 'node:fs';
import { page, esc, crumbLd, itemListLd } from '../lib/_lib.js';
import { GUIDES } from '../lib/_guides.js';

const SITE = 'https://yakfind.vercel.app';
const ymd = d => d.replace(/^(\d{4})-(\d{2})-(\d{2})$/, '$1년 $2월 $3일').replace(/ 0/g, ' ');
const out = (p, html) => fs.writeFileSync(new URL('../' + p, import.meta.url), html);
const CSS = `<style>.art h2{margin-top:28px}.art p,.art li{line-height:1.75}.art ul,.art ol{padding-left:22px}.meta{font-size:14px;color:var(--mute);margin:8px 0 0}
.tools{display:flex;gap:8px;flex-wrap:wrap;margin:16px 0}.tbl{overflow-x:auto}.tbl table{border-collapse:collapse;width:100%;min-width:480px;font-size:15px}.tbl th,.tbl td{border:1px solid var(--line);padding:8px 10px;text-align:left;vertical-align:top}.tbl th{background:var(--paper)}
.glist{list-style:none;padding:0;margin:0;display:grid;gap:10px}.glist a{display:block;border:1px solid var(--line);border-radius:14px;padding:14px 16px;text-decoration:none}.glist b{display:block;font-size:17px}.glist small{color:var(--mute)}</style>`;

for (const g of GUIDES) {
  const path = '/guide/' + g.slug;
  const others = GUIDES.filter(x => x.slug !== g.slug);
  const body = `${CSS}
<nav class="crumb"><a href="/">약 검색</a> › <a href="/guide">가이드</a> › ${esc(g.h1)}</nav>
<article class="art">
<h1>${esc(g.h1)}</h1>
<p class="meta">처음 쓴 날 ${ymd(g.date)} · 마지막 확인 ${ymd(g.updated)} · 공식 자료 ${g.sources.length}곳 참고</p>
<p class="sub" style="font-size:17px;margin-top:12px">${g.lead}</p>
<div class="tools">${g.tools.map(([t, h], i) => `<a class="btn${i === 0 ? ' red' : ''}" href="${esc(h)}">${esc(t)}</a>`).join('')}</div>
${g.body}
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
      mainEntityOfPage: SITE + path, image: SITE + '/og.png', author: { '@type': 'Organization', name: '이 약, 어디 있지?', url: SITE + '/' },
      publisher: { '@type': 'Organization', name: '이 약, 어디 있지?', url: SITE + '/' }, citation: g.sources.map(([name, url]) => ({ '@type': 'CreativeWork', name, url })) },
    crumbLd([['홈', '/'], ['가이드', '/guide'], [g.h1, path]]),
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: g.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ];
  out(`guide/${g.slug}.html`, page({ title: `${g.title} | 이 약, 어디 있지?`, desc: g.desc, path, body, jsonld, type: 'article' }));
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
