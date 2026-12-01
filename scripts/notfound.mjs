// 없는 주소로 들어왔을 때 보여 줄 페이지 (Vercel이 /404.html 을 자동으로 씀)
import fs from 'node:fs';
import { page } from '../lib/_lib.js';
const body = `<h1>페이지를 찾을 수 없어요</h1>
<p class="sub">주소가 바뀌었거나 잘못 입력됐을 수 있어요. 아래에서 바로 찾아보세요.</p>
<form action="/" method="get" style="display:flex;gap:8px;margin:16px 0"><input name="q" placeholder="약 이름 (예: 타이레놀)" aria-label="약 이름" style="flex:1;font-size:18px;padding:12px;border:2px solid #ccc;border-radius:10px"><button class="btn ink" type="submit">찾기</button></form>
<ul class="grid"><li><a href="/">처음 화면</a></li><li><a href="/pharmacy">지역별 약국</a></li><li><a href="/er">응급실</a></li><li><a href="/moonlight">달빛어린이병원</a></li><li><a href="/check">같이 먹어도 되나요?</a></li><li><a href="/symptom">증상별 약</a></li></ul>`;
fs.writeFileSync(new URL('../404.html', import.meta.url), page({ title: '페이지를 찾을 수 없어요 | 이 약, 어디 있지?', desc: '찾는 페이지가 없어요. 약 이름으로 다시 찾아보세요.', path: '/', body, noindex: true }));
