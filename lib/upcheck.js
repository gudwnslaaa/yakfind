// 임시 점검용: 공공데이터 서버가 실제로 돌려주는 응답 앞부분 (확인 후 삭제)
export default async function handler(req, res) {
  const KEY = process.env.DATA_GO_KR_KEY || '', out = {};
  const T = {
    permit: 'https://apis.data.go.kr/1471000/DrugPrdtPrmsnInfoService08/getDrugPrdtPrmsnInq08?' + new URLSearchParams({ serviceKey: KEY, type: 'json', numOfRows: 1, pageNo: 1, item_name: '게보린' }),
    easy: 'https://apis.data.go.kr/1471000/DrbEasyDrugInfoService/getDrbEasyDrugList?' + new URLSearchParams({ serviceKey: KEY, type: 'json', numOfRows: 1, pageNo: 1, itemName: '게보린' }),
    dur: 'https://apis.data.go.kr/1471000/DURPrdlstInfoService03/getDurPrdlstInfoList03?' + new URLSearchParams({ serviceKey: KEY, type: 'json', numOfRows: 1, pageNo: 1, itemName: '게보린' }),
    pharmacy: 'https://apis.data.go.kr/B552657/ErmctInsttInfoInqireService/getParmacyListInfoInqire?' + new URLSearchParams({ serviceKey: KEY, numOfRows: 1, pageNo: 1, Q0: '서울특별시' }),
  };
  for (const [k, u] of Object.entries(T)) {
    try { const r = await fetch(u, { signal: AbortSignal.timeout(12000) }); const t = await r.text(); out[k] = { http: r.status, head: t.slice(0, 400).split(KEY).join('***') }; }
    catch (e) { out[k] = { err: String(e.message) }; }
  }
  res.setHeader('Content-Type', 'application/json; charset=utf-8'); res.setHeader('Cache-Control', 'no-store'); res.end(JSON.stringify(out, null, 1));
}
