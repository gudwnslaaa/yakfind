// 병·의원 공통 함수 (라우트 아님)
import { callAll, clean, realTel, kept } from './_lib.js';

export const DEPTS = { D001: '내과', D002: '소아청소년과', D013: '이비인후과', D022: '가정의학과', D005: '피부과', D008: '정형외과', D012: '안과', D011: '산부인과', D014: '비뇨의학과' };
export const hours = x => Array.from({ length: 8 }, (_, i) => { const s = x[`DUTYTIME${i + 1}S`], c = x[`DUTYTIME${i + 1}C`]; return s && c ? `${s}-${c}` : ''; });
// 공공데이터에 줄바꿈 기호(&#xD; 등)가 글자로 섞여 오는 경우가 있어 지움
const noEnt = v => clean(String(v || '').replace(/&#x?[0-9a-f]+;|&nbsp;|\r|\n/gi, ' ')).replace(/\s+/g, ' ').trim();
export const row = x => ({ hpid: x.HPID, name: noEnt(x.DUTYNAME), addr: noEnt(x.DUTYADDR), tel: realTel(x.DUTYTEL1), kind: clean(x.DUTYDIVNAM || x.DUTYDIVNAME),
  lat: +(x.WGS84LAT || x.LATITUDE) || null, lon: +(x.WGS84LON || x.LONGITUDE) || null, h: hours(x), note: noEnt(x.DUTYETC || x.DUTYINF || '').slice(0, 120) });

export async function babyList() {
  const d = await callAll('baby', {}, 500, 2, 1);
  return d.items.map(row);
}
// 달빛어린이병원 목록 + 받은 시각. 비어 있으면 실패로 보고, 실패하면 보관 자료로
export const babyKept = () => kept('baby', async () => {
  const list = await babyList();
  if (!list.length) throw new Error('달빛어린이병원 목록이 비어 있음');
  return list;
});

