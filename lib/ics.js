// /api/ics?n=약이름&t=08:00,20:00&d=7&s=2026-12-12 → 휴대폰 캘린더에 넣는 복약 알림 파일(.ics)
// 저장하지 않고 그 자리에서 파일만 만들어 줌. 알림은 휴대폰 캘린더 앱이 울림(서버 비용·예약 작업 없음).
import { getQuery } from './_lib.js';

const pad = n => String(n).padStart(2, '0');
const icsText = v => String(v).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
// 한 줄 75바이트 넘으면 접기(RFC 5545)
function fold(line) {
  const out = []; let cur = '', bytes = 0;
  for (const ch of line) {
    const b = Buffer.byteLength(ch);
    if (bytes + b > (out.length ? 74 : 75)) { out.push(cur); cur = ''; bytes = 0; }
    cur += ch; bytes += b;
  }
  out.push(cur);
  return out.join('\r\n ');
}

export default function handler(req, res) {
  const q = getQuery(req);
  const name = String(q.n || '약').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 30) || '약';
  const times = [...new Set(String(q.t || '').split(',').map(s => s.trim()).filter(s => /^([01]\d|2[0-3]):[0-5]\d$/.test(s)))].slice(0, 6);
  const days = Math.max(0, Math.min(365, parseInt(q.d, 10) || 0)); // 0 = 끝없이
  const kst = new Date(Date.now() + 9 * 3600e3);
  const s = /^\d{4}-\d{2}-\d{2}$/.test(String(q.s || '')) ? String(q.s) : kst.toISOString().slice(0, 10);
  if (!times.length) {
    res.statusCode = 400; res.setHeader('Content-Type', 'text/plain; charset=utf-8'); res.setHeader('Cache-Control', 'no-store');
    return res.end('알림 시간을 하나 이상 골라 주세요.');
  }
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');
  const day = s.replace(/-/g, '');
  const L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//yakfind.vercel.app//medication reminder//KO', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    'BEGIN:VTIMEZONE', 'TZID:Asia/Seoul', 'BEGIN:STANDARD', 'DTSTART:19700101T000000', 'TZOFFSETFROM:+0900', 'TZOFFSETTO:+0900', 'TZNAME:KST', 'END:STANDARD', 'END:VTIMEZONE'];
  const desc = `${name} 먹을 시간이에요. 처방약은 약 봉투, 일반약은 설명서에 적힌 용법대로 드세요. — 이 약, 어디 있지? yakfind.vercel.app/mybox`;
  times.forEach((t, i) => {
    const [h, m] = t.split(':');
    L.push('BEGIN:VEVENT', `UID:${day}-${h}${m}-${i}-${Math.random().toString(36).slice(2, 10)}@yakfind.vercel.app`, `DTSTAMP:${stamp}`,
      `DTSTART;TZID=Asia/Seoul:${day}T${h}${m}00`, 'DURATION:PT10M', `RRULE:FREQ=DAILY${days ? `;COUNT=${days}` : ''}`,
      `SUMMARY:${icsText(`💊 ${name} 먹을 시간`)}`, `DESCRIPTION:${icsText(desc)}`, 'TRANSP:TRANSPARENT',
      'BEGIN:VALARM', 'ACTION:DISPLAY', 'TRIGGER:PT0M', `DESCRIPTION:${icsText(`${name} 먹을 시간`)}`, 'END:VALARM', 'END:VEVENT');
  });
  L.push('END:VCALENDAR');
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/calendar; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="yak-alarm.ics"; filename*=UTF-8''${encodeURIComponent(name + ' 복약 알림.ics')}`);
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  res.end(L.map(fold).join('\r\n') + '\r\n');
}
