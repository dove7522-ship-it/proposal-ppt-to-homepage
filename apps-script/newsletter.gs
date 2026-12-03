/** @OnlyCurrentDoc */
const NOTIFY_EMAIL = '알림받을@주소'; // 받지 않으려면 ''
const SHEET_NAME = '신청자';

function doPost(e) {
  const p = (e && e.parameter) || {};
  if (p.website) return reply('ok');
  const name = clean(p.name, 50);
  const email = clean(p.email, 120);
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return reply('invalid');
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      sheet.appendRow(['신청 일시', '이름', '이메일']);
      sheet.setFrozenRows(1);
    }
    sheet.appendRow([new Date(), name, email]);
  } finally {
    lock.releaseLock();
  }
  if (NOTIFY_EMAIL) {
    MailApp.sendEmail(NOTIFY_EMAIL, '[뉴스레터] 새 신청: ' + name,
      '이름: ' + name + '\n이메일: ' + email + '\n\n신청자 목록: ' + SpreadsheetApp.getActiveSpreadsheet().getUrl());
  }
  return reply('ok');
}

function clean(v, max) {
  let s = String(v || '').trim().slice(0, max);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function reply(t) { return ContentService.createTextOutput(t); }

function testRun() { doPost({ parameter: { name: '테스트', email: 'test@example.com' } }); }
