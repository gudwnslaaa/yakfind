// /api/push — 약 상자 회수·사용기한 웹 푸시 알림
//   GET  ?op=key    → 알림용 공개키 ({ok, ready, key}). 저장소(Upstash)가 연결 안 됐으면 ready:false → 화면에서 버튼을 숨김
//   POST ?op=sub    → {sub, items:[[seq,name,exp,lot]]} 구독 저장/갱신
//   POST ?op=unsub  → {endpoint} 구독 삭제
//   GET  ?op=run    → 하루 한 번(Vercel Cron, 한국시간 오전 9시대) 사용기한·회수 확인 후 알림 발송. 같은 날 두 번 돌지 않음
// 저장소: Vercel 마켓플레이스 Upstash Redis 무료 플랜(월 50만 명령). 연결하면 KV_REST_API_URL/TOKEN 환경변수가 자동으로 생김.
// 알림 서명 키(VAPID)는 처음 한 번 서버가 직접 만들어 저장소에 넣음 → 비밀값을 사람이 다룰 필요 없음.
// 저장하는 것: 푸시 주소(브라우저가 만든 무작위 주소)와 약 품목코드·약 이름·사용기한·제조번호만. 사람 이름표는 보내지 않음.
import crypto from 'crypto';
import { getQuery } from './_lib.js';
import { recallList } from './_recall.js';

const RURL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || '';
const RTOK = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || '';
const READY = !!(RURL && RTOK);
const MAX_SUBS = 5000; // 무료 한도 보호
const SITE = 'https://yakfind.vercel.app';

const b64u = b => Buffer.from(b).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64u = s => Buffer.from(String(s).replace(/-/g, '+').replace(/_/g, '/'), 'base64');

async function R(cmd) {
  const r = await fetch(RURL, { method: 'POST', headers: { Authorization: 'Bearer ' + RTOK, 'Content-Type': 'application/json' }, body: JSON.stringify(cmd) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.error) throw new Error('저장소 오류');
  return j.result;
}

// ── 알림 서명 키 (처음 한 번 만들어 저장) ──
let VAPID = null;
async function vapid() {
  if (VAPID) return VAPID;
  let v = await R(['GET', 'vapid']);
  if (!v) {
    const { publicKey, privateKey } = crypto.generateKeyPairSync('ec', { namedCurve: 'prime256v1' });
    const pj = publicKey.export({ format: 'jwk' });
    const fresh = JSON.stringify({ pub: b64u(Buffer.concat([Buffer.from([4]), unb64u(pj.x), unb64u(pj.y)])), jwk: privateKey.export({ format: 'jwk' }) });
    await R(['SET', 'vapid', fresh, 'NX']);
    v = await R(['GET', 'vapid']);
  }
  const o = JSON.parse(v);
  VAPID = { pub: o.pub, key: crypto.createPrivateKey({ key: o.jwk, format: 'jwk' }) };
  return VAPID;
}

// ── 웹 푸시 보내기 (RFC 8291 aes128gcm + RFC 8292 VAPID, 외부 라이브러리 없이) ──
function encrypt(sub, payload) {
  const uaPub = unb64u(sub.keys.p256dh), auth = unb64u(sub.keys.auth);
  const ecdh = crypto.createECDH('prime256v1'); ecdh.generateKeys();
  const asPub = ecdh.getPublicKey();
  const shared = ecdh.computeSecret(uaPub);
  const ikm = Buffer.from(crypto.hkdfSync('sha256', shared, auth, Buffer.concat([Buffer.from('WebPush: info\0'), uaPub, asPub]), 32));
  const salt = crypto.randomBytes(16);
  const cek = Buffer.from(crypto.hkdfSync('sha256', ikm, salt, Buffer.from('Content-Encoding: aes128gcm\0'), 16));
  const nonce = Buffer.from(crypto.hkdfSync('sha256', ikm, salt, Buffer.from('Content-Encoding: nonce\0'), 12));
  const c = crypto.createCipheriv('aes-128-gcm', cek, nonce);
  const body = Buffer.concat([c.update(Buffer.concat([Buffer.from(payload), Buffer.from([2])])), c.final(), c.getAuthTag()]);
  const head = Buffer.alloc(21); salt.copy(head, 0); head.writeUInt32BE(4096, 16); head.writeUInt8(65, 20);
  return Buffer.concat([head, asPub, body]);
}
async function sendPush(sub, data) {
  const v = await vapid();
  const aud = new URL(sub.endpoint).origin;
  const h = b64u(JSON.stringify({ typ: 'JWT', alg: 'ES256' }));
  const p = b64u(JSON.stringify({ aud, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: SITE }));
  const sig = crypto.sign('sha256', Buffer.from(h + '.' + p), { key: v.key, dsaEncoding: 'ieee-p1363' });
  const r = await fetch(sub.endpoint, {
    method: 'POST',
    headers: { Authorization: `vapid t=${h}.${p}.${b64u(sig)}, k=${v.pub}`, 'Content-Encoding': 'aes128gcm', 'Content-Type': 'application/octet-stream', TTL: '86400', Urgency: 'normal' },
    body: encrypt(sub, JSON.stringify(data)),
  });
  return r.status;
}

// ── 도우미 ──
const json = (res, code, o) => { res.statusCode = code; res.setHeader('Content-Type', 'application/json; charset=utf-8'); res.setHeader('Cache-Control', 'no-store'); res.setHeader('X-Robots-Tag', 'noindex'); res.end(JSON.stringify(o)); };
async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') { try { return JSON.parse(req.body); } catch { return {}; } }
  let s = ''; for await (const ch of req) { s += ch; if (s.length > 20000) break; }
  try { return JSON.parse(s); } catch { return {}; }
}
const idOf = endpoint => crypto.createHash('sha256').update(String(endpoint)).digest('hex').slice(0, 24);
const okEndpoint = e => { try { const u = new URL(e); return u.protocol === 'https:' && e.length < 1000; } catch { return false; } };
const kstDay = () => new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
const daysLeft = (exp, today) => /^\d{4}-\d{2}-\d{2}$/.test(exp) ? Math.round((Date.parse(exp) - Date.parse(today)) / 864e5) : null;
const cleanItems = a => (Array.isArray(a) ? a : []).slice(0, 80).filter(x => Array.isArray(x) && /^\d{6,12}$/.test(String(x[0])))
  .map(x => [String(x[0]), String(x[1] || '').replace(/[<>]/g, '').slice(0, 40), /^\d{4}-\d{2}-\d{2}$/.test(x[2]) ? x[2] : '', String(x[3] || '').replace(/[^0-9A-Za-z-]/g, '').slice(0, 20)]);

// ── 하루 한 번: 사용기한·회수 확인 ──
async function run(res) {
  const today = kstDay();
  const got = await R(['SET', 'run:' + today, '1', 'NX', 'EX', '172800']);
  if (got !== 'OK') return json(res, 200, { ok: true, skipped: '오늘 이미 확인했어요.' });
  const ids = (await R(['SMEMBERS', 'subs'])) || [];
  let recalls = [];
  try { recalls = await recallList(); } catch { /* 회수 정보가 안 오면 사용기한만 확인 */ }
  const bySeq = new Map(); recalls.forEach(r => { if (!bySeq.has(r.seq)) bySeq.set(r.seq, []); bySeq.get(r.seq).push(r); });
  let sent = 0, gone = 0;
  for (const id of ids) {
    const raw = await R(['GET', 'sub:' + id]);
    if (!raw) { await R(['SREM', 'subs', id]); continue; }
    const s = JSON.parse(raw); s.sent = s.sent || {};
    const msgs = [], marks = [];
    // 회수: 구독한 날 사흘 전 이후 새로 나온 회수 명령만 (예전 회수는 약 상자 화면에 이미 표시됨)
    const since = String(s.created || today).replace(/-/g, '');
    const sinceN = String(Number(since) - 3);
    for (const [seq, name, , lot] of s.items) {
      for (const r of bySeq.get(seq) || []) {
        if (r.date < sinceN) continue;
        const lots = String(r.lot || '').split(/,\s*/).map(x => x.replace(/\s/g, '').toUpperCase()).filter(Boolean);
        if (lot && lots.length && !lots.includes(lot.toUpperCase())) continue;
        const k = `rc:${seq}|${r.lot}|${r.date}`; if (s.sent[k]) continue;
        msgs.push({ p: 0, t: `⛔ 회수 소식: ${name || r.name}${lot ? '' : ' (제조번호 확인 필요)'}` }); marks.push(k);
      }
    }
    // 사용기한: 30일·7일 남았을 때, 오늘까지일 때, 지났을 때 한 번씩
    for (const [seq, name, exp] of s.items) {
      const d = daysLeft(exp, today); if (d === null || d > 30) continue;
      const stage = d < 0 ? 'over' : d === 0 ? 'd0' : d <= 7 ? 'd7' : 'd30';
      const k = `ex:${seq}:${exp}:${stage}`; if (s.sent[k]) continue;
      msgs.push({ p: d < 0 ? 1 : 2, t: d < 0 ? `${name} 사용기한이 지났어요` : d === 0 ? `${name} 오늘까지 쓸 수 있어요` : `${name} 사용기한 ${d}일 남았어요` }); marks.push(k);
    }
    if (!msgs.length) continue;
    msgs.sort((a, b) => a.p - b.p);
    const title = msgs[0].p === 0 ? '회수된 약이 있을 수 있어요' : '약 상자 사용기한 알림';
    const body = msgs.slice(0, 3).map(m => m.t).join('\n') + (msgs.length > 3 ? `\n외 ${msgs.length - 3}개` : '');
    let st = 0; try { st = await sendPush(s.sub, { title, body, url: '/mybox', tag: 'yak-' + today }); } catch { st = 0; }
    if (st === 404 || st === 410) { await R(['DEL', 'sub:' + id]); await R(['SREM', 'subs', id]); gone++; continue; }
    if (st >= 200 && st < 300) {
      sent++; marks.forEach(k => { s.sent[k] = today; });
      const keep = Object.entries(s.sent).sort((a, b) => b[1].localeCompare(a[1])).slice(0, 300); s.sent = Object.fromEntries(keep);
      await R(['SET', 'sub:' + id, JSON.stringify(s), 'EX', String(400 * 86400)]);
    }
  }
  return json(res, 200, { ok: true, subs: ids.length, sent, gone });
}

export default async function handler(req, res) {
  const q = getQuery(req);
  const ua = String(req.headers['user-agent'] || '');
  const op = /vercel-cron/i.test(ua) ? 'run' : String(q.op || 'key');
  if (!READY) return json(res, 200, { ok: false, ready: false, error: '알림 기능을 준비 중이에요.' });
  try {
    if (op === 'key') return json(res, 200, { ok: true, ready: true, key: (await vapid()).pub });
    if (op === 'run') return await run(res);
    if (req.method !== 'POST') return json(res, 405, { ok: false, error: 'POST로 보내 주세요.' });
    const b = await readBody(req);
    if (op === 'unsub') {
      if (!okEndpoint(b.endpoint)) return json(res, 400, { ok: false, error: '주소가 올바르지 않아요.' });
      const id = idOf(b.endpoint); await R(['DEL', 'sub:' + id]); await R(['SREM', 'subs', id]);
      return json(res, 200, { ok: true });
    }
    if (op === 'sub') {
      const sub = b.sub || {};
      if (!okEndpoint(sub.endpoint) || !sub.keys || !/^[A-Za-z0-9_-]{80,100}$/.test(sub.keys.p256dh || '') || !/^[A-Za-z0-9_-]{16,30}$/.test(sub.keys.auth || ''))
        return json(res, 400, { ok: false, error: '알림 정보가 올바르지 않아요.' });
      const id = idOf(sub.endpoint);
      const old = await R(['GET', 'sub:' + id]);
      if (!old && (await R(['SCARD', 'subs'])) >= MAX_SUBS) return json(res, 503, { ok: false, error: '지금은 알림 신청이 꽉 찼어요.' });
      const prev = old ? JSON.parse(old) : {};
      const rec = { sub: { endpoint: sub.endpoint, keys: { p256dh: sub.keys.p256dh, auth: sub.keys.auth } }, items: cleanItems(b.items), created: prev.created || kstDay(), sent: prev.sent || {} };
      await R(['SET', 'sub:' + id, JSON.stringify(rec), 'EX', String(400 * 86400)]);
      await R(['SADD', 'subs', id]);
      return json(res, 200, { ok: true, items: rec.items.length });
    }
    return json(res, 400, { ok: false, error: '없는 기능이에요.' });
  } catch (e) {
    return json(res, 502, { ok: false, error: '알림 서버가 잠시 응답하지 않아요.' });
  }
}

export { encrypt as _encrypt, sendPush as _sendPush };
