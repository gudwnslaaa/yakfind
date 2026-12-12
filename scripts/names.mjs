// 검색 도우미용 이름 사전 → data/names.json (자동완성·초성 검색·오타 교정에 씀)
// 많이 찾는 제품 이름(사이트맵 popular 목록) + 성분 한글 이름 + 자주 찾는 브랜드
import fs from 'node:fs';
import { INGR_LIST } from '../lib/_lib.js';
const src = fs.readFileSync(new URL('../lib/sitemap.js', import.meta.url), 'utf8');
const m = src.match(/const names = \[([^\]]*)\]/);
const popular = m ? [...m[1].matchAll(/'([^']+)'/g)].map(x => x[1]) : [];
const extra = ['타이레놀', '어린이타이레놀', '게보린', '펜잘', '사리돈', '판콜', '판피린', '콜대원', '테라플루', '부루펜', '이지엔6', '탁센', '애드빌', '덱시부프로펜', '맥시부펜', '챔프', '나린', '베아제', '훼스탈', '닥터베아제', '까스활명수', '겔포스', '알마겔', '개비스콘', '스멕타', '정로환', '로페라마이드', '둘코락스', '마그밀', '후시딘', '마데카솔', '에스로반', '비판텐', '박트로반', '인공눈물', '지르텍', '클라리틴', '알레그라', '코대원', '용각산', '스트렙실', '목앤', '판토텐', '아로나민', '벤포벨', '임팩타민', '센시아', '훼라민큐', '카베진', '우루사', '케토톱', '신신파스', '제일쿨파프', '타미플루', '오셀타미비르', '코푸시럽', '시네츄라', '푸로탄', '래피콜', '하이투벤', '노즈벨'];
const ingr = INGR_LIST.map(x => x.ko).filter(Boolean);
const names = [...new Set([...extra, ...popular, ...ingr].map(s => String(s).trim()).filter(s => s.length >= 2 && s.length <= 20))];
fs.mkdirSync(new URL('../data/', import.meta.url), { recursive: true });
fs.writeFileSync(new URL('../data/names.json', import.meta.url), JSON.stringify(names));
console.log('ok data/names.json', names.length);
