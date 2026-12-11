// /guide 가이드 글 — 공식 자료(보건복지부·식약처·대한약사회 등)로 확인한 내용만.
// 새 글을 넣을 땐 맨 위에 추가하고 date(처음 올린 날)·updated(마지막 확인한 날)를 적어요.
// 사이트맵·RSS·가이드 목록이 이 목록을 그대로 씁니다.

export const GUIDES = [
{
  slug: 'painkiller-types',
  title: '진통제 종류와 성분 차이 — 아세트아미노펜·이부프로펜·나프록센·아스피린, 누가 무엇을 조심할까',
  h1: '진통제 종류, 성분마다 무엇이 다를까요',
  desc: '약국 진통제는 열과 통증만 내리는 아세트아미노펜, 염증까지 가라앉히는 이부프로펜·덱시부프로펜·나프록센·아스피린으로 나뉘어요. 빈속 복용, 임신 주수별 주의(식약처 2025 안내), 15세 미만이 피해야 할 성분, 소염진통제끼리 겹치지 않기, 밤에 편의점에서 살 수 있는 성분까지 공식 자료로 정리했어요.',
  ogSub: '열·통증만 내리는 약 · 염증까지 가라앉히는 약',
  on: ['/symptom/두통', '/symptom/생리통', '/symptom/근육통', '/ingredient/나프록센', '/ingredient/덱시부프로펜', '/convenience'], ingr: ['나프록센', '나프록센나트륨', '덱시부프로펜', '아스피린', '이소프로필안티피린'],
  date: '2026-12-11', updated: '2026-12-11',
  lead: '두통약·몸살약·생리통약, 상자 이름은 수십 가지지만 안에 든 진통 성분은 몇 가지로 추려져요. 성분을 알면 <b>“내 상황에 피해야 할 약”</b>이 먼저 보여요. 식약처 허가 문구와 안전성 안내, 정책브리핑, 약사 인터뷰를 다룬 보도로 확인한 내용만 모았어요. 처방받은 진통제는 이 글이 아니라 처방한 의사·약사 안내를 따르세요.',
  tools: [['같이 먹어도 되나요? (성분 겹침 확인)', '/check'], ['나프록센 들어간 약', '/ingredient/나프록센'], ['두통에 쓰는 약 보기', '/symptom/두통'], ['편의점 상비약 보기', '/convenience']],
  body: `
<div class="box"><b>한눈에 요약</b>
<ul style="margin:8px 0 0;padding-left:18px">
<li><b>아세트아미노펜</b>은 열과 통증을 내리지만 염증을 가라앉히는 힘은 없어요. 빈속에도 먹을 수 있고, 성인은 하루 <b>4,000mg</b>을 넘기지 않아요.</li>
<li><b>이부프로펜·덱시부프로펜·나프록센·아스피린</b>은 염증까지 줄이는 소염진통제예요. 위장 부담이 있어 식사 직후에 먹는 게 좋다고 안내돼요.</li>
<li>임신 중이면 소염진통제는 <b>20~30주 최소량·최단기간, 30주 이후엔 쓰지 않는 것</b>이 좋다는 게 식약처 안내예요.</li>
<li><b>15세 미만</b>은 이소프로필안티피린 든 진통제를 쓰지 않고, 아스피린도 수두·독감 때는 부득이한 경우에만 신중히 써요.</li>
</ul></div>

<h2>진통제는 두 집안으로 나뉘어요</h2>
<p>약국 선반의 먹는 진통제는 성분으로 보면 크게 두 갈래예요. 한쪽은 <b>아세트아미노펜</b> 하나로 이뤄진 해열진통제 집안이고, 다른 쪽은 <b>비스테로이드성 소염진통제(NSAID)</b> 집안이에요. 이부프로펜, 덱시부프로펜, 나프록센, 아스피린이 여기 들어가요.</p>
<p>두 집안의 가장 큰 차이는 <b>염증</b>이에요. 약사들은 아세트아미노펜을 “염증을 가라앉히는 효과는 없는 대신 위에 부담이 적은 약”으로 설명해요. 그래서 빈속에도 먹을 수 있다고 안내돼요. 반대로 소염진통제는 붓고 열감 있는 통증(삔 곳, 치통, 생리통 등)에 쓰임이 넓지만, 위 점막을 자극해 <b>위장 장애나 위출혈</b>이 대표적인 부작용으로 꼽혀요. 식사 직후에 먹으라고 하는 이유예요.</p>

{{fig:matrix}}

<h2>이름은 비슷해도 성격이 달라요</h2>
<dl>
<dt><b><a href="/ingredient/이부프로펜">이부프로펜</a></b></dt>
<dd>소염진통제 가운데 가장 흔히 보이는 성분이에요. 약사 인터뷰 기사들은 먹은 뒤 30분~1시간 안에 효과가 나고 4~6시간쯤 간다고 설명해요. 어린이용 시럽도 있지만, 아이에게 줄 때는 제품 설명서의 나이·체중별 표를 따르세요.</dd>
<dt><b><a href="/ingredient/덱시부프로펜">덱시부프로펜</a></b></dt>
<dd>이부프로펜에서 실제로 작용하는 부분(S-이부프로펜)만 골라낸 성분이에요. 그래서 이부프로펜보다 <b>적은 양</b>으로 비슷한 효과를 낸다고 설명돼요. 이름이 달라도 같은 집안이니 이부프로펜과 함께 먹으면 안 돼요(<a href="/guide/maxibufen">맥시부펜 글</a> 참고).</dd>
<dt><b><a href="/ingredient/나프록센">나프록센</a></b></dt>
<dd>한 번 먹으면 효과가 <b>비교적 오래 가는</b> 성분으로 소개돼요. 약사 해설에서는 반감기가 12~15시간이라 하루 2회 정도로도 쓸 수 있다고 해요. 정확한 간격과 하루 최대량은 제품마다 다르니 설명서를 확인하세요.</dd>
<dt><b><a href="/ingredient/아스피린">아스피린</a></b></dt>
<dd>통증·열을 내리는 용도 외에, 낮은 용량은 의사 처방으로 혈전 예방에 쓰이기도 해요. 진통 목적으로 먹을 땐 위장 부담 때문에 다른 성분을 고르는 경우가 많다고 약사들은 말해요. 허가 문구에는 매일 세 잔 이상 술을 마시는 사람은 먼저 의사·약사와 상의하라는 경고가 있어요.</dd>
</dl>
<p>이 밖에 상자 성분표에서 <b>카페인</b>이나 <b>이소프로필안티피린</b>을 보게 될 수 있어요. 진통 성분과 섞은 복합제에 들어가는 경우예요. 이 사이트가 2026년 12월 2일 식약처 허가 자료로 센 결과, 아세트아미노펜이 든 약 925개 이상 중 <b>792개가 복합제</b>였어요. 진통제를 고를 땐 상자 이름보다 성분표가 먼저예요.</p>

<h2>누가 먹느냐에 따라 먼저 멈춰야 할 약이 달라요</h2>
<h3>임신 중인 분</h3>
<p>식약처는 2020년 10월 안전성 서한으로 소염진통제를 임신 20주 이후 쓰지 않도록 권고했고, 2023년에는 허가사항을 바꿔 <b>20~30주에는 최소 용량을 최단기간만, 30주 이후에는 사용을 피하도록</b> 했어요. 태아 신장에 영향을 줘 <b>양수가 줄어들 수</b> 있기 때문이에요. 2025년 10월 식약처가 낸 임신부 의약품 안내도 같은 내용이고, 열이나 통증이 있을 때 아세트아미노펜은 필요하면 먹을 수 있되 하루 4,000mg을 넘지 않도록 했어요. 다만 식약처는 임신 중엔 <b>직접 진통제를 고르지 말고 의사·약사와 상담</b>하라고 권해요.</p>

{{fig:pregnancy}}

<p class="note">의사가 임신 관련 이유로 처방한 저용량 아스피린은 이 권고에서 따로 다뤄져요. 처방약은 임의로 끊지 말고 처방한 의사와 상의하세요.</p>

<h3>15세 미만 어린이·청소년</h3>
<p><b>이소프로필안티피린</b>이 든 진통제는 15세 미만에게 쓰지 않아요. 2009년 식약청이 이 성분 제제의 15세 미만 사용 제한과 2~3일 단기 사용을 권고했고, 2011년 연령 금기 성분으로 정해졌어요. <b>아스피린</b>은 허가 문구에 만 15세 미만 수두·인플루엔자 환자에게는 부득이한 경우에만 신중히 쓰라고 적혀 있어요. 라이증후군과의 관련성이 보고됐기 때문이에요. 아이 열·통증이라면 <a href="/fever">아이 해열제 간격 안내</a>를 함께 보세요.</p>

<h3>위가 약하거나 술을 자주 마시는 분</h3>
<p>소염진통제는 위장 부작용이 대표적이라, 속쓰림이나 위궤양을 겪은 적이 있다면 약사에게 먼저 말하세요. 아세트아미노펜은 위에는 부담이 적지만 술과 만나면 간이 문제가 돼요. 술 마신 날의 진통제 고르기는 <a href="/guide/hangover-painkiller">숙취 두통약 글</a>에 따로 정리했어요.</p>

<h3>지병이 있거나 처방약을 먹는 분</h3>
<p>고혈압·신장 질환·심장 질환이 있거나 혈액을 묽게 하는 약을 먹고 있다면 진통제도 상의가 필요해요. 약국에서 “무슨 약을 먹고 있다”고 먼저 알려 주세요.</p>

<h2>소염진통제끼리는 겹쳐 먹지 않아요</h2>
<p>“이부프로펜이 안 들으니 나프록센을 하나 더” 같은 조합은 같은 집안 약을 두 번 먹는 셈이라 위장 부작용과 과다 복용 위험이 커진다고 약사들은 경고해요. 두통약을 먹은 뒤 종합감기약이나 생리통약을 또 먹을 때도 마찬가지예요. 두 약의 성분이 겹치는지는 <a href="/check">같이 먹어도 되나요?</a>에 약 이름을 넣으면 바로 확인할 수 있어요.</p>

<h2>밤에 편의점에서 살 수 있는 건 두 성분뿐</h2>
<p>이 사이트의 <a href="/convenience">편의점 상비약</a> 목록을 보면(2026년 12월 11일 확인), 편의점에서 파는 해열진통제는 <b>타이레놀정 500mg</b>, <b>어린이타이레놀현탁액</b>(이상 아세트아미노펜), <b>어린이부루펜시럽</b>(이부프로펜) 세 가지예요. 성인용 소염진통제, 나프록센, 아스피린은 편의점에 없어요. 밤에 이런 성분이 필요하면 <a href="/">지금 문 연 약국</a>이나 <a href="/guide/public-night-pharmacy">공공심야약국</a>을 찾아보세요.</p>

<h2>진통제로 버티지 말아야 할 때</h2>
<p>평소와 전혀 다른 심한 두통, 열이 사흘 넘게 이어질 때, 진통제를 먹은 뒤 피를 토하거나 검은 변을 볼 때는 약을 바꾸지 말고 진료를 받으세요. 밤이나 휴일이면 <a href="/clinic">지금 문 연 병원</a>이나 <a href="/er">가까운 응급실</a>을 찾으세요. 약을 먹은 뒤 <b>숨쉬기 힘들거나 얼굴·목이 붓거나 의식이 흐려지면</b> 바로 <a href="tel:119">119</a>에 전화하세요.</p>`,
  figs: {
    matrix: { alt: '먹는 진통제 다섯 성분을 비교한 표 그림. 아세트아미노펜: 해열진통제, 염증 줄이는 효과 없음, 빈속 복용 가능, 편의점에서 정제와 어린이 시럽 판매, 먼저 살필 점은 간과 술. 이부프로펜: 소염진통제, 염증 줄임, 식사 직후 권장, 편의점에는 어린이 시럽만, 먼저 살필 점은 위장. 덱시부프로펜: 소염진통제, 염증 줄임, 식사 직후 권장, 편의점 없음, 위장. 나프록센: 소염진통제, 염증 줄임, 식사 직후 권장, 편의점 없음, 위장과 효과가 오래 감. 아스피린: 소염진통제, 염증 줄임, 식사 직후 권장, 편의점 없음, 15세 미만 수두·독감 주의.', cap: '같은 ‘진통제’라도 성분마다 먼저 살필 점이 달라요. 직접 그린 그림 · 식약처 허가 문구·약사 해설 보도·이 사이트 편의점 상비약 목록(2026.12.11) 기준',
      svg: `<svg viewBox="0 0 720 396" xmlns="http://www.w3.org/2000/svg" font-family="inherit">
<text x="360" y="30" text-anchor="middle" font-size="19" font-weight="800" fill="currentColor">먹는 진통제 5가지, 이렇게 달라요</text>
<g font-size="14" font-weight="800" fill="currentColor" text-anchor="middle" opacity=".75">
<text x="85" y="72">성분</text><text x="225" y="72">갈래</text><text x="330" y="72">염증 줄임</text><text x="425" y="72">빈속에</text><text x="535" y="72">편의점</text><text x="650" y="72">먼저 살필 점</text>
</g>
<line x1="15" y1="84" x2="705" y2="84" stroke="currentColor" stroke-opacity=".5" stroke-width="2"/>
<rect x="15" y="88" width="690" height="50" rx="10" fill="#d1291f" fill-opacity=".08"/>
<g font-size="15" fill="currentColor" text-anchor="middle">
<text x="85" y="119" font-weight="800" fill="#d1291f">아세트아미노펜</text><text x="225" y="119">해열진통제</text><text x="330" y="119" opacity=".6">없음</text><text x="425" y="119">가능</text><text x="535" y="119">정제·어린이 시럽</text><text x="650" y="119" font-weight="800">간 · 술</text>
</g>
<line x1="15" y1="142" x2="705" y2="142" stroke="currentColor" stroke-opacity=".25"/>
<rect x="160" y="150" width="545" height="210" rx="12" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-dasharray="6 5"/>
<g font-size="15" fill="currentColor" text-anchor="middle">
<text x="85" y="180" font-weight="800">이부프로펜</text><text x="225" y="180">소염진통제</text><circle cx="330" cy="175" r="7" fill="currentColor"/><text x="425" y="180">식사 직후</text><text x="535" y="180">어린이 시럽만</text><text x="650" y="180" font-weight="800">위장</text>
<text x="85" y="230" font-weight="800">덱시부프로펜</text><text x="225" y="230">소염진통제</text><circle cx="330" cy="225" r="7" fill="currentColor"/><text x="425" y="230">식사 직후</text><text x="535" y="230" opacity=".6">없음</text><text x="650" y="230" font-weight="800">위장</text>
<text x="85" y="280" font-weight="800">나프록센</text><text x="225" y="280">소염진통제</text><circle cx="330" cy="275" r="7" fill="currentColor"/><text x="425" y="280">식사 직후</text><text x="535" y="280" opacity=".6">없음</text><text x="650" y="280" font-weight="800">위장 · 오래 감</text>
<text x="85" y="330" font-weight="800">아스피린</text><text x="225" y="330">소염진통제</text><circle cx="330" cy="325" r="7" fill="currentColor"/><text x="425" y="330">식사 직후</text><text x="535" y="330" opacity=".6">없음</text><text x="650" y="330" font-weight="800" fill="#d1291f">15세 미만</text>
</g>
<g stroke="currentColor" stroke-opacity=".15"><line x1="15" y1="200" x2="705" y2="200"/><line x1="15" y1="250" x2="705" y2="250"/><line x1="15" y1="300" x2="705" y2="300"/></g>
<text x="432" y="386" text-anchor="middle" font-size="13" fill="currentColor" opacity=".75">점선 안은 모두 같은 집안(소염진통제) — 서로 겹쳐 먹지 않아요</text>
</svg>` },
    pregnancy: { alt: '임신 주수에 따른 소염진통제 사용 안내를 막대로 나타낸 그림. 0주부터 20주까지: 진통제가 필요하면 먼저 의사·약사와 상담. 20주부터 30주까지: 이부프로펜·나프록센 같은 소염진통제는 최소량을 최단기간만. 30주 이후: 소염진통제는 쓰지 않는 것이 좋음. 아래: 아세트아미노펜은 필요할 때 먹을 수 있지만 하루 4,000mg을 넘지 않음. 의사가 처방한 저용량 아스피린은 처방한 의사와 상의.', cap: '임신 중에는 진통제를 직접 고르기보다 의사·약사와 상의가 먼저예요. 직접 그린 그림 · 식약처 안전성 서한(2020)·허가사항 변경(2023)·임신부 의약품 안내(2025) 기준',
      svg: `<svg viewBox="0 0 720 330" xmlns="http://www.w3.org/2000/svg" font-family="inherit">
<text x="360" y="30" text-anchor="middle" font-size="19" font-weight="800" fill="currentColor">임신 주수별 소염진통제(이부프로펜·나프록센 등)</text>
<rect x="40" y="80" width="320" height="44" rx="10" fill="currentColor" fill-opacity=".08" stroke="currentColor" stroke-opacity=".4"/>
<rect x="360" y="80" width="160" height="44" fill="#d1291f" fill-opacity=".15" stroke="#d1291f" stroke-opacity=".6"/>
<rect x="520" y="80" width="160" height="44" rx="10" fill="#d1291f" fill-opacity=".85"/>
<g font-size="14" fill="currentColor" text-anchor="middle" opacity=".8">
<text x="40" y="70">0주</text><text x="360" y="70" font-weight="800" opacity="1">20주</text><text x="520" y="70" font-weight="800" opacity="1">30주</text><text x="680" y="70">40주</text>
</g>
<text x="200" y="108" text-anchor="middle" font-size="15" font-weight="800" fill="currentColor">~20주</text>
<text x="440" y="108" text-anchor="middle" font-size="15" font-weight="800" fill="#d1291f">20~30주</text>
<text x="600" y="108" text-anchor="middle" font-size="15" font-weight="800" fill="#fff">30주 이후</text>
<g font-size="14" fill="currentColor" text-anchor="middle">
<text x="200" y="156">필요하면 먼저</text><text x="200" y="176">의사·약사와 상담</text>
<text x="440" y="156" font-weight="800">최소량을</text><text x="440" y="176" font-weight="800">최단기간만</text>
<text x="600" y="156" font-weight="800" fill="#d1291f">쓰지 않는 것이</text><text x="600" y="176" font-weight="800" fill="#d1291f">좋아요</text>
</g>
<text x="440" y="204" text-anchor="middle" font-size="13" fill="currentColor" opacity=".75">이유: 태아 신장에 영향 → 양수 감소 우려</text>
<rect x="15" y="226" width="690" height="88" rx="14" fill="currentColor" fill-opacity=".08"/>
<text x="360" y="258" text-anchor="middle" font-size="16" font-weight="800" fill="currentColor">아세트아미노펜은 필요할 때 먹을 수 있어요 — 하루 4,000mg 이하</text>
<text x="360" y="288" text-anchor="middle" font-size="14" fill="currentColor" opacity=".8">의사가 처방한 저용량 아스피린은 임의로 끊지 말고 처방한 의사와 상의</text>
</svg>` },
  },
  faq: [
    ['두통약은 아세트아미노펜과 이부프로펜 중 무엇이 나은가요?', '어느 쪽이 더 좋다기보다 상황이 달라요. 아세트아미노펜은 염증을 줄이는 효과는 없지만 위 부담이 적어 빈속에도 먹을 수 있고, 술과 함께하면 간이 문제예요. 이부프로펜 같은 소염진통제는 염증까지 줄이지만 위장 부작용이 있어 식사 직후에 먹는 게 좋아요. 지병이나 먹는 약이 있다면 약사와 상의하세요.'],
    ['나프록센은 다른 진통제와 뭐가 다른가요?', '이부프로펜과 같은 소염진통제 집안이지만 효과가 비교적 오래 가는 성분으로 소개돼요. 그래서 이부프로펜·덱시부프로펜·아스피린과 겹쳐 먹으면 안 돼요. 먹는 간격과 하루 최대량은 제품 설명서를 따르세요.'],
    ['임신 중에 이부프로펜을 먹어도 되나요?', '식약처는 이부프로펜·나프록센 같은 소염진통제를 임신 20~30주에는 최소량·최단기간만, 30주 이후에는 쓰지 않는 것이 좋다고 안내해요. 아세트아미노펜은 필요하면 하루 4,000mg을 넘지 않게 먹을 수 있다고 했지만, 임신 중에는 직접 고르기보다 의사·약사와 먼저 상의하라고 권해요.'],
    ['중학생 아이에게 어른 두통약을 줘도 되나요?', '성분을 먼저 보세요. 이소프로필안티피린이 든 진통제는 15세 미만에게 쓰지 않아요. 아스피린은 수두·독감에 걸린 15세 미만에게는 부득이한 경우에만 신중히 쓰도록 허가 문구에 적혀 있어요. 나이에 맞는 용량은 제품 설명서를 따르고, 헷갈리면 약사에게 아이 나이를 말하고 물어보세요.'],
  ],
  sources: [
    ['대한민국 정책브리핑: 임신부 의약품 안전 사용 안내 — 소염진통제 20~30주 최소량, 30주 이후 사용 자제, 아세트아미노펜 하루 4,000mg (2025.10.10)', 'https://www.korea.kr/news/policyNewsView.do?newsId=148950709'],
    ['데일리팜: 식약처, 임신 20주 이후 이부프로펜 등 NSAIDs 사용 제한 허가사항 변경 (2023.11.30)', 'https://m.dailypharm.com/user/news/22105'],
    ['약학정보원(health.kr): 식약처 의약품 안전성 서한 — 비스테로이드성 항염증제 임신 20주 이후 (2020.10.17)', 'https://health.kr/academic/safety-letter/93'],
    ['데일리팜: 식약처, NSAIDs 제제 임신 20주 이상 사용 금지 권고 (2020.10.17)', 'https://m.dailypharm.com/user/news/58156'],
    ['약학정보원(health.kr): 바이엘아스피린정500mg 허가사항(15세 미만 수두·인플루엔자, 임신, 음주 경고)', 'https://health.kr/drug/A11A1380A0008'],
    ['데일리팜: 게보린·사리돈 등 IPA 제제 15세 미만 사용 금지 (2011)', 'https://m.dailypharm.com/user/news/172911'],
    ['코메디닷컴: 식약청, 이소프로필안티피린 진통제 15세 미만 제한·단기 사용 권고 (2009.03.04)', 'https://kormedi.com/1188133/'],
    ['헬스조선: 각양각색 진통제의 모든 것 [이게뭐약] — 대한약사회 학술이사 인터뷰 (2024.09.06)', 'https://v.daum.net/v/f6ini39H6z'],
    ['우먼센스: 진통제 사용 설명서, 타이레놀 vs 이부펜 — 약사 인터뷰 (2025.09.13)', 'https://v.daum.net/v/bt5Lcv7vWv'],
  ],
},
{
  slug: 'hangover-painkiller',
  title: '숙취 두통약, 술 마신 다음 날 타이레놀 먹어도 될까 — 간은 아세트아미노펜, 위는 소염진통제 주의',
  h1: '술 마신 다음 날 두통약, 먹어도 될까요',
  desc: '술 마신 뒤 머리가 아플 때 진통제는 성분에 따라 부담이 가는 곳이 달라요. 아세트아미노펜(타이레놀 등)은 간, 이부프로펜·아스피린 같은 소염진통제는 위장 출혈이 문제예요. 허가 문구의 “매일 세 잔 이상” 경고, 종합감기약 속 숨은 성분, 2025년부터 바뀐 숙취해소제 표시 기준까지 공식 자료로 정리했어요.',
  ogSub: '간은 아세트아미노펜 · 위는 소염진통제 주의',
  on: ['/symptom/두통', '/check', '/ingredient/아세트아미노펜', '/ingredient/이부프로펜', '/ingredient/아스피린'], ingr: ['아세트아미노펜', '이부프로펜', '덱시부프로펜', '나프록센', '아스피린'],
  date: '2026-12-09', updated: '2026-12-09',
  lead: '송년회 다음 날 아침, 머리는 깨질 듯하고 서랍엔 두통약이 있어요. “하나 먹으면 낫겠지” 하기 전에 알아 둘 게 있어요. 진통제는 <b>성분에 따라 술과 부딪히는 곳이 달라요</b>. 약 설명서의 허가 문구, <b>약학정보원 복약 자료</b>, 식약처 발표를 다룬 보도로 확인한 내용만 모았어요. 지병이 있거나 처방약을 먹고 있다면 의사·약사 안내가 먼저예요.',
  tools: [['같이 먹어도 되나요? (성분 겹침 확인)', '/check'], ['아세트아미노펜 들어간 약', '/ingredient/아세트아미노펜'], ['두통에 쓰는 약 보기', '/symptom/두통'], ['지금 문 연 약국', '/']],
  body: `
<div class="box"><b>질문별 짧은 답</b>
<p style="margin:8px 0 0"><b>Q. 술 마신 다음 날 타이레놀 먹어도 되나요?</b><br>타이레놀의 성분 <b>아세트아미노펜</b>은 술과 함께하면 <b>간</b>에 부담이 커요. 약학정보원 복약 자료는 술을 마신 경우 이 성분을 쓰지 않도록 안내해요. 술이 덜 깬 상태라면 먼저 물을 마시고 쉬면서, 먹어야 할지 약사와 상의하세요.</p>
<p style="margin:10px 0 0"><b>Q. 그럼 이부프로펜은 괜찮나요?</b><br>이부프로펜·아스피린·나프록센 같은 <b>소염진통제</b>는 간 대신 <b>위</b>가 문제예요. 술과 겹치면 <b>위장 출혈</b> 위험이 커질 수 있어요. “간 걱정 없는 쪽”으로 바꾸면 되는 게 아니에요.</p>
<p style="margin:10px 0 0"><b>Q. 숙취해소제는 약인가요?</b><br>아니요, <b>식품</b>이에요. 2025년부터는 사람 대상 시험 자료를 갖춘 제품만 ‘숙취해소’라고 광고할 수 있어요.</p></div>

<h2>같은 두통약이라도 술과 부딪히는 곳이 달라요</h2>
<p>약국에서 파는 두통약은 크게 두 갈래예요. 하나는 <b>아세트아미노펜</b>이고, 다른 하나는 이부프로펜·덱시부프로펜·나프록센·아스피린처럼 염증도 함께 줄이는 <b>비스테로이드성 소염진통제</b>예요. 둘 다 통증을 줄여 주지만, 몸에서 처리되는 길이 달라서 술과 만났을 때 생기는 문제도 달라요.</p>
<p>아세트아미노펜은 간에서 분해돼요. 평소 적정량이면 간이 무리 없이 처리하지만, 술도 간에서 처리하기 때문에 둘이 겹치면 간이 받는 부담이 커져요. 약학정보원 자료는 아세트아미노펜을 많이 먹으면 “사망에 이를 수 있는 매우 심각한 간 손상”이 생길 수 있다고 적고 있어요. 소염진통제는 원래 위 점막을 자극할 수 있는 약인데, 술도 위를 자극하니 둘이 더해지는 셈이에요.</p>

{{fig:twoway}}

<h2>설명서에 이미 적혀 있는 문장, “매일 세 잔 이상”</h2>
<p>두통약 설명서의 ‘경고’ 칸을 펼쳐 보면 술 이야기가 꼭 나와요. 약학정보원 복약 자료에 실린 문구를 옮기면 이래요.</p>
<ul>
<li><b>아세트아미노펜</b>: 매일 세 잔 이상 정기적으로 술을 마시는 사람이 이 성분을 먹어야 한다면 <b>간 손상</b>이 생길 가능성이 높으니 반드시 의사 또는 약사와 상의해요.</li>
<li><b>이부프로펜</b>: 매일 3잔 이상 정기적으로 술을 마시는 사람이 이부프로펜을 포함한 해열진통제를 먹으면 <b>위장 출혈</b>이 생길 수 있으니 반드시 의사 또는 약사와 상의해요.</li>
</ul>
<p>2009년에도 당시 식약청이 진통제를 먹는 중 술을 마시면 간 손상과 위장 출혈이 생길 수 있다며 주의를 당부했다는 보도가 있었어요. “어쩌다 한 번 많이 마신 날”도 안심할 근거는 되지 않아요. 아세트아미노펜 자료의 ‘먹지 말아야 할 경우’에는 <b>알코올을 섭취한 경우</b>가 따로 들어 있어요.</p>
<p class="note">하루 최대량도 함께 기억하세요. 아세트아미노펜은 성인 하루 <b>4,000mg</b>을 넘기지 않아야 하고(서방정은 3,900mg), 의사·약사 지시 없이 통증에 10일 이상, 열에 3일 이상 계속 먹지 않아요. 술을 자주 마시는 사람은 이 상한선보다 훨씬 조심해야 해요.</p>

<h2>상자 이름보다 성분표를 보세요</h2>
<p>“타이레놀 안 먹었으니 괜찮아” 하고 종합감기약을 먹으면 사실은 같은 성분을 먹고 있을 수 있어요. 이 사이트가 2026년 12월 2일 식약처 허가 자료로 센 결과, 아세트아미노펜이 든 약은 <b>925개 이상</b>이고 그중 <b>792개</b>가 다른 성분과 섞인 복합제였어요. 감기약·몸살약·생리통약 이름을 달고 있어도 이 성분이 들어 있을 수 있다는 뜻이에요.</p>
<p>술 마신 다음 날 약을 고를 때는 이 순서로 확인해 보세요.</p>
<ol>
<li>상자 옆면이나 설명서의 <b>‘원료약품 및 분량’</b>에서 성분 이름을 찾아요.</li>
<li>아세트아미노펜인지, 이부프로펜·덱시부프로펜·나프록센·아스피린 같은 소염진통제인지 구분해요. 성분별 약 목록은 <a href="/ingredient/아세트아미노펜">아세트아미노펜</a>, <a href="/ingredient/이부프로펜">이부프로펜</a> 페이지에서 볼 수 있어요.</li>
<li>이미 먹은 약(어젯밤 먹은 감기약, 처방약)과 겹치지 않는지 <a href="/check">같이 먹어도 되나요?</a>에서 확인해요.</li>
<li>헷갈리면 약국에서 “어제 술을 마셨다”고 꼭 말해요. 약사가 상황에 맞게 골라 줘요.</li>
</ol>

<h2>‘숙취해소제’는 약이 아니라 식품이에요</h2>
<p>편의점의 숙취해소 음료·환은 의약품이 아니라 <b>식품</b>이에요. 식약처는 일반식품 기능성 표시제도에 따라 2025년 1월 1일부터 ‘숙취해소’라는 표현을 쓰려면 <b>인체적용시험</b> 같은 과학적 근거를 갖추도록 했어요. 2020년에 규정을 만들고 몇 년의 유예기간을 둔 뒤 본격 시행한 거예요.</p>
<p>식약처가 업체가 낸 자료를 검토한 결과는 이랬어요. 2025년 상반기에는 <b>89개 품목 중 80개</b>에서 숙취해소 효과가 확인됐고, 9개는 자료 보완을 요청받았어요. 하반기에는 <b>28개 품목 중 25개</b>가 확인됐고, 자료가 부족하다고 본 <b>3개 품목</b>은 2026년부터 숙취해소 표시·광고를 할 수 없게 됐어요. 효과가 확인된 제품 목록은 <b>식품안전나라</b> 누리집에서 볼 수 있다고 안내됐어요.</p>

{{fig:rule}}

<p>다만 “효과 확인”은 설문으로 본 숙취 정도나 혈중 알코올·아세트알데히드 농도가 시험에서 의미 있게 나아졌다는 뜻이지, 마신 술의 해를 없애 준다는 뜻은 아니에요. 숙취해소제를 먹었다고 운전을 하거나 진통제를 더 편하게 먹어도 되는 건 아니에요.</p>

<h2>이럴 땐 약보다 진료가 먼저예요</h2>
<p>두통이 평소와 전혀 다르게 심하거나, 토하는 것이 멈추지 않거나, 배가 몹시 아프면 진통제로 버티지 말고 진료를 받으세요. 소염진통제를 먹은 뒤 피를 토하거나 검은 변을 보는 것처럼 <b>위장 출혈</b>이 의심되면 바로 병원에 가야 해요. 평일 낮이 아니라면 <a href="/clinic">지금 문 연 병원·의원</a>이나 <a href="/er">가까운 응급실</a>을 찾아보세요.</p>
<div class="box" style="background:var(--redbg);border-left:6px solid var(--red)"><b>바로 119에 전화하세요</b>
<ul style="margin:8px 0 0;padding-left:18px">
<li>깨워도 잘 반응하지 않거나 의식이 흐릴 때</li>
<li>숨쉬기 힘들거나 숨이 아주 느려졌을 때</li>
<li>경련이 멈추지 않을 때</li>
</ul>
<p style="margin:10px 0 0"><a class="btn red" href="tel:119">119 전화</a> <a class="btn" href="/er">가까운 응급실</a></p></div>
<p>연말에는 문 닫는 약국도 많아요. 밤늦게 약이 필요하면 <a href="/">지금 문 연 약국</a>이나 <a href="/guide/public-night-pharmacy">공공심야약국 안내</a>를, 크리스마스·새해 첫날에는 <a href="/guide/holiday-pharmacy">공휴일 문 여는 약국 찾는 법</a>을 참고하세요.</p>`,
  figs: {
    twoway: { alt: '술과 진통제가 만났을 때 부담이 가는 곳을 비교한 그림. 왼쪽: 아세트아미노펜(타이레놀 등)은 간에 부담, 간 손상 위험. 매일 세 잔 이상 마시는 사람은 먹기 전 의사·약사와 상의, 술을 마신 경우 쓰지 않도록 안내, 하루 최대 4,000mg. 오른쪽: 이부프로펜·덱시부프로펜·나프록센·아스피린 같은 소염진통제는 위에 부담, 위장 출혈 위험. 매일 세 잔 이상 마시는 사람은 먹기 전 의사·약사와 상의. 아래: 종합감기약·몸살약에도 같은 성분이 들어 있을 수 있으니 성분표를 확인.', cap: '한쪽을 피하려고 다른 쪽으로 바꾸면 되는 게 아니에요. 직접 그린 그림 · 약학정보원 복약 자료(허가 문구) 기준',
      svg: `<svg viewBox="0 0 720 420" xmlns="http://www.w3.org/2000/svg" font-family="inherit">
<text x="360" y="32" text-anchor="middle" font-size="19" font-weight="800" fill="currentColor">술 + 진통제, 부담이 가는 곳이 달라요</text>
<rect x="15" y="52" width="335" height="280" rx="18" fill="none" stroke="#d1291f" stroke-width="2.5"/>
<text x="182" y="88" text-anchor="middle" font-size="19" font-weight="800" fill="#d1291f">아세트아미노펜</text>
<text x="182" y="111" text-anchor="middle" font-size="14" fill="currentColor" opacity=".75">타이레놀 등 · 여러 감기약 속</text>
<path d="M140 132 C112 132 104 160 118 178 C130 194 160 192 182 182 C214 168 236 150 226 136 C218 126 200 132 182 132 Z" fill="#d1291f" fill-opacity=".18" stroke="#d1291f" stroke-width="2.5"/>
<text x="172" y="166" text-anchor="middle" font-size="16" font-weight="800" fill="#d1291f">간</text>
<text x="182" y="226" text-anchor="middle" font-size="17" font-weight="800" fill="currentColor">간 손상 위험</text>
<text x="182" y="254" text-anchor="middle" font-size="14" fill="currentColor" opacity=".85">매일 세 잔 이상 마신다면</text>
<text x="182" y="274" text-anchor="middle" font-size="14" fill="currentColor" opacity=".85">먹기 전 의사·약사와 상의</text>
<text x="182" y="306" text-anchor="middle" font-size="14" fill="#d1291f">술 마신 경우 쓰지 않도록 안내</text>
<rect x="370" y="52" width="335" height="280" rx="18" fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width="2"/>
<text x="537" y="88" text-anchor="middle" font-size="19" font-weight="800" fill="currentColor">소염진통제</text>
<text x="537" y="111" text-anchor="middle" font-size="14" fill="currentColor" opacity=".75">이부프로펜 · 나프록센 · 아스피린 등</text>
<path d="M512 130 C512 150 500 158 498 172 C496 190 516 198 540 192 C566 186 580 166 572 150 C566 138 548 142 540 150 C534 156 528 146 530 130 Z" fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-width="2.5"/>
<text x="540" y="178" text-anchor="middle" font-size="16" font-weight="800" fill="currentColor">위</text>
<text x="537" y="226" text-anchor="middle" font-size="17" font-weight="800" fill="currentColor">위장 출혈 위험</text>
<text x="537" y="254" text-anchor="middle" font-size="14" fill="currentColor" opacity=".85">매일 세 잔 이상 마신다면</text>
<text x="537" y="274" text-anchor="middle" font-size="14" fill="currentColor" opacity=".85">먹기 전 의사·약사와 상의</text>
<text x="537" y="306" text-anchor="middle" font-size="14" fill="currentColor" opacity=".85">술도 위를 자극해요</text>
<rect x="15" y="350" width="690" height="56" rx="14" fill="currentColor" fill-opacity=".08"/>
<text x="360" y="374" text-anchor="middle" font-size="15" font-weight="800" fill="currentColor">종합감기약·몸살약에도 같은 성분이 들어 있을 수 있어요</text>
<text x="360" y="395" text-anchor="middle" font-size="14" fill="currentColor" opacity=".8">상자 이름보다 성분표를 먼저 보세요</text>
</svg>` },
    rule: { alt: '숙취해소 표시 기준이 바뀐 흐름을 나타낸 연표. 2020년 12월: 규정 마련, 유예기간 시작. 2025년 1월 1일: 시행, 인체적용시험 등 근거가 있어야 숙취해소 표시·광고 가능. 2025년 상반기: 89개 품목 검토, 80개 효과 확인, 9개 보완 요청. 2025년 하반기: 28개 품목 검토, 25개 효과 확인, 3개는 2026년부터 숙취해소 표시·광고 금지. 아래: 숙취해소제는 의약품이 아닌 식품이며, 확인된 제품 목록은 식품안전나라에서 볼 수 있음.', cap: '‘숙취해소’라는 말은 이제 근거가 있어야 쓸 수 있어요. 직접 그린 그림 · 식약처 발표를 다룬 보도(2025) 기준',
      svg: `<svg viewBox="0 0 720 340" xmlns="http://www.w3.org/2000/svg" font-family="inherit">
<text x="360" y="32" text-anchor="middle" font-size="19" font-weight="800" fill="currentColor">‘숙취해소’ 표시, 이렇게 바뀌었어요</text>
<line x1="90" y1="90" x2="630" y2="90" stroke="currentColor" stroke-opacity=".35" stroke-width="3"/>
<circle cx="90" cy="90" r="12" fill="none" stroke="currentColor" stroke-width="2.5"/>
<circle cx="270" cy="90" r="14" fill="#d1291f"/>
<circle cx="450" cy="90" r="12" fill="none" stroke="currentColor" stroke-width="2.5"/>
<circle cx="630" cy="90" r="12" fill="none" stroke="currentColor" stroke-width="2.5"/>
<g text-anchor="middle">
<text x="90" y="66" font-size="15" font-weight="800" fill="currentColor">2020년 12월</text>
<text x="270" y="64" font-size="15" font-weight="800" fill="#d1291f">2025년 1월 1일</text>
<text x="450" y="66" font-size="15" font-weight="800" fill="currentColor">2025년 상반기</text>
<text x="630" y="66" font-size="15" font-weight="800" fill="currentColor">2025년 하반기</text>
<text x="90" y="134" font-size="16" font-weight="800" fill="currentColor">규정 마련</text>
<text x="90" y="158" font-size="13" fill="currentColor" opacity=".8">유예기간을 두고</text>
<text x="90" y="177" font-size="13" fill="currentColor" opacity=".8">준비하게 함</text>
<text x="270" y="134" font-size="16" font-weight="800" fill="#d1291f">본격 시행</text>
<text x="270" y="158" font-size="13" fill="currentColor" opacity=".85">인체적용시험 등</text>
<text x="270" y="177" font-size="13" fill="currentColor" opacity=".85">근거가 있어야</text>
<text x="270" y="196" font-size="13" fill="currentColor" opacity=".85">표시·광고 가능</text>
<text x="450" y="134" font-size="16" font-weight="800" fill="currentColor">89개 검토</text>
<text x="450" y="158" font-size="13" fill="currentColor" opacity=".85">80개 효과 확인</text>
<text x="450" y="177" font-size="13" fill="currentColor" opacity=".85">9개 보완 요청</text>
<text x="630" y="134" font-size="16" font-weight="800" fill="currentColor">28개 검토</text>
<text x="630" y="158" font-size="13" fill="currentColor" opacity=".85">25개 효과 확인</text>
<text x="630" y="177" font-size="13" fill="#d1291f">3개는 2026년부터</text>
<text x="630" y="196" font-size="13" fill="#d1291f">표시·광고 금지</text>
</g>
<rect x="15" y="236" width="690" height="86" rx="14" fill="currentColor" fill-opacity=".08"/>
<text x="360" y="268" text-anchor="middle" font-size="16" font-weight="800" fill="currentColor">숙취해소제는 의약품이 아니라 식품이에요</text>
<text x="360" y="296" text-anchor="middle" font-size="14" fill="currentColor" opacity=".8">효과가 확인된 제품 목록은 식품안전나라 누리집에서 볼 수 있어요</text>
</svg>` },
  },
  faq: [
    ['술 마신 다음 날 타이레놀 먹어도 되나요?', '타이레놀의 성분 아세트아미노펜은 술과 함께하면 간 손상 위험이 커져요. 약학정보원 복약 자료는 술을 마신 경우 이 성분을 쓰지 않도록 안내하고, 매일 세 잔 이상 마시는 사람은 먹기 전에 반드시 의사·약사와 상의하라고 해요. 먹어야 할지 헷갈리면 약사에게 술 마신 사실을 알리고 물어보세요.'],
    ['이부프로펜은 술 마신 뒤에 괜찮나요?', '이부프로펜·아스피린·나프록센 같은 소염진통제는 술과 겹치면 위장 출혈 위험이 커질 수 있어요. 허가 문구에도 매일 3잔 이상 마시는 사람은 의사·약사와 상의하라는 경고가 있어요. 간 대신 위가 문제라서 “안전한 쪽”으로 바꾸는 개념이 아니에요.'],
    ['숙취해소제를 먹으면 진통제를 같이 먹어도 되나요?', '숙취해소제는 의약품이 아닌 식품이에요. 2025년부터는 인체적용시험 등 근거를 갖춘 제품만 ‘숙취해소’라고 광고할 수 있지만, 그렇다고 술이 간·위에 주는 부담이 사라지는 건 아니에요. 진통제 주의사항은 그대로 지켜요.'],
    ['종합감기약도 술 마신 날 조심해야 하나요?', '네. 종합감기약에도 아세트아미노펜이 든 경우가 많아요. 이 사이트가 2026년 12월 2일 식약처 허가 자료로 센 결과 아세트아미노펜이 든 약 925개 이상 중 792개가 복합제였어요. 상자 이름보다 성분표를 확인하세요.'],
  ],
  sources: [
    ['약학정보원(health.kr) 복약 자료: 아세트아미노펜(허가 경고·금기·최대량)', 'https://common.health.kr/shared/healthkr/pharmreview/아세트아미노펜(acetaminophen).pdf'],
    ['약학정보원(health.kr) 복약 자료: 이부프로펜(음주 시 위장 출혈 경고)', 'https://common.health.kr/shared/healthkr/pharmreview/이부프로펜(ibuprofen).pdf'],
    ['코메디닷컴: 진통제 술과 함께 복용하면 위험, 식약청 간 손상·위장 출혈 경고 (2009.06.11)', 'https://kormedi.com/1189702/'],
    ['코메디닷컴: 술 마신 뒤 감기약? 식약처 의약품통합정보시스템 인용 (2023.07.02)', 'https://kormedi.com/1599827/'],
    ['데일리팜: 숙취해소 실증 제도 2025년 1월 1일 시행 (2025.03.25)', 'https://m.dailypharm.com/user/news/7343'],
    ['데일리팜: 숙취해소제 실증, 효과 인정된 80개 품목 (2025.06.19)', 'https://dailypharm.com/user/news/4857'],
    ['비즈니스워치: 숙취해소제 89개 중 80개 효과 인정, 식품안전나라 공개 (2025.06.19)', 'https://news.bizwatch.co.kr/article/healthcare/2025/06/19/0030'],
    ['데일리메디: 숙취해소 표시·광고 28개 품목 중 25개 효과, 3개 2026년부터 금지 (2025.12.29)', 'https://www.dailymedi.com/news/news_view.php?wr_id=932464'],
  ],
},
{
  slug: 'eye-drops-after-opening',
  title: '안약·인공눈물 유통기한, 개봉하면 얼마나 쓸까 — 1회용은 한 번, 여러 번 쓰는 병은 한 달',
  h1: '안약·인공눈물, 뜯은 뒤엔 언제까지 써도 될까요',
  desc: '상자에 찍힌 사용기한은 뜯지 않았을 때 기준이에요. 1회용 인공눈물은 식약처 기준으로 개봉 후 1회만 바로 쓰고 남은 액과 용기를 버려요. 보존제가 든 여러 번 쓰는 안약은 처음 연 뒤 1개월 안에 쓰도록 안내돼요. 여러 안약을 함께 넣는 순서와 렌즈 낀 사람의 주의점까지 공식 자료로 정리했어요.',
  ogSub: '1회용은 한 번 · 여러 번 쓰는 병은 1개월',
  on: ['/mybox', '/disposal', '/ingredient/히알루론산나트륨', '/ingredient/카르복시메틸셀룰로오스나트륨'], ingr: ['히알루론산나트륨', '카르복시메틸셀룰로오스나트륨'],
  date: '2026-12-07', updated: '2026-12-07',
  lead: '서랍 속 인공눈물 상자에는 2028년까지 쓸 수 있다고 적혀 있는데, 뚜껑 연 지 석 달 된 병도 그 날짜까지 써도 될까요? 답은 “아니요”예요. 안약에는 <b>상자에 찍힌 날짜</b>와 <b>뜯은 뒤 쓸 수 있는 기간</b>이 따로 있어요. <b>식약처 안내와 약학정보원 복약 자료</b>로 확인한 것만 모았어요. 처방받은 안약은 의사·약사가 알려 준 방법이 먼저예요.',
  tools: [['우리 집 약 상자: 사용기한 적어 두기', '/mybox'], ['남은 약 버리는 법·수거함', '/disposal'], ['지금 문 연 약국', '/'], ['같이 써도 되나요? 성분 확인', '/check']],
  body: `
<div class="box"><b>한눈에 보기</b>
<p style="margin:8px 0 0">· <b>1회용 인공눈물</b>(작은 플라스틱 통): 뜯으면 <b>한 번만</b> 쓰고 남은 액과 용기는 바로 버려요. 뚜껑을 다시 닫아 두었다가 쓰면 안 돼요.<br>
· <b>여러 번 쓰는 병</b>(보존제가 든 안약·인공눈물): <b>처음 연 날부터 1개월 안</b>에 쓰고, 남으면 버려요. 제품 설명서에 더 짧은 기간이 적혀 있으면 그걸 따라요.<br>
· <b>상자의 사용기한</b>은 뜯지 않은 상태 기준이에요. 두 날짜 중 <b>먼저 오는 날</b>까지만 써요.</p></div>

<h2>상자의 날짜와 ‘뜯은 뒤 기간’은 왜 다를까요</h2>
<p>안약은 눈에 직접 넣는 약이라 <b>세균이 없는 상태(무균)</b>로 만들어요. 상자에 찍힌 사용기한은 이 상태가 지켜진다는 전제의 날짜예요. 그런데 뚜껑을 여는 순간 공기와 손, 눈가에 닿으면서 균이 들어갈 수 있어요. 식약처는 1회용 점안제가 “개봉되면 밀봉이 유지되지 않아 무균 상태라고 할 수 없다”며, 미생물이 자라 눈에 2차 감염이 생길 수 있다고 설명해요.</p>
<p>그래서 여러 번 쓰는 안약에는 균이 자라는 것을 막는 <b>보존제</b>를 넣어요. 반대로 1회용 인공눈물은 보존제를 넣지 않는 대신 한 번 쓰고 버리도록 만든 제품이에요. 같은 ‘인공눈물’이라도 어떤 용기에 들었는지에 따라 뜯은 뒤 쓸 수 있는 기간이 완전히 달라지는 이유예요.</p>

{{fig:twokinds}}

<h2>1회용 인공눈물: 뚜껑이 닫혀도 ‘한 번’이에요</h2>
<p>예전에는 1회용 점안제를 처음 연 뒤 12시간 안에 쓰는 것이 허용돼서, 뚜껑을 다시 닫을 수 있는 용기가 많았어요. 식약처는 2015년 의약품 재평가 결과에 따라 이 기준을 바꿔 <b>“개봉한 후에는 1회만 즉시 사용하고, 남은 액과 용기는 바로 버리도록”</b> 했어요. 2016년 1월 10일부터 판매되는 제품의 용기·포장에 이런 문구가 들어갔고, 2017년부터는 제품 이름에 ‘1회용’을 적도록 했어요.</p>
<p>한 통에 몇 방울이 남아 아까워도, 냉장고에 넣어 두었다가 저녁에 다시 쓰는 습관은 기준에 맞지 않아요. 약학정보원 복약 자료는 1회용 인공눈물을 뜯은 뒤 <b>처음 한두 방울은 버리고</b> 쓰라고 안내해요. 뜯을 때 생긴 작은 플라스틱 조각이 눈에 들어가지 않게 하려는 거예요.</p>

<div class="tbl"><table>
<tr><th>구분</th><th>1회용 인공눈물</th><th>여러 번 쓰는 병</th></tr>
<tr><td>보존제</td><td>없음</td><td>들어 있음</td></tr>
<tr><td>뜯은 뒤</td><td><b>1회만</b> 쓰고 바로 버림</td><td>처음 연 날부터 <b>1개월 안</b></td></tr>
<tr><td>렌즈 낀 채로</td><td>설명서 확인 (보존제 없는 제품을 권하는 안내가 많아요)</td><td><b>렌즈를 빼고</b> 넣기</td></tr>
<tr><td>하루 횟수</td><td colspan="2">제품 설명서·약사 안내를 따르기 (보존제 든 인공눈물은 하루 6회 이상 쓰지 않도록 안내돼요)</td></tr>
</table></div>

<h2>여러 번 쓰는 병: 연 날짜를 병에 적어 두세요</h2>
<p>약학정보원 자료는 보존제가 든 안약·인공눈물을 <b>“최초 개봉 후 1개월 이내”</b>에 쓰도록 안내하고, 서울시 보라매병원 약제부장 기고문도 뚜껑을 연 안약은 한 달 안에 다 쓰고 남은 건 버리라고 권해요. 한 연구(2019년, 한국산학기술학회논문지)에서는 다회용 점안제 4종을 실제로 열어 두고 시험했는데, 제품에 따라 <b>28일 안</b> 또는 <b>14일 안</b>에 써야 한다는 결과가 나왔어요. 그러니 “한 달”은 넉넉한 기준이고, 설명서에 더 짧은 기간이 있으면 그 기간이 우선이에요.</p>
<p>문제는 언제 뜯었는지 잊어버린다는 거예요. 이렇게 해 두면 편해요.</p>
<ol>
<li>뚜껑을 처음 여는 날, 병이나 상자에 네임펜으로 <b>연 날짜</b>를 적어요.</li>
<li>그 날짜에 한 달을 더한 날과 상자의 사용기한 중 <b>먼저 오는 날</b>을 버릴 날로 정해요.</li>
<li>사이트의 <a href="/mybox">우리 집 약 상자</a>에 그 날짜를 적어 두면 한곳에서 확인할 수 있어요.</li>
<li>날짜가 지났거나, 언제 열었는지 모르겠으면 아까워도 새것으로 바꿔요.</li>
</ol>
<p class="note">보관 방법은 제품마다 달라요. 대부분 서늘한 곳에 두지만 냉장이나 빛 가림이 필요한 제품도 있으니 설명서를 확인하세요. 아이 손이 닿지 않는 곳에 두는 건 공통이에요.</p>

<h2>안약을 두 가지 이상 쓴다면: 순서와 간격</h2>
<p>식약처 안내에 따르면 다른 안약이나 안연고를 함께 쓸 때는 <b>최소 5분</b> 간격을 둬요. 먼저 넣은 약이 다음 약에 씻겨 나가지 않게 하려는 거예요. 끈적한 젤 형태의 <b>카보머</b> 성분 인공눈물은 다른 안약과 <b>15분</b> 간격을 두고 <b>가장 나중에</b> 넣어요. 카보머 제품은 넣고 바로 자면 눈꺼풀이 붙을 수 있어 잠자기 30분쯤 전에 넣으라고 안내돼요.</p>
{{fig:order}}
<p>콘택트렌즈를 낀다면 더 조심하세요. 식약처는 렌즈를 낀 상태라면 <b>렌즈를 빼고</b> 넣으라고 안내해요. 보존제가 렌즈에 붙어 각막을 상하게 할 수 있어서예요. 특히 <b>벤잘코늄염화물</b>이 든 인공눈물을 넣었다면 <b>최소 15분</b> 뒤에 렌즈를 껴요. 내 인공눈물에 어떤 성분이 들었는지는 제품 상세 페이지나 <a href="/ingredient/히알루론산나트륨">히알루론산나트륨</a>처럼 성분 페이지에서 볼 수 있어요.</p>

<h2>균이 덜 들어가게 넣는 법</h2>
<p>기간을 지켜도 넣는 방법이 나쁘면 소용이 없어요. 식약처와 약학정보원 안내를 묶으면 이래요. 넣기 전에 손을 씻고, 고개를 뒤로 젖힌 채 아래 눈꺼풀을 살짝 당겨 흰자위 쪽에 떨어뜨려요. <b>용기 끝이 눈·눈꺼풀·속눈썹에 닿지 않게</b> 거리를 두고, 넣은 뒤엔 눈을 깜박이기보다 1~2분 지그시 감고 있으면 좋아요. 안약은 <b>가족끼리도 나눠 쓰지 않아요</b>.</p>
<p>넣은 뒤 잠깐 눈이 흐릿할 수 있으니 시야가 맑아질 때까지 운전은 미뤄요. 눈 통증이 심해지거나 시야가 변하고, 충혈·따가움이 계속되거나 <b>3일이 지나도 나아지지 않으면</b> 쓰던 약을 멈추고 안과나 약사와 상의하세요. 임신 중이거나 아이에게 쓸 때도 먼저 물어보는 게 좋아요. 문 연 곳은 <a href="/">지금 문 연 약국</a>과 <a href="/clinic">지금 문 연 병원·의원</a>에서 찾을 수 있어요.</p>

<h2>다 못 쓴 안약은 어떻게 버리나요</h2>
<p>기간이 지난 안약도 의약품이라 일반 쓰레기보다 <b>폐의약품 수거함</b>에 넣는 게 좋아요. 지역마다 약국·보건소·주민센터·우체통 등 받는 곳이 다르니 <a href="/disposal">폐의약품 버리는 법</a>에서 우리 동네 방법을 확인하세요. 다른 약을 함께 쓰는 중이라면 성분이 겹치지 않는지 <a href="/check">같이 먹어도 되나요?</a>도 한번 살펴보세요.</p>`,
  figs: {
    twokinds: { alt: '두 종류의 인공눈물 비교 그림. 왼쪽: 1회용 인공눈물(작은 통), 보존제 없음, 뜯으면 한 번 쓰고 남은 액과 용기 버림, 처음 한두 방울은 버리고 사용, 다시 닫아 두었다 쓰기는 안 됨. 오른쪽: 여러 번 쓰는 병, 보존제 있음, 처음 연 날부터 1개월 안에 사용, 달력에 연 날짜와 한 달 뒤 날짜 표시, 설명서 기간이 더 짧으면 그 기간을 따름. 아래: 상자의 사용기한은 뜯지 않았을 때 기준이므로 두 날짜 중 먼저 오는 날까지.', cap: '같은 인공눈물이라도 용기에 따라 뜯은 뒤 기간이 달라요. 직접 그린 그림 · 식약처·약학정보원 안내 기준',
      svg: `<svg viewBox="0 0 720 420" xmlns="http://www.w3.org/2000/svg" font-family="inherit">
<rect x="15" y="15" width="335" height="320" rx="18" fill="none" stroke="#d1291f" stroke-width="2.5"/>
<text x="182" y="50" text-anchor="middle" font-size="20" font-weight="800" fill="#d1291f">1회용 인공눈물</text>
<text x="182" y="74" text-anchor="middle" font-size="14" fill="currentColor" opacity=".75">보존제 없음</text>
<g transform="translate(150 92)">
<path d="M12 0 H52 L56 14 H8 Z" fill="none" stroke="currentColor" stroke-width="2.5"/>
<rect x="6" y="14" width="52" height="72" rx="10" fill="none" stroke="currentColor" stroke-width="2.5"/>
<text x="32" y="58" text-anchor="middle" font-size="22" font-weight="800" fill="#d1291f">1</text>
</g>
<text x="182" y="216" text-anchor="middle" font-size="17" font-weight="800" fill="currentColor">뜯으면 한 번만 쓰고</text>
<text x="182" y="240" text-anchor="middle" font-size="17" font-weight="800" fill="currentColor">남은 액·용기는 바로 버려요</text>
<text x="182" y="274" text-anchor="middle" font-size="14" fill="currentColor" opacity=".8">처음 한두 방울은 버리고 사용</text>
<text x="182" y="300" text-anchor="middle" font-size="14" fill="#d1291f">✕ 다시 닫아 두었다 쓰기</text>
<rect x="370" y="15" width="335" height="320" rx="18" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-width="2"/>
<text x="537" y="50" text-anchor="middle" font-size="20" font-weight="800" fill="currentColor">여러 번 쓰는 병</text>
<text x="537" y="74" text-anchor="middle" font-size="14" fill="currentColor" opacity=".75">보존제 있음</text>
<g transform="translate(437 92)">
<rect x="0" y="0" width="200" height="96" rx="10" fill="none" stroke="currentColor" stroke-width="2"/>
<rect x="0" y="0" width="200" height="24" rx="10" fill="currentColor" fill-opacity=".15"/>
<text x="100" y="17" text-anchor="middle" font-size="13" font-weight="800" fill="currentColor">달력</text>
<circle cx="40" cy="58" r="20" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="40" y="63" text-anchor="middle" font-size="14" font-weight="800" fill="currentColor">연 날</text>
<path d="M66 58 H128" stroke="currentColor" stroke-width="2" stroke-dasharray="5 4"/><path d="M128 52 L138 58 L128 64 Z" fill="currentColor"/>
<circle cx="164" cy="58" r="22" fill="#d1291f"/>
<text x="164" y="63" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">1개월</text>
</g>
<text x="537" y="216" text-anchor="middle" font-size="17" font-weight="800" fill="currentColor">처음 연 날부터</text>
<text x="537" y="240" text-anchor="middle" font-size="17" font-weight="800" fill="currentColor">1개월 안에 써요</text>
<text x="537" y="274" text-anchor="middle" font-size="14" fill="currentColor" opacity=".8">병에 연 날짜를 적어 두기</text>
<text x="537" y="300" text-anchor="middle" font-size="14" fill="currentColor" opacity=".8">설명서 기간이 더 짧으면 그걸 따라요</text>
<rect x="15" y="352" width="690" height="54" rx="14" fill="currentColor" fill-opacity=".08"/>
<text x="360" y="376" text-anchor="middle" font-size="15" font-weight="800" fill="currentColor">상자의 사용기한은 ‘뜯지 않았을 때’ 기준</text>
<text x="360" y="397" text-anchor="middle" font-size="14" fill="currentColor" opacity=".8">두 날짜 중 먼저 오는 날까지만 써요</text>
</svg>` },
    order: { alt: '안약 여러 개를 넣는 순서 그림. 첫 번째 안약을 넣고 최소 5분 기다린 뒤 두 번째 안약, 다시 기다린 뒤 마지막으로 카보머 젤 인공눈물이나 안연고. 카보머 점안제는 다른 안약과 15분 간격을 두고 가장 나중에, 잠자기 약 30분 전. 아래 줄: 콘택트렌즈는 빼고 넣고, 벤잘코늄염화물이 든 인공눈물을 넣었다면 최소 15분 뒤에 렌즈를 낌.', cap: '먼저 넣은 약이 씻겨 나가지 않게 간격을 둬요. 직접 그린 그림 · 식약처 인공눈물 올바른 사용법(2024) 기준',
      svg: `<svg viewBox="0 0 720 360" xmlns="http://www.w3.org/2000/svg" font-family="inherit">
<text x="360" y="32" text-anchor="middle" font-size="18" font-weight="800" fill="currentColor">안약을 두 가지 이상 넣을 때</text>
<rect x="15" y="55" width="170" height="90" rx="16" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-width="2"/>
<text x="100" y="92" text-anchor="middle" font-size="17" font-weight="800" fill="currentColor">안약 ①</text>
<text x="100" y="118" text-anchor="middle" font-size="13" fill="currentColor" opacity=".75">물약 형태</text>
<text x="227" y="88" text-anchor="middle" font-size="15" font-weight="800" fill="#d1291f">5분+</text>
<path d="M192 100 H254" stroke="currentColor" stroke-width="2.5"/><path d="M254 93 L266 100 L254 107 Z" fill="currentColor"/>
<rect x="270" y="55" width="170" height="90" rx="16" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-width="2"/>
<text x="355" y="92" text-anchor="middle" font-size="17" font-weight="800" fill="currentColor">안약 ②</text>
<text x="355" y="118" text-anchor="middle" font-size="13" fill="currentColor" opacity=".75">물약 형태</text>
<text x="483" y="88" text-anchor="middle" font-size="15" font-weight="800" fill="#d1291f">5~15분+</text>
<path d="M447 100 H509" stroke="currentColor" stroke-width="2.5"/><path d="M509 93 L521 100 L509 107 Z" fill="currentColor"/>
<rect x="525" y="55" width="180" height="90" rx="16" fill="none" stroke="#d1291f" stroke-width="2.5"/>
<text x="615" y="88" text-anchor="middle" font-size="17" font-weight="800" fill="#d1291f">마지막</text>
<text x="615" y="112" text-anchor="middle" font-size="13" fill="currentColor">카보머 젤 · 안연고</text>
<text x="615" y="132" text-anchor="middle" font-size="13" fill="currentColor" opacity=".75">카보머는 15분 간격</text>
<text x="615" y="170" text-anchor="middle" font-size="13" fill="currentColor" opacity=".75">카보머는 잠자기</text>
<text x="615" y="190" text-anchor="middle" font-size="13" fill="currentColor" opacity=".75">약 30분 전에</text>
<line x1="15" y1="215" x2="705" y2="215" stroke="currentColor" stroke-opacity=".2"/>
<text x="360" y="248" text-anchor="middle" font-size="18" font-weight="800" fill="currentColor">콘택트렌즈를 낀다면</text>
<rect x="15" y="268" width="290" height="70" rx="14" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-width="2"/>
<text x="160" y="298" text-anchor="middle" font-size="16" font-weight="800" fill="currentColor">렌즈를 빼고</text>
<text x="160" y="322" text-anchor="middle" font-size="14" fill="currentColor" opacity=".75">안약 넣기</text>
<path d="M312 303 H392" stroke="currentColor" stroke-width="2.5"/><path d="M392 296 L404 303 L392 310 Z" fill="currentColor"/>
<rect x="410" y="268" width="295" height="70" rx="14" fill="#d1291f"/>
<text x="557" y="297" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">최소 15분 뒤 렌즈 끼기</text>
<text x="557" y="321" text-anchor="middle" font-size="13" fill="#fff">벤잘코늄염화물이 든 제품</text>
</svg>` },
  },
  faq: [
    ['1회용 인공눈물, 뚜껑 닫아 두면 하루 동안 써도 되나요?', '아니요. 식약처는 2015년 재평가 뒤 1회용 점안제를 “개봉한 후에는 1회만 즉시 사용하고, 남은 액과 용기는 바로 버리도록” 기준을 바꿨어요. 보존제가 없어 뜯은 뒤에는 균이 자랄 수 있기 때문이에요.'],
    ['여러 번 쓰는 안약은 개봉 후 얼마나 쓸 수 있나요?', '보존제가 든 안약·인공눈물은 처음 연 날부터 1개월 안에 쓰도록 안내돼요. 제품 설명서에 더 짧은 기간이 있으면 그 기간을 따르고, 상자의 사용기한이 먼저 오면 그 날까지예요.'],
    ['상자에 적힌 유통기한이 남았으면 괜찮지 않나요?', '상자의 사용기한은 뜯지 않은 상태를 기준으로 한 날짜예요. 이미 뜯었다면 뜯은 뒤 기간(1회용은 한 번, 여러 번 쓰는 병은 1개월)과 상자 날짜 중 먼저 오는 날까지만 써요.'],
    ['안약 두 개를 같이 넣어도 되나요?', '처방받은 안약이라면 의사·약사 안내를 먼저 따르세요. 식약처는 다른 안약이나 안연고를 함께 쓸 때 최소 5분 간격을 두고, 카보머 젤 인공눈물은 15분 간격을 두고 가장 나중에 넣으라고 안내해요.'],
  ],
  sources: [
    ['식품의약품안전처 웹진: 인공눈물 올바른 사용법 (2024.04.16)', 'https://www.mfds.go.kr/webzine/202404/sub01.html'],
    ['정책브리핑(식약처 자료): ‘1회용 점안제’ 안전하게 사용하는 방법 (2020.09.18)', 'https://www.korea.kr/news/policyNewsView.do?newsId=148877994'],
    ['메디게이트뉴스: 1회용 점안제 재사용 불가 확정, 식약처 행정지시 (2015.12.11)', 'https://medigatenews.com/news/1471214317'],
    ['코메디닷컴: 1회용 점안제, 개봉 후 즉시 사용하고 버려야 (2015.12.11)', 'https://kormedi.com/1217117/'],
    ['메디칼타임즈: 식약처, 점안제 제품명에 ‘1회용’ 기재 의무화 (2017.02.21)', 'https://www.medicaltimes.com/Mobile/News/NewsView.html?ID=1110150'],
    ['약학정보원(health.kr) 복약 자료: 인공눈물', 'https://common.health.kr/shared/healthkr/pharmreview/인공눈물.pdf'],
    ['내 손안 서울: 남은 안약 아까워 말고 미련 없이 버려라 (보라매병원 약제부장 기고, 2011.07.15)', 'https://mediahub.seoul.go.kr/archives/188938'],
    ['한국산학기술학회논문지: 다회용 점안제의 개봉 후 안정성 평가 (2019)', 'https://koreascience.kr/article/JAKO201913457809503.do'],
  ],
},
{
  slug: 'flu-test-cost-timing',
  title: '독감 검사 비용과 시기 — 검사비가 병원마다 다른 이유, 언제 받으면 좋을까',
  h1: '독감 검사, 언제 받고 얼마나 들까요',
  desc: '의원급 독감 신속항원검사는 비급여라 병원마다 값이 달라요(평균 2만7천 원대, 중간값 3만 원 보도). 결과는 30분 안에 나오지만 음성이어도 독감을 완전히 배제할 수 없어요. 유행주의보 기간 고위험군은 검사 없이도 항바이러스제 건강보험이 적용돼요. 질병관리청 자료로 정리했어요.',
  ogSub: '비급여 검사비 · 30분 결과 · 주의보 기간 고위험군',
  on: ['/clinic', '/er', '/symptom/발열', '/symptom/감기', '/drug/200008798', '/drug/200801559', '/drug/200801562'], ingr: ['오셀타미비르'],
  date: '2026-12-04', updated: '2026-12-04',
  lead: '열이 확 오르고 온몸이 쑤시면 “독감 검사부터 받아야 하나” 고민돼요. 검사비는 얼마인지, 바로 가야 하는지, 음성이 나오면 안심해도 되는지 — <b>질병관리청 지침과 건강보험심사평가원 공개 자료를 다룬 보도</b>로 확인한 것만 모았어요. 검사를 할지, 어떤 치료를 할지는 진료한 의사가 정해요.',
  tools: [['지금 문 연 병원·의원', '/clinic'], ['밤·주말 아이 진료: 달빛어린이병원', '/moonlight'], ['지금 문 연 약국', '/'], ['가까운 응급실', '/er']],
  body: `
<div class="box"><b>먼저 알아 둘 세 가지</b>
<p style="margin:8px 0 0"><b>① 값:</b> 동네 의원의 독감 신속항원검사는 대부분 <b>비급여</b>라 병원이 값을 정해요. 공개 자료를 다룬 보도에서 평균은 <b>2만7천 원대</b>, 중간값은 <b>3만 원</b>이었어요.<br>
<b>② 결과:</b> 코나 목에서 검체를 채취해 <b>30분 안에</b> 결과가 나와요. 다만 <b>음성이어도 독감이 아니라고 단정할 수는 없어요.</b><br>
<b>③ 지금은 유행주의보 기간:</b> 2026년 9월 11일 발령됐어요. 이 기간에는 아이·임신부·65세 이상·만성질환자 같은 <b>고위험군</b>이 독감 의심 증상만으로도 항바이러스제에 건강보험이 적용돼요.</p></div>

<h2>독감 검사는 어떤 검사인가요?</h2>
<p>동네 병원에서 흔히 하는 독감 검사는 <b>신속항원검사</b>예요. 면봉으로 코 깊숙한 곳이나 목에서 검체를 채취해 바로 진료실에서 확인해요. 질병관리청 지침은 이 검사가 “진료실에서 30분 이내에 진단”할 수 있어 <b>치료제를 쓸지 빨리 정할 수 있다</b>는 점을 장점으로 꼽아요.</p>
<p>그 대신 바이러스 유전자를 찾는 <b>PCR(유전자 검출) 검사</b>보다 <b>민감도가 낮아요</b>. 실제로 독감인데도 음성으로 나올 수 있다는 뜻이에요. 그래서 질병관리청은 신속항원검사가 음성이어도 감염을 완전히 배제할 수 없고, 필요하면 유전자 검사를 하라고 안내해요. 어떤 검사를 할지는 증상과 상황을 보고 의사가 정해요.</p>

{{fig:timeline}}

<h2>언제 병원에 가면 좋을까요?</h2>
<p>정해진 “검사 받는 시각”이 따로 있는 건 아니에요. 다만 질병관리청 지침은 독감 항바이러스제가 <b>증상이 나타나고 48시간 안에</b> 투약할 때 효과가 있다고 설명해요. 그래서 갑자기 열이 오르고 근육통·오한이 함께 오는 등 독감이 의심되면, <b>며칠 참다가 가기보다 일찍 진료를 받는 편</b>이 치료 선택지를 넓혀 줘요.</p>
<p>특히 아래에 해당하는 사람은 고위험군이라, 증상이 심하지 않아 보여도 일찍 진료받는 것이 좋아요. 질병관리청 지침은 이런 경우 항바이러스제를 <b>일찍 쓰도록 권고</b>해요.</p>
<ul>
<li>9세 이하 어린이, 65세 이상 어르신</li>
<li>임신 중이거나 출산한 지 2주가 안 된 산모</li>
<li>면역력이 떨어진 사람, 당뇨·심장·폐·콩팥 질환 같은 지병이 있는 사람</li>
</ul>
<p>검사가 음성으로 나왔는데 열이 내리지 않거나 증상이 더 심해지면, “독감 아니래”로 끝내지 말고 다시 진료를 받으세요. 밤이나 주말에 아이가 아프면 <a href="/moonlight">달빛어린이병원</a>, 어른은 <a href="/clinic">지금 문 연 병원·의원</a>에서 찾을 수 있어요.</p>

<div class="box" style="background:var(--redbg);border-left:6px solid var(--red)"><b>검사를 기다릴 때가 아니에요 — 바로 119</b>
<ul style="margin:8px 0 0;padding-left:18px">
<li>숨쉬기 힘들거나 입술이 파래질 때</li>
<li>의식이 흐리거나 깨워도 잘 반응하지 않을 때, 경련이 멈추지 않을 때</li>
<li>생후 3개월이 안 된 아기에게 열이 날 때</li>
</ul>
<p style="margin:10px 0 0"><a class="btn red" href="tel:119">119 전화</a> <a class="btn" href="/er">가까운 응급실</a></p></div>

<h2>검사비는 왜 병원마다 다를까요?</h2>
<p>신속항원검사는 동네 의원에서 대부분 <b>건강보험이 적용되지 않는 비급여</b>로 받아요. 비급여는 병원이 스스로 값을 정하기 때문에 같은 동네에서도 차이가 나요. 보건복지부·건강보험심사평가원이 공개한 2026년 비급여 진료비용을 다룬 보도에서 인플루엔자 A·B 항원검사의 <b>전체 평균은 2만7,400원</b>이었고, 2025년 초 보도에서도 의원급 <b>평균 2만7,362원, 중간값 3만 원</b>이었어요. 온 가족이 함께 검사하면 사람 수만큼 늘어나요.</p>
{{fig:cost}}
<p>헷갈리기 쉬운 부분은 <b>검사비와 치료제 값이 따로</b>라는 점이에요. 먹는 항바이러스제(오셀타미비르 성분, 예: 타미플루)는 평상시에는 <b>신속항원검사나 PCR로 양성이 확인돼야</b> 건강보험이 적용돼요. 그런데 <b>유행주의보가 발령된 기간에는 고위험군</b>이라면 의사 판단에 따라 검사 없이 임상 증상만으로도 항바이러스제(먹는 오셀타미비르, 흡입하는 자나미비르)에 건강보험이 적용돼요. 2026-2027절기 주의보는 2026년 9월 11일에 발령됐어요.</p>
<p>병원에서 권하는 <b>수액·주사 치료</b>는 비급여인 경우가 많아 값 차이가 더 커요. 주사 치료제는 비싼 곳은 15만 원에 이른다는 보도도 있었어요. 받기 전에 “비급여인가요, 얼마인가요?”라고 물어보는 건 전혀 실례가 아니에요. 처방약은 효과·부작용을 따져 의사가 고르는 것이니, 값만 보고 고르지 말고 궁금한 점을 진료실에서 물어보세요.</p>

<h2>우리 동네 검사비, 미리 확인하는 법</h2>
<p>건강보험심사평가원은 병원별 비급여 가격을 공개해요. 집에서 이렇게 찾아볼 수 있어요.</p>
<ol>
<li>심평원 누리집(hira.or.kr) 또는 휴대폰 앱 <b>‘건강e음’</b>을 열어요.</li>
<li><b>‘비급여 진료비 정보’</b>에 들어가요(독감철에는 ‘독감 신속항원검사 조회’ 바로가기가 생기기도 해요).</li>
<li>지역을 고르고 <b>‘독감’ 또는 ‘인플루엔자’</b>를 입력하면 병원별 가격이 나와요.</li>
</ol>
<p class="note">공개 가격은 병원이 신고한 시점 기준이라 지금 값과 다를 수 있어요. 가기 전에 전화로 한 번 더 확인하면 가장 정확해요.</p>

<h2>검사 뒤, 약은 이렇게 챙기세요</h2>
<p>독감으로 확인돼 항바이러스제를 처방받았다면, 특히 아이·청소년은 먹는 동안 보호자가 꼭 지켜야 할 점이 있어요. <a href="/guide/tamiflu">타미플루를 처방받았다면 꼭 알아야 할 것</a>에 식약처 안내를 정리해 두었어요. 열이 나서 해열제나 종합감기약을 함께 먹는다면 같은 성분이 겹치지 않는지 <a href="/check">같이 먹어도 되나요?</a>에서 확인하고, 아이 해열제 간격은 <a href="/fever">해열제 교차복용 안내</a>를 참고하세요. 처방전을 들고 갈 약국은 <a href="/">지금 문 연 약국</a>에서 찾을 수 있어요.</p>
<p>독감은 예방접종으로 미리 대비할 수 있어요. 질병관리청은 10~12월을 접종 권장 시기로 안내하고, 2026-2027절기 국가예방접종은 2027년 4월 30일까지 진행돼요. 아직 맞지 않았다면 지금이라도 늦지 않아요.</p>`,
  figs: {
    timeline: { alt: '독감 의심부터 검사 결과까지 흐름 그림: 갑작스러운 고열·근육통으로 독감 의심, 진료 후 신속항원검사(코·목 검체, 약 30분), 결과가 양성이면 의사가 치료 결정, 음성이어도 독감을 완전히 배제할 수 없어 증상이 계속되면 다시 진료(필요하면 PCR). 아래 막대: 항바이러스제는 증상 시작 후 48시간 안에 투약할 때 효과.', cap: '음성 결과가 “독감 아님”을 보장하지는 않아요. 직접 그린 그림 · 질병관리청 2026-2027절기 인플루엔자 지침 기준',
      svg: `<svg viewBox="0 0 720 360" xmlns="http://www.w3.org/2000/svg" font-family="inherit">
<rect x="15" y="20" width="190" height="110" rx="16" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-width="2"/>
<text x="110" y="62" text-anchor="middle" font-size="19" font-weight="800" fill="currentColor">독감 의심</text>
<text x="110" y="90" text-anchor="middle" font-size="14" fill="currentColor" opacity=".75">갑자기 고열</text>
<text x="110" y="112" text-anchor="middle" font-size="14" fill="currentColor" opacity=".75">근육통·오한</text>
<path d="M210 75 H250" stroke="currentColor" stroke-width="2.5"/><path d="M250 68 L262 75 L250 82 Z" fill="currentColor"/>
<rect x="265" y="20" width="190" height="110" rx="16" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-width="2"/>
<text x="360" y="62" text-anchor="middle" font-size="19" font-weight="800" fill="currentColor">신속항원검사</text>
<text x="360" y="90" text-anchor="middle" font-size="14" fill="currentColor" opacity=".75">코·목에서 검체 채취</text>
<text x="360" y="112" text-anchor="middle" font-size="14" fill="currentColor" opacity=".75">결과 약 30분</text>
<path d="M460 55 L505 40" stroke="currentColor" stroke-width="2.5"/><path d="M460 95 L505 110" stroke="currentColor" stroke-width="2.5"/>
<rect x="510" y="10" width="195" height="62" rx="14" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-width="2"/>
<text x="607" y="36" text-anchor="middle" font-size="17" font-weight="800" fill="currentColor">양성</text>
<text x="607" y="58" text-anchor="middle" font-size="13" fill="currentColor" opacity=".75">의사가 치료 결정</text>
<rect x="510" y="80" width="195" height="62" rx="14" fill="none" stroke="#d1291f" stroke-width="2.5"/>
<text x="607" y="106" text-anchor="middle" font-size="17" font-weight="800" fill="#d1291f">음성이어도</text>
<text x="607" y="128" text-anchor="middle" font-size="13" fill="currentColor">독감 완전 배제는 아니에요</text>
<text x="607" y="166" text-anchor="middle" font-size="13" fill="currentColor" opacity=".75">증상 계속되면 다시 진료</text>
<text x="607" y="186" text-anchor="middle" font-size="13" fill="currentColor" opacity=".75">(필요하면 PCR 검사)</text>
<text x="360" y="232" text-anchor="middle" font-size="16" font-weight="800" fill="currentColor">항바이러스제가 효과 있는 시간</text>
<rect x="40" y="250" width="440" height="34" rx="10" fill="#d1291f"/>
<text x="260" y="273" text-anchor="middle" font-size="15" font-weight="800" fill="#fff">증상 시작 후 48시간 안</text>
<rect x="480" y="250" width="200" height="34" rx="10" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-width="2" stroke-dasharray="6 5"/>
<text x="580" y="273" text-anchor="middle" font-size="14" fill="currentColor" opacity=".7">그 뒤</text>
<g font-size="13" fill="currentColor" opacity=".75" text-anchor="middle"><text x="40" y="306">0시간</text><text x="260" y="306">24시간</text><text x="480" y="306">48시간</text></g>
<text x="360" y="340" text-anchor="middle" font-size="14" fill="currentColor">그래서 독감이 의심되면 며칠 참기보다 일찍 진료받는 편이 좋아요</text>
</svg>` },
    cost: { alt: '독감 진료비가 나뉘는 그림. 왼쪽 상자 평상시: 신속항원검사는 의원급 대부분 비급여(보도된 평균 2만7천 원대, 중간값 3만 원), 먹는 항바이러스제는 검사로 양성이 확인되면 건강보험 적용, 수액·주사 치료는 비급여가 많아 병원마다 차이 큼. 오른쪽 상자 유행주의보 기간 고위험군(9세 이하, 65세 이상, 임신부·출산 2주 이내, 만성질환·면역저하): 검사 없이 의심 증상만으로도 항바이러스제(오셀타미비르, 자나미비르) 건강보험 적용. 2026-2027절기 주의보는 2026년 9월 11일 발령.', cap: '검사비·약값·주사비는 따로 계산돼요. 직접 그린 그림 · 질병관리청 지침, 심평원 비급여 공개 자료 보도 기준',
      svg: `<svg viewBox="0 0 720 400" xmlns="http://www.w3.org/2000/svg" font-family="inherit">
<rect x="15" y="15" width="335" height="370" rx="18" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-width="2"/>
<text x="182" y="52" text-anchor="middle" font-size="20" font-weight="800" fill="currentColor">평상시</text>
<text x="40" y="96" font-size="16" font-weight="800" fill="currentColor">신속항원검사</text>
<text x="40" y="120" font-size="14" fill="currentColor" opacity=".8">의원급 대부분 비급여</text>
<text x="40" y="142" font-size="14" fill="currentColor" opacity=".8">평균 2만7천 원대 · 중간값 3만 원</text>
<line x1="40" y1="164" x2="325" y2="164" stroke="currentColor" stroke-opacity=".2"/>
<text x="40" y="196" font-size="16" font-weight="800" fill="currentColor">먹는 항바이러스제</text>
<text x="40" y="220" font-size="14" fill="currentColor" opacity=".8">검사로 양성이 확인되면</text>
<text x="40" y="242" font-size="14" fill="currentColor" opacity=".8">건강보험 적용</text>
<line x1="40" y1="264" x2="325" y2="264" stroke="currentColor" stroke-opacity=".2"/>
<text x="40" y="296" font-size="16" font-weight="800" fill="currentColor">수액·주사 치료</text>
<text x="40" y="320" font-size="14" fill="currentColor" opacity=".8">비급여가 많아요</text>
<text x="40" y="342" font-size="14" fill="currentColor" opacity=".8">병원마다 값 차이가 커요</text>
<rect x="370" y="15" width="335" height="370" rx="18" fill="none" stroke="#d1291f" stroke-width="2.5"/>
<text x="537" y="52" text-anchor="middle" font-size="20" font-weight="800" fill="#d1291f">유행주의보 기간</text>
<text x="537" y="76" text-anchor="middle" font-size="14" fill="currentColor" opacity=".75">2026년 9월 11일 발령</text>
<text x="395" y="116" font-size="16" font-weight="800" fill="currentColor">고위험군이라면</text>
<text x="395" y="142" font-size="14" fill="currentColor" opacity=".8">· 9세 이하 어린이 · 65세 이상</text>
<text x="395" y="164" font-size="14" fill="currentColor" opacity=".8">· 임신부 · 출산 2주 이내</text>
<text x="395" y="186" font-size="14" fill="currentColor" opacity=".8">· 만성질환 · 면역저하 등</text>
<rect x="390" y="210" width="295" height="104" rx="14" fill="#d1291f"/>
<text x="537" y="242" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">검사 없이 의심 증상만으로도</text>
<text x="537" y="268" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">항바이러스제 건강보험 적용</text>
<text x="537" y="294" text-anchor="middle" font-size="13" fill="#fff">오셀타미비르 · 자나미비르 (의사 판단)</text>
<text x="537" y="344" text-anchor="middle" font-size="14" fill="currentColor" opacity=".8">검사를 할지는 진료한 의사가 정해요</text>
</svg>` },
  },
  faq: [
    ['독감 검사비는 얼마인가요?', '동네 의원의 신속항원검사는 대부분 비급여라 병원마다 달라요. 보건복지부·심평원 공개 자료를 다룬 보도에서 평균은 2만7천 원대, 중간값은 3만 원이었어요. 심평원 누리집이나 건강e음 앱의 비급여 진료비 정보에서 ‘독감’으로 검색하면 병원별 가격을 볼 수 있어요.'],
    ['독감 검사가 음성이면 독감이 아닌 건가요?', '꼭 그렇지는 않아요. 질병관리청은 신속항원검사가 유전자 검사보다 민감도가 낮아 음성이어도 감염을 완전히 배제할 수 없다고 안내해요. 증상이 계속되거나 심해지면 다시 진료를 받으세요.'],
    ['검사를 안 해도 타미플루를 처방받을 수 있나요?', '처방은 의사가 판단해요. 건강보험 기준으로는 평상시엔 검사로 양성이 확인돼야 하지만, 유행주의보 기간에는 아이·임신부·65세 이상·만성질환자 같은 고위험군이 의심 증상만으로도 항바이러스제에 건강보험이 적용돼요.'],
    ['언제 병원에 가야 하나요?', '정해진 시각은 없지만, 항바이러스제는 증상 시작 48시간 안에 쓸 때 효과가 있다고 안내돼요. 독감이 의심되면 일찍 진료받는 편이 좋고, 숨쉬기 힘들거나 의식이 흐리면 바로 119에 전화하세요.'],
  ],
  sources: [
    ['질병관리청 보도자료: 2026-2027절기 인플루엔자 유행주의보 발령 (2026.09.11)', 'https://www.kdca.go.kr/bbs/kdca/42/312593/artclView.do'],
    ['질병관리청: 2026-2027절기 인플루엔자 관리 지침(신속항원검사·48시간·요양급여 기준)', 'https://kdca.go.kr/bbs/kdca/55/310106/download.do'],
    ['데일리팜: 심평원 “비급여 독감 검사 가격 손쉽게 확인 가능”', 'https://m.dailypharm.com/user/news/9139'],
    ['데일리메디: 2026년 비급여 진료비용 공개, 인플루엔자 항원검사 평균 2만7400원 (2026.09.03)', 'https://dailymedi.com/news/news_view.php?wr_id=940100'],
    ['경향신문: 독감 검사비 의원급 평균 2만7362원·중간값 3만원 (2025.02.08)', 'https://www.khan.co.kr/article/202502080700011'],
    ['SBS Biz: 독감 검사비 천차만별, 비급여라 병원이 가격 책정 (2025.01.17)', 'https://biz.sbs.co.kr/article/20000213343'],
  ],
},
{
  slug: 'sore-throat-medicine',
  title: '목감기약 성분별 정리 — 삼키는 약·트로키·스프레이, 겹치지 않게 고르는 법',
  h1: '목감기약, 성분별로 이렇게 달라요',
  desc: '목감기약은 삼키는 해열진통제, 녹여 먹는 트로키(플루르비프로펜·세틸피리디늄·암브록솔), 뿌리거나 헹구는 약(포비돈요오드·벤지다민)으로 나뉘어요. 성분별 차이, 트로키 12세 이상·하루 5개·3일 기준, 진통제 겹침 주의를 정리했어요.',
  ogSub: '삼키는 약 · 녹여 먹는 약 · 뿌리는 약',
  on: ['/symptom/인후통', '/symptom/감기', '/symptom/기침', '/ingredient/이부프로펜'], ingr: ['플루르비프로펜', '세틸피리디늄', '벤지다민', '포비돈요오드', '암브록솔'],
  date: '2026-12-02', updated: '2026-12-02',
  lead: '약국에서 “목감기약 주세요”라고 하면 약사가 먼저 묻는 게 있어요. <b>열이 나는지, 목만 따가운지, 가래가 있는지</b>예요. 목감기약은 한 가지 약이 아니라 <b>성분과 쓰는 방법이 다른 여러 약</b>이라서, 내 증상과 지금 먹는 약을 알면 고르기 쉬워져요.',
  tools: [['목 아플 때 먹는 약 목록', '/symptom/%EC%9D%B8%ED%9B%84%ED%86%B5'], ['같이 먹어도 되나요?', '/check'], ['이부프로펜 들어간 약', '/ingredient/%EC%9D%B4%EB%B6%80%ED%94%84%EB%A1%9C%ED%8E%9C'], ['지금 문 연 약국', '/']],
  body: `
<div class="box"><b>한눈에 보기</b>
<p style="margin:8px 0 0">목감기약은 <b>쓰는 방법</b>으로 세 가지로 나눌 수 있어요. ① 삼켜서 몸 전체에 작용하는 <b>해열진통제·종합감기약</b>, ② 입안에서 천천히 녹이는 <b>트로키</b>, ③ 목에 직접 뿌리거나 헹구는 <b>스프레이·가글</b>. 서로 다른 무리끼리 같이 쓰는 경우가 많지만, <b>소염진통 성분이 두 번 들어가지 않게</b> 하는 것이 가장 중요해요.</p></div>

<h2>먼저 내 증상부터 나눠 보세요</h2>
<p><b>열이 나고 몸살 기운이 있다면</b> 목만의 문제가 아니라 몸 전체 증상이라, 삼키는 해열진통제가 먼저 떠오르는 경우예요. 아세트아미노펜이나 이부프로펜·덱시부프로펜 같은 성분이에요.</p>
<p><b>열은 없는데 침 삼킬 때 목이 따갑다면</b> 목에 직접 닿는 트로키나 스프레이를 쓰는 경우가 많아요. 약이 목 점막에 머물러 작용하도록 만든 제형이에요.</p>
<p><b>가래가 끼고 기침이 난다면</b> 가래를 묽게 하는 성분(암브록솔, 브롬헥신, 구아이페네신 등)이나 기침 성분(덱스트로메토르판 등)이 든 약을 봐요. 이런 성분은 종합감기약에 섞여 있는 경우가 많아서, 이미 감기약을 먹고 있다면 겹치는지부터 확인하세요.</p>

{{fig:route}}

<h2>성분 하나씩 살펴보기</h2>
<h3>삼키는 약: 아세트아미노펜·이부프로펜·덱시부프로펜</h3>
<p>열과 목 통증을 함께 줄이는 해열진통제예요. 이 중 <b>이부프로펜·덱시부프로펜</b>은 염증도 줄이는 비스테로이드성 소염진통제(NSAID)라서, 위가 약하거나 신장 기능이 떨어진 분, 임신 중인 분은 먹기 전에 의사·약사와 상의해야 해요. 아세트아미노펜은 감기약 여러 곳에 숨어 있어 겹치기 쉬운 성분이에요(<a href="/guide/cold-medicine-acetaminophen">해열제와 종합감기약 겹침</a> 글 참고).</p>

<h3>녹여 먹는 트로키 ① 플루르비프로펜</h3>
<p>스트렙실 같은 트로키에 든 성분으로, 이부프로펜과 같은 <b>소염진통제(NSAID) 계열</b>이에요. 약학정보원 자료와 언론 보도에 따르면 <b>12세 이상</b>이 <b>3~6시간 간격으로 한 개씩</b>, <b>하루 5개까지</b>, <b>3일까지</b> 쓰도록 안내돼요. 씹거나 삼키지 말고 입안에서 천천히 녹여야 해요.</p>
{{fig:days}}
<p>가장 흔한 실수는 <b>트로키를 먹으면서 이부프로펜·나프록센·덱시부프로펜·아스피린 같은 다른 소염진통제를 함께 먹는 것</b>이에요. 같은 계열이 겹치면 위장과 신장에 부담이 커져요. <b>임신 후기</b>에는 쓰지 않고, 그 전이라도 임신 중이면 의료진과 먼저 상의하세요. 아스피린이나 다른 진통제를 먹고 천식·두드러기가 생긴 적이 있다면 약사에게 꼭 말하세요.</p>

<h3>녹여 먹는 트로키 ② 세틸피리디늄</h3>
<p>입안과 목을 <b>살균·소독</b>하는 성분이에요. 진통제 계열이 아니어서 플루르비프로펜과는 작용이 달라요. 단일 성분 제품과 다른 성분을 섞은 복합 제품(예: 미놀에프)이 있고, 나이에 따라 먹는 간격이 정해져 있으니 상자 설명서를 확인하세요.</p>

<h3>녹여 먹는 트로키 ③ 암브록솔</h3>
<p>가래를 묽게 해 잘 나오게 돕는 성분을 트로키로 만든 것이에요. 약학정보원 자료에선 12세 이상, 3일을 넘기지 않도록 안내해요. 암브록솔은 먹는 기침·가래약에도 많이 들어 있어서, 두 가지를 같이 쓰면 성분이 겹칠 수 있어요.</p>

<h3>뿌리는 약: 포비돈요오드 스프레이</h3>
<p>상처 소독약으로 알려진 포비돈요오드를 목에 뿌리도록 만든 약이에요(예: 베타딘 인후스프레이). <b>요오드</b>가 들어 있어서 <b>갑상선 질환이 있는 분, 임신·수유 중인 분</b>은 쓰기 전에 의사·약사와 상의해야 해요. 약학정보원 자료는 1주일 넘게 계속 쓰지 말라고 안내해요.</p>

<h3>뿌리거나 헹구는 약: 벤지다민 스프레이·가글</h3>
<p>목 점막에 직접 닿아 통증과 염증을 줄이는 성분이에요(예: 탄툼). 가글액은 <b>삼키지 말고 꼭 뱉어야</b> 해요. 입안이 얼얼하거나 화끈거리는 느낌이 생길 수 있어요.</p>

<h3>생약 성분: 길경·감초 등</h3>
<p>도라지 뿌리인 길경, 감초 같은 생약은 목·기침 약의 복합 성분으로 쓰여요. 생약이라도 의약품이라 다른 약과 함께 먹을 땐 약사에게 지금 먹는 약을 알려 주세요.</p>

<h2>겹치는지 이렇게 확인하세요</h2>
<p>예를 들어 몸살 기운에 <b>이부프로펜이 든 종합감기약</b>을 먹고 있는데, 저녁에 목이 너무 아파 플루르비프로펜 트로키를 사려고 한다고 해 볼게요. 둘 다 소염진통 계열이라 같이 쓰기 전에 약사와 상의해야 하는 조합이에요. 반대로 같은 상황에서 <b>세틸피리디늄 트로키</b>나 <b>목 스프레이</b>는 작용이 달라서 약사가 함께 권하는 경우가 있어요.</p>
<p>집에 있는 약의 성분이 헷갈리면 <a href="/check">같이 먹어도 되나요?</a>에 약 이름을 넣어 보세요. 겹치는 성분과 함께 먹으면 안 되는 조합(DUR)을 알려 줘요. <a href="/ingredient/%EC%9D%B4%EB%B6%80%ED%94%84%EB%A1%9C%ED%8E%9C">이부프로펜 들어간 약</a>, <a href="/ingredient/%EB%8D%B1%EC%8B%9C%EB%B6%80%ED%94%84%EB%A1%9C%ED%8E%9C">덱시부프로펜 들어간 약</a> 목록에서 내 약이 있는지 찾아볼 수도 있어요. 목에 쓰는 약 전체는 <a href="/symptom/%EC%9D%B8%ED%9B%84%ED%86%B5">목 아플 때 먹는 약</a>에서 볼 수 있어요.</p>

<h2>목캔디와 트로키는 달라요</h2>
<p>트로키와 인후 스프레이는 <b>일반의약품</b>이라 약국에서 사요. 편의점에서 파는 목캔디·사탕은 대부분 의약품이 아니어서 목을 촉촉하게 해 줄 뿐 치료 성분이 든 약과는 달라요. 밤늦게 약국이 닫았다면 <a href="/">지금 문 연 약국</a>을 찾거나, 해열진통제는 <a href="/convenience">편의점 상비약</a>에서 살 수 있어요.</p>

<div class="box" style="background:var(--warnbg);border-left:6px solid var(--warn)"><b>이럴 땐 약보다 진료가 먼저</b>
<ul style="margin:8px 0 0;padding-left:18px">
<li>38℃ 넘는 열이 3일 넘게 이어지거나, <b>침도 삼키기 힘들 만큼</b> 아플 때</li>
<li>목 통증이 3일 넘게 나아지지 않거나, 가벼운 통증이라도 2주 넘게 계속될 때</li>
<li>약을 쓰는 중 검은 변, 피를 토함, 심한 복통이 생길 때(바로 멈추고 진료)</li>
<li>어린아이·어르신, 지병이 있는 분은 약을 고르기 전에 의사·약사와 먼저 상의하세요.</li>
</ul>
<p style="margin:10px 0 0"><b>숨쉬기 힘들거나 의식이 흐리면</b> 바로 <a href="tel:119">119</a>에 전화하세요. <a href="/er">가까운 응급실 보기</a></p></div>`,
  figs: {
    route: { alt: '목감기약을 쓰는 방법별로 나눈 그림: 삼키는 약(몸 전체에 작용: 아세트아미노펜, 이부프로펜, 덱시부프로펜, 종합감기약 속 성분), 녹여 먹는 트로키(목에 오래 머묾: 플루르비프로펜-진통소염, 세틸피리디늄-살균, 암브록솔-가래), 뿌리거나 헹구는 약(목 표면에 닿음: 포비돈요오드-살균, 벤지다민-진통소염, 가글은 뱉기). 아래 주의: 이부프로펜 계열과 플루르비프로펜 트로키는 둘 다 소염진통제라 함께 쓰기 전에 약사와 상의.', cap: '같은 소염진통 계열이 두 번 들어가지 않게 하는 게 핵심이에요. 직접 그린 그림 · 약학정보원 자료 기준',
      svg: `<svg viewBox="0 0 720 380" xmlns="http://www.w3.org/2000/svg" font-family="inherit">
<rect x="15" y="20" width="220" height="250" rx="18" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-width="2"/>
<text x="125" y="58" text-anchor="middle" font-size="20" font-weight="800" fill="currentColor">삼키는 약</text>
<text x="125" y="84" text-anchor="middle" font-size="14" fill="currentColor" opacity=".7">몸 전체에 작용해요</text>
<text x="125" y="132" text-anchor="middle" font-size="16" fill="currentColor">아세트아미노펜</text>
<text x="125" y="162" text-anchor="middle" font-size="16" font-weight="700" fill="#d1291f">이부프로펜</text>
<text x="125" y="192" text-anchor="middle" font-size="16" font-weight="700" fill="#d1291f">덱시부프로펜</text>
<text x="125" y="236" text-anchor="middle" font-size="14" fill="currentColor" opacity=".7">종합감기약 속 성분</text>
<rect x="250" y="20" width="220" height="250" rx="18" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-width="2"/>
<text x="360" y="58" text-anchor="middle" font-size="20" font-weight="800" fill="currentColor">녹여 먹는 트로키</text>
<text x="360" y="84" text-anchor="middle" font-size="14" fill="currentColor" opacity=".7">목에 오래 머물러요</text>
<text x="360" y="132" text-anchor="middle" font-size="16" font-weight="700" fill="#d1291f">플루르비프로펜</text>
<text x="360" y="152" text-anchor="middle" font-size="13" fill="currentColor" opacity=".7">진통·소염</text>
<text x="360" y="186" text-anchor="middle" font-size="16" fill="currentColor">세틸피리디늄</text>
<text x="360" y="206" text-anchor="middle" font-size="13" fill="currentColor" opacity=".7">살균</text>
<text x="360" y="238" text-anchor="middle" font-size="16" fill="currentColor">암브록솔</text>
<text x="360" y="258" text-anchor="middle" font-size="13" fill="currentColor" opacity=".7">가래</text>
<rect x="485" y="20" width="220" height="250" rx="18" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-width="2"/>
<text x="595" y="58" text-anchor="middle" font-size="20" font-weight="800" fill="currentColor">뿌리거나 헹구는 약</text>
<text x="595" y="84" text-anchor="middle" font-size="14" fill="currentColor" opacity=".7">목 표면에 닿아요</text>
<text x="595" y="132" text-anchor="middle" font-size="16" fill="currentColor">포비돈요오드</text>
<text x="595" y="152" text-anchor="middle" font-size="13" fill="currentColor" opacity=".7">살균 · 갑상선 질환 주의</text>
<text x="595" y="186" text-anchor="middle" font-size="16" fill="currentColor">벤지다민</text>
<text x="595" y="206" text-anchor="middle" font-size="13" fill="currentColor" opacity=".7">진통·소염</text>
<text x="595" y="244" text-anchor="middle" font-size="14" fill="currentColor" opacity=".7">가글은 삼키지 말고 뱉기</text>
<rect x="15" y="292" width="690" height="74" rx="16" fill="#d1291f"/>
<text x="360" y="324" text-anchor="middle" font-size="18" font-weight="800" fill="#fff">빨간 글씨 성분은 모두 소염진통제(NSAID) 계열</text>
<text x="360" y="350" text-anchor="middle" font-size="15" fill="#fff">서로 같이 쓰기 전에 약사와 상의하세요</text>
</svg>` },
    days: { alt: '플루르비프로펜 트로키 쓰는 법 그림: 12세 이상, 1일째·2일째·3일째 각각 하루 최대 5개(동그라미 5개), 4일째에는 멈추고 약사·의사와 상담. 한 개 먹고 3~6시간 뒤 다음 개, 씹지 말고 천천히 녹이기, 다른 소염진통제와 함께 쓰지 않기.', cap: '나아지지 않으면 늘려 먹지 말고 진료를 받으세요. 직접 그린 그림 · 약학정보원 자료·언론 보도 기준',
      svg: `<svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg" font-family="inherit">
<text x="360" y="34" text-anchor="middle" font-size="19" font-weight="800" fill="currentColor">플루르비프로펜 트로키 (12세 이상)</text>
<g font-size="18" font-weight="800" fill="currentColor" text-anchor="middle">
<rect x="20" y="56" width="155" height="150" rx="14" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-width="2"/><text x="97" y="92">1일째</text>
<rect x="195" y="56" width="155" height="150" rx="14" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-width="2"/><text x="272" y="92">2일째</text>
<rect x="370" y="56" width="155" height="150" rx="14" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-width="2"/><text x="447" y="92">3일째</text>
</g>
<g fill="none" stroke="currentColor" stroke-width="2">
<circle cx="41" cy="134" r="10"/><circle cx="69" cy="134" r="10"/><circle cx="97" cy="134" r="10"/><circle cx="125" cy="134" r="10"/><circle cx="153" cy="134" r="10"/>
<circle cx="216" cy="134" r="10"/><circle cx="244" cy="134" r="10"/><circle cx="272" cy="134" r="10"/><circle cx="300" cy="134" r="10"/><circle cx="328" cy="134" r="10"/>
<circle cx="391" cy="134" r="10"/><circle cx="419" cy="134" r="10"/><circle cx="447" cy="134" r="10"/><circle cx="475" cy="134" r="10"/><circle cx="503" cy="134" r="10"/>
</g>
<g font-size="14" fill="currentColor" opacity=".75" text-anchor="middle"><text x="97" y="184">하루 5개까지</text><text x="272" y="184">하루 5개까지</text><text x="447" y="184">하루 5개까지</text></g>
<rect x="545" y="56" width="155" height="150" rx="14" fill="#d1291f"/>
<text x="622" y="92" text-anchor="middle" font-size="18" font-weight="800" fill="#fff">4일째</text>
<text x="622" y="138" text-anchor="middle" font-size="18" font-weight="900" fill="#fff">멈추고</text>
<text x="622" y="174" text-anchor="middle" font-size="14" fill="#fff">약사·의사 상담</text>
<text x="360" y="246" text-anchor="middle" font-size="15" fill="currentColor">한 개 먹고 3~6시간 뒤에 다음 개 · 씹지 말고 천천히 녹여요</text>
<text x="360" y="276" text-anchor="middle" font-size="14" font-weight="700" fill="#d1291f">아스피린·이부프로펜 등 다른 소염진통제와 함께 쓰지 않아요</text>
</svg>` },
  },
  faq: [
    ['목감기약과 종합감기약을 같이 먹어도 되나요?', '종류에 따라 달라요. 종합감기약에 이부프로펜 같은 소염진통제가 들어 있다면 플루르비프로펜 트로키와는 같은 계열이 겹쳐요. 살균 성분 트로키나 목 스프레이는 작용이 달라 함께 쓰는 경우가 있어요. 먹기 전에 약사에게 지금 먹는 약을 보여 주세요.'],
    ['스트렙실 같은 트로키는 하루에 몇 개까지 먹나요?', '플루르비프로펜 트로키는 12세 이상이 3~6시간 간격으로 한 개씩, 하루 5개까지, 3일까지 쓰도록 안내돼요. 씹지 말고 천천히 녹이세요. 제품 설명서를 함께 확인하세요.'],
    ['목 스프레이는 아무나 써도 되나요?', '포비돈요오드 스프레이는 요오드가 들어 있어 갑상선 질환이 있거나 임신·수유 중이면 쓰기 전에 의사·약사와 상의해야 해요. 벤지다민 가글액은 삼키지 말고 뱉어야 해요.'],
    ['목캔디로 목감기약을 대신할 수 있나요?', '편의점 목캔디는 대부분 의약품이 아니라 목을 촉촉하게 할 뿐이에요. 통증·염증을 줄이는 트로키와 인후 스프레이는 약국에서 파는 일반의약품이에요.'],
  ],
  sources: [
    ['약학정보원 팜리뷰: 목감기약 (분류·주의사항)', 'https://common.health.kr/shared/healthkr/pharmreview/%EB%AA%A9%EA%B0%90%EA%B8%B0%EC%95%BD.pdf'],
    ['약학정보원 팜리뷰: 인후염약 (트로키·스프레이·가글 용법)', 'https://common.health.kr/shared/healthkr/pharmreview/%EC%9D%B8%ED%9B%84%EC%97%BC%EC%95%BD.pdf'],
    ['약학정보원: 플루르비프로펜 (12세 이상, 하루 5개, 최대 3일)', 'https://common.health.kr/shared/healthkr/pharmreview/%ED%94%8C%EB%A3%A8%EB%A5%B4%EB%B9%84%ED%94%84%EB%A1%9C%ED%8E%9C(flurbiprofen)(0).pdf'],
    ['약학정보원: 포비돈요오드 (갑상선·임부 주의)', 'https://common.health.kr/shared/healthkr/pharmreview/%ED%8F%AC%EB%B9%84%EB%8F%88%EC%9A%94%EC%98%A4%EB%93%9C(povidone%20iodine).pdf'],
    ['코메디닷컴: 목 아플 때 트로키, 하루 5정·3일 이내 (2026.08.20)', 'https://kormedi.com/2848746/'],
    ['데일리팜: 스트렙실 복약지도, 12세 이상·하루 5개 (2023.01.30)', 'https://dailypharm.com/user/news/31839'],
  ],
},
{
  slug: 'maxibufen',
  title: '맥시부펜 시럽 성분·간격·교차복용 — 맥시부펜이라고 다 같은 성분이 아니에요',
  h1: '맥시부펜, 이름은 같아도 성분이 달라요',
  desc: '맥시부펜 시럽은 덱시부프로펜이지만, 맥시부펜 노즈·콜드·코프 연질캡슐은 이부프로펜이 든 감기약이에요. 성분 차이, 먹이는 간격, 부루펜과 교차복용하면 안 되는 이유를 식약처 안내로 정리했어요.',
  ogSub: '시럽은 덱시부프로펜, 콜드·노즈·코프는 이부프로펜',
  on: ['/fever', '/ingredient/덱시부프로펜', '/ingredient/이부프로펜', '/symptom/발열'], ingr: ['덱시부프로펜'],
  date: '2026-12-02', updated: '2026-12-02',
  lead: '“맥시부펜”이라는 이름의 약은 여러 가지예요. 아이 해열제로 쓰는 <b>맥시부펜 시럽</b>과 어른 감기약인 <b>맥시부펜 노즈·콜드·코프</b>는 들어 있는 해열 성분부터 달라요.',
  tools: [['아이 해열제 교차복용·먹인 시간 기록', '/fever'], ['맥시부펜시럽 상세', '/drug/200608160'], ['같이 먹어도 되나요?', '/check'], ['지금 문 연 약국', '/']],
  body: `
<div class="box"><b>요약</b>
<ul style="margin:8px 0 0;padding-left:18px">
<li><b>맥시부펜 시럽·맥시부펜이알정</b>: 해열 성분이 <b>덱시부프로펜</b>이에요.</li>
<li><b>맥시부펜 노즈·콜드·코프 연질캡슐</b>: 해열 성분이 <b>이부프로펜</b>이고, 콧물·기침 성분이 함께 든 감기약이에요.</li>
<li>덱시부프로펜과 이부프로펜은 <b>같은 계열</b>이라 번갈아 먹이거나 같이 먹으면 안 돼요.</li>
</ul></div>

<h2>맥시부펜 제품별 성분 (식약처 허가 자료)</h2>
<div class="tbl"><table>
<tr><th>제품</th><th>해열·진통 성분</th><th>함께 든 성분</th></tr>
<tr><td><a href="/drug/200608160">맥시부펜시럽</a></td><td><b>덱시부프로펜</b></td><td>없음 (단일 성분)</td></tr>
<tr><td><a href="/drug/200710817">맥시부펜이알정300밀리그램</a></td><td><b>덱시부프로펜</b></td><td>없음 (단일 성분)</td></tr>
<tr><td><a href="/drug/202501849">맥시부펜노즈연질캡슐</a></td><td><b>이부프로펜</b></td><td>클로르페니라민(콧물), 슈도에페드린(코막힘), 브롬헥신(가래)</td></tr>
<tr><td><a href="/drug/202502043">맥시부펜콜드연질캡슐</a></td><td><b>이부프로펜</b></td><td>클로르페니라민, 슈도에페드린, 메틸에페드린, 덱스트로메토르판(기침), 구아이페네신(가래)</td></tr>
<tr><td><a href="/drug/202502046">맥시부펜코프연질캡슐</a></td><td><b>이부프로펜</b></td><td>메틸에페드린, 덱스트로메토르판, 구아이페네신, 브롬헥신</td></tr>
</table></div>
<p class="note">2026년 12월 2일 식약처 의약품 허가정보 기준이에요. 모두 일반의약품이에요. 제품을 누르면 성분·주의사항·같은 성분 약을 볼 수 있어요.</p>

{{fig:family}}

<h2>덱시부프로펜은 어떤 성분인가요?</h2>
<p>덱시부프로펜은 이부프로펜과 기본적으로 비슷한 성분으로, 열을 내리고 통증과 염증을 줄여요. 식약처는 처방 없이 살 수 있는 아이 해열제 성분으로 아세트아미노펜·이부프로펜·덱시부프로펜 세 가지를 안내하는데, 이 중 <b>덱시부프로펜은 약국에서만</b> 살 수 있어요(아세트아미노펜·이부프로펜은 편의점에서도 판매). 이부프로펜·덱시부프로펜은 <b>생후 6개월부터</b> 쓸 수 있다고 안내돼요.</p>

<h2>먹이는 간격과 하루 최대 횟수</h2>
<p>식약처 안내에 따르면 이부프로펜·덱시부프로펜 시럽은 <b>6~8시간 간격</b>으로 <b>하루 최대 4회</b>까지 먹일 수 있어요. 한 번에 먹일 양은 아이 몸무게에 따라 달라지니 <b>제품 상자·설명서의 나이·체중별 표</b>를 따르세요. 같은 성분이라도 제품마다 농도가 달라서 다른 제품의 mL를 그대로 쓰면 안 돼요.</p>
<p>열이 날 때 바로 먹이기보다는, 아이 평소 체온보다 1℃ 이상 높거나 38℃ 이상일 때 <b>아이 상태를 보고</b> 해열제를 쓸지 판단하라고 식약처는 안내해요.</p>

<h2>교차복용: 부루펜과는 안 되고, 타이레놀 계열과는 가능</h2>
<ul>
<li><b>맥시부펜(덱시부프로펜) ↔ 부루펜(이부프로펜)</b>: 같은 계열이라 <b>교차복용하지 않아요.</b> 식약처도 같은 계열인 두 성분은 번갈아 먹이지 말라고 안내해요.</li>
<li><b>맥시부펜 ↔ 아세트아미노펜(어린이 타이레놀·챔프 노랑 등)</b>: 다른 계열이라, 한 가지를 먹이고 2~3시간이 지나도 고열이 계속될 때 쓸 수 있어요. 가능하면 의사·약사와 상의하세요.</li>
<li>헷갈리면 <a href="/fever">먹인 시간 기록</a>을 쓰세요. 다음에 언제, 어느 계열을 먹일 수 있는지 바로 알려 줘요.</li>
</ul>

<h2>어른이 맥시부펜 콜드·노즈·코프를 먹을 때</h2>
<p>이 캡슐들은 이부프로펜이 든 <b>종합감기약</b>이에요. 그래서 이부프로펜·덱시부프로펜이 든 진통제(부루펜 등)나 다른 종합감기약과 같이 먹으면 성분이 겹칠 수 있어요. 콧물 성분(클로르페니라민)은 졸음을 부를 수 있으니 운전 전엔 주의하세요. 먹기 전 <a href="/check">같이 먹어도 되나요?</a>에서 지금 먹는 약과 겹치는지 확인할 수 있어요.</p>

<h2>이럴 땐 해열제보다 진료가 먼저</h2>
<p>숨쉬기 힘들어하거나, 축 처져 잘 깨지 않거나, 경련을 하거나, 3개월 미만 아기가 열이 나면 바로 진료를 받으세요. 밤이라면 <a href="/moonlight">달빛어린이병원</a>이나 <a href="/er">응급실</a>, 위급하면 <a href="tel:119">119</a>예요.</p>`,
  figs: {
    family: { alt: '해열제 계열 그림: A 계열 아세트아미노펜(어린이 타이레놀 등)과 B 계열(이부프로펜: 부루펜·맥시부펜 콜드·노즈·코프, 덱시부프로펜: 맥시부펜 시럽·이알정). A와 B는 2~3시간 뒤 교차 가능, B 계열끼리는 교차 금지.', cap: '같은 B 계열(이부프로펜·덱시부프로펜)끼리는 번갈아 먹이지 않아요. 직접 그린 그림 · 식약처 안내 기준',
      svg: `<svg viewBox="0 0 720 360" xmlns="http://www.w3.org/2000/svg" font-family="inherit">
<rect x="20" y="40" width="250" height="280" rx="18" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-width="2"/>
<text x="145" y="78" text-anchor="middle" font-size="22" font-weight="800" fill="currentColor">A 계열</text>
<text x="145" y="108" text-anchor="middle" font-size="17" fill="currentColor" opacity=".75">아세트아미노펜</text>
<text x="145" y="170" text-anchor="middle" font-size="17" fill="currentColor">어린이 타이레놀</text>
<text x="145" y="200" text-anchor="middle" font-size="17" fill="currentColor">챔프(노랑) 등</text>
<text x="145" y="290" text-anchor="middle" font-size="15" fill="currentColor" opacity=".7">4~6시간 간격 · 하루 5회까지</text>
<rect x="430" y="20" width="270" height="320" rx="18" fill="#d1291f" fill-opacity=".08" stroke="#d1291f" stroke-width="2"/>
<text x="565" y="56" text-anchor="middle" font-size="22" font-weight="800" fill="#d1291f">B 계열</text>
<rect x="450" y="72" width="230" height="104" rx="12" fill="none" stroke="currentColor" stroke-opacity=".35"/>
<text x="565" y="98" text-anchor="middle" font-size="16" fill="currentColor" opacity=".75">덱시부프로펜</text>
<text x="565" y="126" text-anchor="middle" font-size="17" font-weight="700" fill="currentColor">맥시부펜 시럽</text>
<text x="565" y="154" text-anchor="middle" font-size="17" font-weight="700" fill="currentColor">맥시부펜 이알정</text>
<rect x="450" y="196" width="230" height="104" rx="12" fill="none" stroke="currentColor" stroke-opacity=".35"/>
<text x="565" y="222" text-anchor="middle" font-size="16" fill="currentColor" opacity=".75">이부프로펜</text>
<text x="565" y="250" text-anchor="middle" font-size="17" font-weight="700" fill="currentColor">부루펜 등</text>
<text x="565" y="278" text-anchor="middle" font-size="17" font-weight="700" fill="currentColor">맥시부펜 콜드·노즈·코프</text>
<line x1="565" y1="178" x2="565" y2="194" stroke="#d1291f" stroke-width="3"/>
<circle cx="650" cy="186" r="15" fill="#d1291f"/><text x="650" y="192" text-anchor="middle" font-size="18" font-weight="900" fill="#fff">✕</text>
<text x="565" y="326" text-anchor="middle" font-size="15" fill="#d1291f" font-weight="700">B끼리 교차 금지 · 6~8시간 · 하루 4회</text>
<line x1="280" y1="180" x2="420" y2="180" stroke="currentColor" stroke-width="3" marker-end="url(#ah)" marker-start="url(#ah2)"/>
<defs><marker id="ah" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10z" fill="currentColor"/></marker><marker id="ah2" markerWidth="10" markerHeight="10" refX="2" refY="5" orient="auto"><path d="M10,0 L0,5 L10,10z" fill="currentColor"/></marker></defs>
<text x="350" y="160" text-anchor="middle" font-size="16" font-weight="700" fill="currentColor">교차 가능</text>
<text x="350" y="208" text-anchor="middle" font-size="14" fill="currentColor" opacity=".75">2~3시간 지나도</text>
<text x="350" y="228" text-anchor="middle" font-size="14" fill="currentColor" opacity=".75">고열일 때</text>
</svg>` },
  },
  faq: [
    ['맥시부펜과 부루펜을 번갈아 먹여도 되나요?', '안 돼요. 맥시부펜 시럽(덱시부프로펜)과 부루펜(이부프로펜)은 같은 계열이라 교차복용하지 않아요. 교차할 때는 아세트아미노펜 계열(어린이 타이레놀 등)과 바꿔 써요.'],
    ['맥시부펜 시럽은 몇 시간 간격으로 먹이나요?', '식약처 안내로 덱시부프로펜 시럽은 6~8시간 간격, 하루 최대 4회예요. 한 번 양은 제품 설명서의 나이·체중별 표를 따르세요.'],
    ['맥시부펜 콜드와 맥시부펜 시럽은 같은 약인가요?', '아니에요. 맥시부펜 시럽은 덱시부프로펜 단일 성분이고, 맥시부펜 콜드·노즈·코프 연질캡슐은 이부프로펜에 콧물·기침 성분이 더해진 종합감기약이에요.'],
    ['맥시부펜은 편의점에서 살 수 있나요?', '덱시부프로펜은 약국에서만 살 수 있어요. 편의점에서는 아세트아미노펜·이부프로펜 성분의 일부 안전상비의약품만 판매해요.'],
  ],
  sources: [
    ['식약처 컨슈머 뉴스레터: 어린이 해열제 복용 방법', 'https://www.mfds.go.kr/brd/m_61/view.do?seq=54388'],
    ['데일리팜: 식약처 어린이 해열제 안내 (2025.12.26)', 'https://www.dailypharm.com/user/news/334299'],
    ['정책브리핑: 아이들을 위한 해열소염진통제, 안전하게 사용하세요', 'https://www.korea.kr/multi/visualNewsView.do?newsId=148922737'],
    ['강남구 카드뉴스: 같은 계열 이부프로펜·덱시부프로펜 교차복용 금지', 'https://www.gangnam.go.kr/board/cardnews/1179/view.do?mid=fm0306'],
    ['식약처 의약품 허가정보 (맥시부펜 제품 성분)', 'https://nedrug.mfds.go.kr'],
  ],
},
{
  slug: 'tamiflu',
  title: '타미플루 먹을 때 꼭 알아야 할 것 — 처방약, 아이·청소년 이상행동 2일 주의',
  h1: '타미플루를 처방받았다면 꼭 알아야 할 것',
  desc: '독감 치료제 타미플루(오셀타미비르)는 의사 처방이 필요한 전문의약품이에요. 식약처가 안내한 소아·청소년 이상행동 주의, 최소 2일 혼자 두지 않기, 창문·현관 잠그기, 임의로 끊지 않기를 정리했어요.',
  ogSub: '아이·청소년은 적어도 2일간 혼자 두지 마세요',
  on: ['/drug/200008798', '/drug/200801559', '/drug/200801562'], ingr: ['오셀타미비르'],
  date: '2026-12-02', updated: '2026-12-02',
  lead: '독감철이면 타미플루를 처방받는 가족이 많아요. 약 자체보다 <b>먹는 동안 보호자가 지켜야 할 것</b>이 더 중요해서, 식약처 안전성 서한 내용을 중심으로 정리했어요.',
  tools: [['타미플루캡슐75mg 상세', '/drug/200008798'], ['처방전 들고 갈 문 연 약국', '/'], ['아이 해열제 교차복용', '/fever'], ['밤에 아이 아플 때 갈 곳', '/guide/child-er-vs-moonlight']],
  body: `
<div class="box" style="background:var(--warnbg);border-left:6px solid var(--warn)"><b>보호자가 꼭 지킬 3가지 (식약처 안내)</b>
<ol style="margin:8px 0 0;padding-left:20px">
<li>아이·청소년이 독감 치료를 시작하면 <b>적어도 2일 동안 혼자 두지 마세요.</b></li>
<li>집의 <b>창문·베란다·현관문을 잠그고</b>, 이상한 행동이 없는지 잘 살펴보세요.</li>
<li>약을 <b>임의로 끊지 말고</b>, 이상한 증상이 보이면 바로 담당 의사와 상의하세요.</li>
</ol></div>

<h2>타미플루는 어떤 약인가요?</h2>
<p>타미플루는 성분명 <b>오셀타미비르</b>인 인플루엔자(독감) 치료제예요. 식약처 허가 자료로 보면 타미플루캡슐 30·45·75밀리그램 모두 <b>전문의약품</b>이라 진료 후 의사 처방이 있어야 약국에서 받을 수 있어요. 같은 성분의 다른 회사 제품도 많아요. 2020년 식약처 안전성 서한 기준으로 오셀타미비르 성분만 69개 업체 250품목이었어요.</p>
<p class="note">이 사이트는 전문의약품을 추천하거나 순위를 매기지 않아요. 처방·용량은 의사·약사의 안내를 따르세요.</p>

<h2>왜 “2일 동안 혼자 두지 말라”고 할까요?</h2>
<p>식약처는 이 약을 먹는 독감 환자 중 주로 <b>소아·청소년</b>에게서 경련, 섬망 같은 <b>신경정신계 이상반응</b>이 나타날 수 있고, 추락 등 사고로 이어진 사례가 보고됐다고 안내해요. 허가사항 경고에도 10세 이상 소아 환자에서 인과관계는 불분명하지만 복용 후 이상행동과 추락 사고가 있을 수 있다는 내용이 들어 있어요.</p>
<p>중요한 점은, 이런 증상이 <b>약 때문인지는 확인되지 않았고 약을 먹지 않은 독감 환자에게서도 비슷한 증상이 나타날 수 있다</b>는 거예요. 그래서 식약처는 치료제를 먹든 안 먹든 <b>독감에 걸린 아이·청소년을 적어도 2일간 혼자 두지 말라</b>고 당부해요.</p>

<h2>약을 받을 때 확인할 것</h2>
<ul>
<li><b>다른 해열제와 같이 먹어도 되는지</b>: 독감으로 열이 나면 해열제를 함께 쓰는 경우가 많아요. 아이라면 해열제 간격과 종류는 <a href="/fever">해열제 교차복용 안내</a>를 참고하고, 약사에게 처방약과 겹치는지 물어보세요.</li>
<li><b>밤·휴일 처방전</b>: 문 연 약국은 <a href="/">지금 문 연 약국 찾기</a>로 찾고, 약이 있는지 전화로 먼저 확인하세요.</li>
<li><b>이상 사례 신고</b>: 약을 먹고 이상한 증상이 생기면 담당 의사와 상의하고, 한국의약품안전관리원(1644-6223)에 신고할 수 있어요.</li>
</ul>

<h2>이럴 땐 바로 진료·119</h2>
<p>숨쉬기 힘들어하거나, 의식이 흐리거나, 경련이 멈추지 않으면 바로 <a href="tel:119">119</a>에 전화하세요. 밤에 아이가 아프다면 <a href="/guide/child-er-vs-moonlight">응급실과 달빛어린이병원 고르는 법</a>을 참고하세요.</p>`,
  faq: [
    ['타미플루는 약국에서 그냥 살 수 있나요?', '아니요. 타미플루는 전문의약품이라 의사 처방이 있어야 약국에서 받을 수 있어요.'],
    ['타미플루 먹은 아이를 왜 지켜봐야 하나요?', '식약처는 주로 소아·청소년에게서 경련·섬망 같은 이상반응과 추락 사고 사례가 보고됐다며, 적어도 2일간 혼자 두지 말고 창문·현관을 잠그라고 안내해요. 약과의 인과관계는 확인되지 않았고 약을 먹지 않은 환자에게서도 나타날 수 있어요.'],
    ['이상한 행동을 하면 약을 끊어야 하나요?', '임의로 끊지 말고 바로 담당 의사와 상의하라고 식약처는 안내해요. 위급하면 119에 전화하세요.'],
    ['타미플루와 해열제를 같이 먹어도 되나요?', '독감으로 해열제를 함께 쓰는 경우가 많지만, 처방약에 해열 성분이 들어 있을 수 있으니 약을 받을 때 약사에게 확인하세요.'],
  ],
  sources: [
    ['식약처 의약품 안전성 서한: 오셀타미비르·자나미비르·페라미비르 (2020.01.15)', 'https://nedrug.mfds.go.kr/pbp/CCBAC01/getItem?safeLetterNo=438'],
    ['약학정보원: 안전성 서한 요약 (2일간 혼자 두지 않기, 창문·현관 잠그기)', 'https://health.kr/academic/safety-letter/86'],
    ['데일리팜: 타미플루 복용 소아·청소년, 이틀 동안 관찰', 'https://m.dailypharm.com/user/news/79163'],
    ['코메디닷컴: 식약처 이상사례 신고 1644-6223 안내', 'https://kormedi.com/1259605/'],
    ['식약처 의약품 허가정보 (타미플루캡슐 전문의약품)', 'https://nedrug.mfds.go.kr'],
  ],
},
{
  slug: 'public-night-pharmacy',
  title: '공공심야약국이란? 밤 10시~새벽 1시 문 여는 약국 찾는 법',
  h1: '밤 10시 넘어 약이 필요하면: 공공심야약국',
  desc: '공공심야약국은 밤 10시부터 다음 날 새벽 1시까지 문을 열어 약을 팔고 처방약도 조제하는 약국이에요. 2024년 법제화, 전국 240곳(2026년 7월), 서울 39곳·부산 18곳 현황과 찾는 법을 정리했어요.',
  ogSub: '밤 10시~새벽 1시 · 전국 240곳',
  on: ['/pharmacy', '/pharmacy/*', '/convenience', '/holiday'], ingr: [],
  date: '2026-12-02', updated: '2026-12-02',
  lead: '대부분의 약국이 문을 닫는 밤 10시 이후, 약사에게 상담받고 약을 살 수 있는 곳이 <b>공공심야약국</b>이에요. 편의점 상비약과 달리 <b>처방전 조제와 복약 상담</b>까지 돼요.',
  tools: [['지금 문 연 내 주변 약국', '/'], ['지역별 심야 약국 (밤 10시 이후)', '/pharmacy'], ['편의점 상비약', '/convenience'], ['공휴일 약국 찾는 법', '/guide/holiday-pharmacy']],
  body: `
<div class="box"><b>요약</b>
<ul style="margin:8px 0 0;padding-left:18px">
<li>운영시간은 보통 <b>밤 10시 ~ 다음 날 새벽 1시</b>예요. 365일 여는 곳과 요일별로 여는 곳이 있어요.</li>
<li>일반의약품 판매뿐 아니라 <b>처방약 조제와 약사 상담</b>도 받을 수 있어요.</li>
<li>2026년 7월 기준 전국 <b>240곳</b>이고, 지역마다 수가 크게 달라요. 가기 전에 꼭 전화하세요.</li>
</ul></div>

<h2>공공심야약국은 어떤 곳인가요?</h2>
<p>공공심야약국은 의료 접근이 어려운 밤 시간대에 약 조제·판매와 약사의 복약 상담을 하도록 지자체가 지정해 지원하는 약국이에요. 2023년 3월 약사법 개정안이 국회를 통과했고, <b>2024년 4월 법제화</b>된 뒤 국비와 지방비를 절반씩 부담하는 사업으로 운영되고 있어요.</p>

<h2>몇 곳이나 있나요?</h2>
<ul>
<li><b>전국</b>: 2026년 7월 기준 240곳. 경기도가 62곳으로 수도권에 많이 몰려 있다는 지적이 있어요.</li>
<li><b>서울</b>: 25개 자치구에 39곳. 이 중 365일 여는 곳이 28곳, 요일을 정해 여는 곳이 11곳이에요(2026년 송파구 1곳 추가).</li>
<li><b>부산</b>: 2021년 4곳에서 시작해 2026년 18곳으로 늘었어요.</li>
</ul>
<p>서울시는 2025년 한 해 공공심야약국 판매가 24만 건을 넘었고, 이용자의 79%가 처방 없이 사는 약을 찾았으며 해열·진통제가 가장 많이 팔렸다고 밝혔어요. 밤에 갑자기 열이 나거나 아플 때 실제로 많이 쓰인다는 뜻이에요.</p>

<h2>어떻게 찾나요?</h2>
<ol>
<li><b>포털 검색</b>: 네이버 등에서 “공공심야약국”과 지역 이름을 검색하면 지자체 안내가 나와요.</li>
<li><b>응급의료포털 E-Gen</b>: 약국 위치와 운영 정보를 확인할 수 있다고 부산시가 안내하고 있어요.</li>
<li><b>서울이라면</b>: 서울시 누리집, 스마트서울맵, 손목닥터9988 앱에서도 위치와 운영 요일을 볼 수 있어요.</li>
<li><b>이 사이트</b>: <a href="/pharmacy">지역별 약국</a>에서 <b>‘밤 10시 이후’</b> 버튼을 누르면 늦게까지 여는 약국(공공심야약국 포함)을 볼 수 있어요. <a href="/">홈</a>에서는 지금 영업 중인 내 주변 약국을 바로 찾을 수 있어요.</li>
</ol>

<h2>가기 전에 알아 둘 것</h2>
<ul>
<li><b>꼭 전화 먼저</b>: 요일별로 여는 곳도 있고, 연휴엔 운영이 바뀔 수 있어요.</li>
<li><b>처방전도 돼요</b>: 낮에 받은 처방전을 밤에 가져가 조제받을 수 있어요. 다만 찾는 약이 있는지 전화로 물어보세요.</li>
<li><b>밤 조제 가산</b>: 평일 오후 6시 이후·주말·공휴일 처방약 조제에는 비용 가산이 있어요(<a href="/guide/holiday-pharmacy">공휴일 약국 글</a> 참고).</li>
<li><b>새벽 1시 이후</b>: 일부 지자체(예: 경기 화성)는 새벽 시간대까지 여는 약국을 따로 운영해요. 그 외에는 <a href="/convenience">편의점 상비약</a>이나, 위급하면 <a href="tel:119">119</a>를 이용하세요.</li>
</ul>`,
  faq: [
    ['공공심야약국은 몇 시까지 하나요?', '보통 밤 10시부터 다음 날 새벽 1시까지예요. 365일 여는 곳과 요일별로 여는 곳이 있으니 전화로 확인하세요.'],
    ['공공심야약국에서 처방약도 받을 수 있나요?', '네. 일반의약품 판매뿐 아니라 처방약 조제와 약사 복약 상담을 해요. 찾는 약이 있는지는 미리 전화로 물어보세요.'],
    ['공공심야약국은 전국에 몇 곳 있나요?', '2026년 7월 기준 전국 240곳이에요. 서울 39곳, 부산 18곳처럼 지역마다 차이가 커요.'],
    ['우리 동네 공공심야약국은 어떻게 찾나요?', '포털에서 “공공심야약국 + 지역명”을 검색하거나 응급의료포털 E-Gen에서 확인하세요. 이 사이트의 지역별 약국에서 ‘밤 10시 이후’로 거르면 늦게 여는 약국을 볼 수 있어요.'],
  ],
  sources: [
    ['서울시: 공공심야약국 25개 자치구 39곳, 2025년 24만 건 (2026.01)', 'https://news.seoul.go.kr/welfare/archives/576541'],
    ['내 손안에 서울: 공공심야약국 운영시간·찾는 법 (2026.01.27)', 'https://mediahub.seoul.go.kr/archives/2016904'],
    ['파이낸셜뉴스: 부산 공공심야약국 18곳으로 확대 (2026.02.12)', 'https://www.fnnews.com/news/202602121835143334'],
    ['데일리팜: 공공심야약국 240곳, 2024년 4월 법제화 (2026.07)', 'https://m.dailypharm.com/user/news/342812'],
    ['데일리팜: 화성 새벽 시간 공공심야약국', 'https://m.dailypharm.com/user/news/31562'],
  ],
},
{
  slug: 'holiday-pharmacy',
  title: '공휴일 문 여는 약국 찾는 법 — 휴일지킴이약국·크리스마스·연말연시',
  h1: '공휴일에 문 여는 약국, 이렇게 찾으세요',
  desc: '크리스마스·1월 1일·설날처럼 빨간 날 문 여는 약국을 찾는 방법 4가지. 휴일지킴이약국 날짜별 검색, 응급의료포털, 119·129·120 전화 안내, 휴일 조제 가산까지 정리했어요.',
  ogSub: '휴일지킴이약국 날짜 검색 → 전화로 확인',
  on: ['/holiday', '/pharmacy', '/pharmacy/*', '/convenience', '/clinic'], ingr: [],
  date: '2026-12-02', updated: '2026-12-02',
  lead: '빨간 날 갑자기 약이 필요할 때 가장 빠른 순서대로 정리했어요. 결론부터 말하면 <b>“날짜로 검색 → 전화로 확인”</b>이에요.',
  tools: [['지금 문 연 내 주변 약국', '/'], ['지역별 공휴일 영업 약국', '/pharmacy'], ['연휴·공휴일 달력', '/holiday'], ['편의점 상비약', '/convenience']],
  body: `
<div class="box"><b>요약</b>
<ol style="margin:8px 0 0;padding-left:20px">
<li>평소 공휴일 영업 약국은 <a href="/pharmacy">지역별 약국</a>에서 ‘공휴일’ 버튼으로 걸러 보세요.</li>
<li>크리스마스·설날처럼 <b>특정 날짜</b>는 대한약사회 <b>휴일지킴이약국</b>에서 날짜를 넣어 확인하세요.</li>
<li>출발 전에 꼭 <b>전화</b>로 문 열었는지, 찾는 약이 있는지 물어보세요.</li>
</ol></div>

<h2>왜 공휴일엔 약국 찾기가 어려울까요?</h2>
<p>약국마다 쉬는 날이 다르고, 같은 동네라도 그날 문을 여는 곳은 몇 곳 안 돼요. 게다가 크리스마스나 명절처럼 특별한 날에는 평소 ‘공휴일 영업’ 약국도 쉬거나, 지자체·약사회가 정한 <b>당번 약국</b>이 대신 문을 열기도 해요. 그래서 “평소 공휴일에 여는 곳”과 “그 날짜에 실제로 여는 곳”을 나눠서 봐야 해요.</p>

<h2>찾는 방법 4가지</h2>
<h3>1. 지역별 약국에서 ‘공휴일’로 거르기</h3>
<p>이 사이트의 <a href="/pharmacy">지역별 약국</a> 페이지는 국립중앙의료원에 약국이 신고한 요일별·공휴일 영업시간을 보여 줘요. 시·군·구를 고른 뒤 <b>‘공휴일’</b> 버튼을 누르면 공휴일에 여는 약국만 남아요. 평소 동네 사정을 미리 알아 두기 좋아요.</p>
<h3>2. 휴일지킴이약국에서 날짜로 검색</h3>
<p>대한약사회가 운영하는 <b>휴일지킴이약국</b>(pharm114.or.kr)에서는 날짜·시간·지역을 넣으면 그때 운영 예정인 약국을 볼 수 있어요. 1년 내내 쉬지 않는 <b>연중무휴 약국</b>도 따로 찾을 수 있어요. 크리스마스, 1월 1일, 설·추석 연휴처럼 날짜가 정해진 날엔 이 방법이 가장 정확해요.</p>
<h3>3. 응급의료포털 E-Gen·응급의료정보제공 앱</h3>
<p>국립중앙의료원 중앙응급의료센터의 응급의료포털(e-gen.or.kr)과 ‘응급의료정보제공’ 앱에서도 병원·약국을 찾을 수 있어요. 약국 외에 문 연 병원, 응급실까지 한 번에 볼 수 있다는 게 장점이에요.</p>
<h3>4. 전화로 물어보기: 119·129·120</h3>
<p>휴대폰 검색이 어렵다면 전화로도 문 연 병원·약국을 안내받을 수 있어요. 정부 안내에 따르면 <b>119</b>(구급상황관리센터), <b>129</b>(보건복지상담센터), <b>120</b>(지자체 콜센터)에서 안내해 줘요. 어르신께 알려 드리기 좋은 방법이에요.</p>

<h2>가기 전에 꼭 전화하세요</h2>
<ul>
<li>공휴일 영업시간은 약국 사정으로 바뀔 수 있어요. 특히 연휴엔 단축 운영이 많아요.</li>
<li>찾는 약(특히 어린이 시럽, 처방약)이 있는지 같이 물어보세요. 작은 약국은 재고가 없을 수 있어요.</li>
<li>처방전이 있다면 처방전에 적힌 약 이름을 불러 주면 빨리 확인해 줘요.</li>
</ul>

<h2>공휴일·밤에는 조제 비용이 더 나올 수 있어요</h2>
<p>지자체(하남시) 안내에 따르면 평일 오후 6시 이후와 주말·공휴일에 약국에서 처방약을 조제하면 비용이 <b>30% 가산</b>돼요. 일반의약품을 사는 값에는 해당하지 않고, 처방전 조제에 붙는 가산이에요.</p>

<h2>약국이 모두 닫혔다면</h2>
<ul>
<li><b>편의점 안전상비의약품</b>: 해열진통제·감기약·소화제·파스 등 일부 일반의약품은 24시간 편의점에서 살 수 있어요. <a href="/convenience">편의점에서 살 수 있는 약 보기</a></li>
<li><b>아이가 아프다면</b>: 밤·휴일에 소아 경증 환자를 보는 <a href="/moonlight">달빛어린이병원</a>을 먼저 확인하세요.</li>
<li><b>숨쉬기 힘들거나 의식이 흐린 등 위급하면</b> 약국을 찾지 말고 바로 <a href="tel:119">119</a>에 전화하세요.</li>
</ul>

<h2>연말연시 빨간 날</h2>
<p>2026년 12월 25일(금) 크리스마스, 2027년 1월 1일(금) 새해 첫날이 공휴일이에요. 2027년 설 연휴와 대체공휴일은 <a href="/holiday">연휴·공휴일 달력</a>에서 확인하세요. 금요일 공휴일은 주말까지 3일 연속 쉬는 약국이 많으니 상비약은 미리 챙겨 두세요.</p>`,
  faq: [
    ['크리스마스에 문 여는 약국은 어떻게 찾나요?', '대한약사회 휴일지킴이약국(pharm114.or.kr)에서 12월 25일 날짜와 지역을 넣어 검색하는 게 가장 정확해요. 평소 공휴일 영업 약국은 이 사이트의 지역별 약국에서 ‘공휴일’ 버튼으로 볼 수 있어요. 출발 전에는 꼭 전화로 확인하세요.'],
    ['휴일지킴이약국은 누가 운영하나요?', '대한약사회가 운영하는 공식 안내 서비스예요. 날짜·시간·지역별 운영 예정 약국과 연중무휴 약국을 찾을 수 있어요.'],
    ['전화로 문 연 약국을 물어볼 수 있나요?', '네. 119, 129(보건복지상담센터), 120(지자체 콜센터)에서 문 연 병원·약국을 안내받을 수 있어요.'],
    ['공휴일에 약을 지으면 더 비싼가요?', '처방약 조제는 평일 오후 6시 이후와 주말·공휴일에 비용이 30% 가산된다고 지자체가 안내하고 있어요. 일반의약품을 사는 값과는 별개예요.'],
  ],
  sources: [
    ['휴일지킴이약국 (대한약사회)', 'https://www.pharm114.or.kr'],
    ['응급의료포털 E-Gen (국립중앙의료원)', 'https://www.e-gen.or.kr'],
    ['하남시 보건소 휴일지킴이약국·휴일 조제 가산 안내', 'https://www.hanam.go.kr/health/contents.do?key=912'],
    ['머니투데이: 119·129·120 전화로 의료기관 안내 (2024.09.13)', 'https://www.mt.co.kr/thebio/2024/09/13/2024091310054833855'],
  ],
},
{
  slug: 'child-er-vs-moonlight',
  title: '밤에 아이 아플 때 소아 응급실 vs 달빛어린이병원, 어디로 가야 할까',
  h1: '밤에 아이가 아플 때: 응급실일까, 달빛어린이병원일까',
  desc: '아이가 밤·주말에 아플 때 소아 응급실과 달빛어린이병원 중 어디로 가야 하는지, 바로 119가 필요한 신호, 경증 응급실 본인부담 90% 제도, 가기 전 확인할 것을 정리했어요.',
  ogSub: '위급하면 119, 아니면 달빛어린이병원',
  on: ['/moonlight', '/moonlight/*', '/er', '/fever', '/clinic'], ingr: [],
  date: '2026-12-02', updated: '2026-12-02',
  lead: '밤 10시, 아이 열이 오르고 동네 소아과는 닫았을 때 가장 먼저 해야 할 판단을 정리했어요. <b>위급한 신호가 있으면 119, 아니면 달빛어린이병원</b>이 기본이에요.',
  tools: [['내 주변 달빛어린이병원', '/moonlight'], ['가까운 응급실·남은 병상', '/er'], ['아이 해열제 교차복용', '/fever'], ['문 연 병원 찾기', '/clinic']],
  body: `
<div class="box" style="background:var(--redbg);border-left:6px solid var(--red)"><b>이럴 땐 고민하지 말고 바로 119</b>
<ul style="margin:8px 0 0;padding-left:18px">
<li>숨쉬기 힘들어하거나 숨소리가 이상할 때</li>
<li>축 처져서 잘 깨지 않거나 의식이 흐릴 때</li>
<li>경련이 멈추지 않을 때</li>
<li>3개월 미만 아기가 열이 날 때</li>
</ul>
<p style="margin:10px 0 0"><a class="btn red" href="tel:119">119 전화</a> <a class="btn" href="/er">가까운 응급실</a></p></div>

{{fig:flow}}

<h2>달빛어린이병원은 어떤 곳인가요?</h2>
<p>달빛어린이병원은 <b>만 18세 이하 경증 환자</b>가 평일 밤이나 토·일요일, 공휴일에 응급실 대신 외래 진료를 받을 수 있도록 보건복지부 지침에 따라 <b>시·도가 지정</b>한 병·의원이에요. 2014년에 처음 생겼고, 평일은 최소 밤 11시까지, 휴일은 최소 오후 6시까지 진료하는 것이 기준이에요.</p>
<p>이 사이트에서 국립중앙의료원 자료로 세어 보니 <b>2026년 12월 2일 기준 전국 157곳</b>이고, 평일 오후 8시 이후 진료하는 곳이 127곳, 일요일 진료 146곳, 공휴일 진료 147곳이에요. 다만 병원마다 시간이 다르고 임시 휴진도 있어요.</p>
<p><a class="btn red" href="/moonlight">내 주변 달빛어린이병원 찾기</a></p>

<h2>경증인데 큰 병원 응급실에 가면 비용이 크게 늘어요</h2>
<p>2024년 9월 13일부터 <b>경증·비응급 환자</b>가 권역응급의료센터 같은 큰 병원 응급실을 이용하면 응급실 진료비 <b>본인부담률이 90%</b>로 올랐어요(기존 50~60%). 지역응급의료센터는 비응급 환자에게 90%가 적용돼요. 본인부담이 원래 낮은 <b>1세 미만 아기도 경증·비응급이면 똑같이 90%</b>예요. 정부 설명으로는 평균 13만 원 정도였던 부담이 22만 원 정도로 늘어요.</p>
<p>경증인지 중증인지는 응급실 의료진이 분류 기준(KTAS)으로 판단해요. 보호자가 미리 정확히 알기는 어려우니, 위의 위급 신호가 있다면 비용 걱정보다 <b>119가 먼저</b>예요.</p>

<h2>상황별로 어디로 갈까요?</h2>
<div class="tbl"><table>
<tr><th>상황</th><th>먼저 갈 곳</th></tr>
<tr><td>숨쉬기 힘듦, 의식 흐림, 멈추지 않는 경련</td><td><b>119 · 응급실</b></td></tr>
<tr><td>3개월 미만 아기의 발열</td><td><b>바로 진료</b> (밤이면 응급실)</td></tr>
<tr><td>열·기침·콧물·구토·설사지만 아이가 잘 놀고 깨어 있음</td><td><b>달빛어린이병원</b> 또는 문 연 소아과</td></tr>
<tr><td>열은 나지만 아이 상태가 괜찮고 해열제가 있음</td><td>해열제 간격을 지켜 보며 다음 날 진료 (<a href="/fever">해열제 교차복용</a>)</td></tr>
</table></div>
<p class="note">이 표는 공공 안내를 정리한 참고용이에요. 아이 상태가 걱정되면 언제든 진료를 받으세요. 판단이 어려우면 119에 전화하면 상담과 병원 안내를 받을 수 있어요.</p>

<h2>가기 전에 꼭 확인할 것</h2>
<ul>
<li><b>전화로 접수 마감 시간 확인</b>: 진료 종료보다 접수 마감이 빠른 곳이 많아요.</li>
<li><b>약 받을 약국</b>: 달빛어린이병원 근처에는 처방약을 받을 수 있는 협력 약국이 있는 경우가 많아요. 병원에 물어보세요.</li>
<li><b>먹인 해열제 기록</b>: 무슨 약을 몇 시에 먹였는지 알려 주면 진료에 도움이 돼요. <a href="/fever">먹인 시간 기록</a>을 쓰면 편해요.</li>
</ul>`,
  figs: {
    flow: { alt: '아이가 아플 때 갈 곳 고르기 흐름도: 위급 신호(숨쉬기 힘듦·의식 흐림·멈추지 않는 경련·3개월 미만 발열)가 있으면 119·응급실, 없고 밤·휴일이면 달빛어린이병원, 아이가 잘 놀고 해열제가 있으면 간격을 지키며 다음 날 진료.', cap: '판단이 어려우면 119에 전화해 상담받을 수 있어요. 직접 그린 그림 · 공공 안내 기준',
      svg: `<svg viewBox="0 0 720 420" xmlns="http://www.w3.org/2000/svg" font-family="inherit">
<defs><marker id="fa" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10z" fill="currentColor"/></marker></defs>
<rect x="210" y="16" width="300" height="78" rx="16" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="360" y="48" text-anchor="middle" font-size="19" font-weight="800" fill="currentColor">위급 신호가 있나요?</text>
<text x="360" y="74" text-anchor="middle" font-size="14" fill="currentColor" opacity=".75">숨쉬기 힘듦 · 의식 흐림 · 경련 · 3개월 미만 발열</text>
<line x1="210" y1="56" x2="130" y2="56" stroke="currentColor" stroke-width="2"/><line x1="130" y1="56" x2="130" y2="128" stroke="currentColor" stroke-width="2" marker-end="url(#fa)"/>
<text x="168" y="46" text-anchor="middle" font-size="15" font-weight="700" fill="#d1291f">예</text>
<rect x="20" y="134" width="220" height="80" rx="16" fill="#d1291f"/>
<text x="130" y="170" text-anchor="middle" font-size="22" font-weight="900" fill="#fff">119 · 응급실</text>
<text x="130" y="197" text-anchor="middle" font-size="14" fill="#fff">비용보다 안전이 먼저</text>
<line x1="510" y1="56" x2="590" y2="56" stroke="currentColor" stroke-width="2"/><line x1="590" y1="56" x2="590" y2="128" stroke="currentColor" stroke-width="2" marker-end="url(#fa)"/>
<text x="552" y="46" text-anchor="middle" font-size="15" font-weight="700" fill="currentColor">아니요</text>
<rect x="440" y="134" width="300" height="80" rx="16" fill="none" stroke="currentColor" stroke-width="2" transform="translate(-20 0)"/>
<text x="570" y="168" text-anchor="middle" font-size="18" font-weight="800" fill="currentColor">지금 밤·주말·공휴일인가요?</text>
<text x="570" y="194" text-anchor="middle" font-size="14" fill="currentColor" opacity=".75">동네 소아과가 닫았을 때</text>
<line x1="500" y1="214" x2="430" y2="290" stroke="currentColor" stroke-width="2" marker-end="url(#fa)"/>
<line x1="650" y1="214" x2="650" y2="290" stroke="currentColor" stroke-width="2" marker-end="url(#fa)"/>
<text x="445" y="252" text-anchor="middle" font-size="15" font-weight="700" fill="currentColor">예</text>
<text x="680" y="252" text-anchor="middle" font-size="15" font-weight="700" fill="currentColor">아니요</text>
<rect x="280" y="296" width="250" height="100" rx="16" fill="#d1291f" fill-opacity=".1" stroke="#d1291f" stroke-width="2"/>
<text x="405" y="332" text-anchor="middle" font-size="20" font-weight="900" fill="#d1291f">달빛어린이병원</text>
<text x="405" y="358" text-anchor="middle" font-size="14" fill="currentColor">만 18세 이하 경증 · 전화로</text>
<text x="405" y="378" text-anchor="middle" font-size="14" fill="currentColor">접수 마감 먼저 확인</text>
<rect x="550" y="296" width="160" height="100" rx="16" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="630" y="334" text-anchor="middle" font-size="18" font-weight="800" fill="currentColor">동네 소아과</text>
<text x="630" y="360" text-anchor="middle" font-size="14" fill="currentColor" opacity=".75">진료 시간에</text>
<text x="630" y="380" text-anchor="middle" font-size="14" fill="currentColor" opacity=".75">진료받기</text>
</svg>` },
  },
  faq: [
    ['달빛어린이병원은 몇 살까지 갈 수 있나요?', '만 18세 이하 경증 환자가 대상이에요. 병원마다 진료 가능한 증상과 검사 범위가 다를 수 있으니 가기 전에 전화로 확인하세요.'],
    ['달빛어린이병원은 밤 몇 시까지 하나요?', '기준은 평일 최소 밤 11시, 휴일 최소 오후 6시까지예요. 실제 시간은 병원마다 다르니 달빛어린이병원 페이지에서 요일별 시간을 확인하세요.'],
    ['아이가 경증인데 응급실에 가면 비용이 얼마나 드나요?', '2024년 9월 13일부터 경증·비응급 환자가 권역응급의료센터 등을 이용하면 응급실 진료비 본인부담률이 90%예요. 1세 미만 아기도 경증이면 똑같이 적용돼요.'],
    ['응급실과 달빛어린이병원 중 헷갈리면 어떻게 하나요?', '숨쉬기 힘들어함, 의식 흐림, 멈추지 않는 경련, 3개월 미만 발열이면 바로 119예요. 판단이 어렵다면 119에 전화해 상담을 받으세요.'],
  ],
  sources: [
    ['데일리팜: 달빛어린이병원 정의(18세 이하 경증, 시·도 지정)', 'https://dailypharm.com/user/news/339298'],
    ['메디칼타임즈: 평일 최소 밤 11시·휴일 최소 오후 6시 (2024.01.11)', 'https://medicaltimes.com/Main/News/NewsView.html?ID=1156911'],
    ['머니투데이: 경증·비응급 응급실 본인부담 90% (2024.09.13)', 'https://www.mt.co.kr/thebio/2024/09/13/2024091310054833855'],
    ['뉴시스: 경증 응급실 13만원→22만원 (2024.09.11)', 'https://www.newsis.com/view/NISX20240911_0002885059'],
    ['정책브리핑: 아이들을 위한 해열소염진통제 안내', 'https://www.korea.kr/multi/visualNewsView.do?newsId=148922737'],
    ['국립중앙의료원 전국 병·의원 찾기 서비스 (달빛어린이병원 집계)', 'https://www.data.go.kr'],
  ],
},
{
  slug: 'cold-medicine-acetaminophen',
  title: '독감·감기 때 해열제와 종합감기약 같이 먹어도 될까 — 아세트아미노펜 겹침 주의',
  h1: '해열제와 종합감기약, 같이 먹어도 될까요?',
  desc: '타이레놀 같은 해열진통제와 종합감기약을 같이 먹으면 아세트아미노펜이 겹칠 수 있어요. 아세트아미노펜이 든 약 925개 이상, 성인 하루 최대 4,000mg, 술·졸음 주의까지 식약처 안내로 정리했어요.',
  ogSub: '아세트아미노펜이 든 약 925개 이상',
  on: ['/check', '/symptom/감기', '/symptom/두통', '/symptom/발열', '/ingredient/아세트아미노펜', '/mybox'], ingr: ['아세트아미노펜'],
  date: '2026-12-02', updated: '2026-12-02',
  lead: '독감·감기철에 가장 흔한 실수는 <b>같은 성분을 두 번 먹는 것</b>이에요. 식약처 안내의 한 줄 요약은 “아세트아미노펜이 든 약은 한 번에 한 가지만”이에요.',
  tools: [['같이 먹어도 되나요? (성분 겹침 확인)', '/check'], ['아세트아미노펜 들어간 약 목록', '/ingredient/%EC%95%84%EC%84%B8%ED%8A%B8%EC%95%84%EB%AF%B8%EB%85%B8%ED%8E%9C'], ['증상별 약 (감기)', '/symptom/%EA%B0%90%EA%B8%B0'], ['지금 문 연 약국', '/']],
  body: `
<div class="box"><b>요약</b>
<ul style="margin:8px 0 0;padding-left:18px">
<li>아세트아미노펜은 해열진통제뿐 아니라 <b>종합감기약·두통약·생리통약</b>에도 들어 있어요.</li>
<li>성인 기준 하루 <b>4,000mg</b>을 넘기면 간이 손상될 수 있어요. 타이레놀정 500mg이면 하루 최대 8정이에요.</li>
<li>두 가지 이상 먹을 땐 성분표에서 아세트아미노펜이 겹치는지 꼭 확인하세요.</li>
</ul></div>

<h2>생각보다 훨씬 많은 약에 들어 있어요</h2>
<p>이 사이트에서 식약처 허가 자료로 세어 보니 아세트아미노펜이 들어간 약은 <b>925개 이상</b>이고, 그중 <b>792개가 다른 성분과 섞인 복합제</b>예요. 아세트아미노펜만 든 약은 133개뿐이에요. 즉 감기약 상자에 ‘타이레놀’이라고 쓰여 있지 않아도 아세트아미노펜이 들어 있을 수 있어요.</p>
<p><a class="btn" href="/ingredient/%EC%95%84%EC%84%B8%ED%8A%B8%EC%95%84%EB%AF%B8%EB%85%B8%ED%8E%9C">아세트아미노펜 들어간 약 전체 보기</a></p>

<h2>이렇게 겹쳐요 (흔한 예)</h2>
<ul>
<li>두통 때문에 해열진통제를 먹고, 몇 시간 뒤 감기 기운에 <b>종합감기약</b>을 또 먹는 경우</li>
<li>병원에서 받은 <b>처방약</b>에 이미 아세트아미노펜이 있는데, 약국에서 해열제를 따로 사서 먹는 경우</li>
<li>종합감기약을 먹으면서 <b>생리통약</b>을 함께 먹는 경우</li>
</ul>
<p>식약처는 이런 경우 자신도 모르게 권장량을 넘길 수 있다며, 아세트아미노펜이 든 약은 <b>한 번에 한 가지만</b> 먹으라고 안내하고 있어요.</p>

<h2>하루 최대량과 간 손상</h2>
<p>식약처 안내에 따르면 아세트아미노펜은 <b>성인 기준 하루 4,000mg</b>을 넘기지 않아야 해요(타이레놀정 500밀리그람 기준 하루 최대 8정). 넘기면 간 손상이 생길 수 있고, 심하면 급성 간부전까지 이어질 수 있어요. 어린이는 몸무게에 따라 양이 다르니 제품 설명서의 나이·체중별 표를 따르세요. <a href="/fever">아이 해열제 안내</a></p>

<h2>이런 분은 먹기 전에 의사·약사와 상의하세요</h2>
<ul>
<li><b>매일 세 잔 이상 술을 마시는 분</b>: 허가 문구에 따로 경고가 있어요. 간 손상 위험이 커져요.</li>
<li>간 질환이 있는 분</li>
<li>혈전을 막는 약(와파린)을 먹는 분</li>
</ul>

<h2>감기약의 다른 성분도 겹칠 수 있어요</h2>
<p>콧물·재채기를 줄이는 <b>항히스타민제</b>(클로르페니라민, 세티리진, 로라타딘, 펙소페나딘 등)는 감기약뿐 아니라 비염약·두드러기약에도 들어 있어요. 겹치면 졸음이 심해져 운전 같은 일상에 지장을 줄 수 있어요. 또 감기약에 카페인이 든 경우가 있어 커피·에너지음료를 많이 마시면 카페인을 과하게 먹게 될 수 있어요.</p>

<h2>3초 만에 확인하는 법</h2>
<ol>
<li><a href="/check">같이 먹어도 되나요?</a>에 먹고 있는 약 이름을 넣으세요. 겹치는 성분과 같이 먹으면 안 되는 조합(DUR)을 보여 줘요.</li>
<li>약 상세 페이지 맨 위 <b>‘먼저 확인하세요’</b>에서 성분 겹침·술 주의를 바로 볼 수 있어요.</li>
<li>헷갈리면 약 상자를 들고 약국에 가서 “지금 이 약 먹는 중인데 같이 먹어도 되나요?”라고 물어보세요.</li>
</ol>

<h2>독감이 의심된다면</h2>
<p>해열제와 감기약은 증상을 줄여 줄 뿐이에요. 고열·몸살이 심하거나 오래가면 진료를 받아 원인에 맞는 치료를 받으세요. 아이라면 <a href="/guide/child-er-vs-moonlight">밤에 아이 아플 때 어디로 갈지</a>를 참고하세요.</p>`,
  faq: [
    ['타이레놀과 종합감기약을 같이 먹어도 되나요?', '종합감기약에 아세트아미노펜이 들어 있다면 겹치게 돼요. 식약처는 아세트아미노펜이 든 약은 한 번에 한 가지만 먹으라고 안내해요. 성분표를 확인하거나 약사에게 물어보세요.'],
    ['아세트아미노펜은 하루에 얼마까지 먹을 수 있나요?', '식약처 안내로 성인 기준 하루 4,000mg을 넘기지 않아야 해요. 타이레놀정 500밀리그람 기준 하루 최대 8정이에요. 어린이는 제품 설명서의 나이·체중별 양을 따르세요.'],
    ['술 마신 뒤 타이레놀을 먹어도 되나요?', '허가 문구에 매일 세 잔 이상 정기적으로 술을 마시는 사람은 해열진통제를 먹기 전에 의사·약사와 상의하라는 경고가 있어요. 간 손상 위험이 커지기 때문이에요.'],
    ['감기약을 먹으면 왜 졸리나요?', '콧물을 줄이는 항히스타민제 때문이에요. 비염약 등 다른 약에도 들어 있어 겹치면 졸음이 심해질 수 있어요.'],
  ],
  sources: [
    ['식약처 의약품 안전사용 매뉴얼 ① 아세트아미노펜', 'https://nedrug.mfds.go.kr/eBook/catImage/1/1.pdf'],
    ['식약처 보도자료: 감기약 먹을 때 한번 더 확인하세요', 'https://impfood.mfds.go.kr/CFBBB02F02/getCntntsDetail?cntntsSn=281811'],
    ['정책브리핑: 해열진통제 아세트아미노펜 과량 복용 주의', 'https://www.korea.kr/news/policyNewsView.do?newsId=148696210'],
    ['식약처 의약품 허가정보 (아세트아미노펜 함유 품목 집계)', 'https://nedrug.mfds.go.kr'],
  ],
},
];

// 관련 가이드 찾기 — 페이지 아래 '관련 가이드' 상자(page 템플릿이 자동으로 붙임)
// on: 이 글을 보여 줄 페이지 주소('/pharmacy/*'처럼 끝에 *를 붙이면 그 아래 전부), ingr: 이 성분이 든 약 상세 페이지에도 보여 줌
export function relatedGuides({ path = '', ingr = [] } = {}, max = 3) {
  const p = decodeURIComponent(String(path || '').split('?')[0]);
  if (!p || p.startsWith('/guide')) return [];
  const hit = g => (g.on || []).some(o => o.endsWith('/*') ? p.startsWith(o.slice(0, -1)) : p === o)
    || (ingr.length && (g.ingr || []).some(k => ingr.some(x => String(x).includes(k))));
  return GUIDES.filter(hit).slice(0, max);
}
