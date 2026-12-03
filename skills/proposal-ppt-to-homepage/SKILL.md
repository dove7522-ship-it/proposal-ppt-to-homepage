---
name: proposal-ppt-to-homepage
description: "강의·프로그램 제안서 PPT(.pptx)를 올리고 홈페이지로 만들어 달라고 할 때 사용. 제안서 내용과 사진을 담은 반응형 HTML 홈페이지를 만들고, 구글 시트로 연결된 뉴스레터 신청 폼까지 기본으로 넣는다."
---

# 제안서 PPT → 홈페이지 + 구글 연결 신청 폼

제안서(.pptx)를 받아 두 가지를 끝까지 만든다.

1. 제안서 내용으로 된 홈페이지 한 장(사진까지 담긴 HTML 파일 하나)
2. 홈페이지 안의 뉴스레터 신청 폼. 이름과 이메일을 받아 구글 시트에 쌓고, 신청마다 알림 메일을 보낸다.

신청 폼과 구글 연결은 사용자가 따로 말하지 않아도 기본으로 한다. 빼 달라고 할 때만 뺀다.

## 원칙

- 제안서에 있는 사실만 쓴다. 이름, 경력, 연락처, 수치, 날짜를 지어내지 않는다. 다듬는 건 도입 문장 정도다.
- 제안서의 모든 내용(프로그램, 커리큘럼 표, 운영 정보, 강사 소개, 연락처)을 빠짐없이 옮긴다.
- 사용자는 코딩을 모른다. 안내는 쉬운 말로, 다음에 할 일 한 가지씩 한다.
- 구글 권한 승인은 절대 대신 누르지 않는다. 사용자가 직접 하도록 안내한다.

## 시작할 때 확인할 것 (한 번만)

- 알림 메일을 받을 주소. 이전에 쓴 주소가 대화나 기억에 있으면 "이번에도 이 주소로 받을까요?"라고 묻고, 없으면 받을 주소를 묻는다.
- 제안서에 연락처가 여럿이면 홈페이지 문의란에 어느 것을 쓸지 묻는다. 하나만 있으면 묻지 않는다.

## 1. 제안서 읽기

1. 업로드 파일을 작업 폴더로 복사한다. 원본은 고치지 않는다.
2. 글과 표를 뽑는다: `python3 -I -m markitdown deck.pptx`. 안 되면 python-pptx로 슬라이드별 text_frame과 table을 출력한다.
3. 이미지를 뽑는다: `unzip`으로 풀고 `ppt/slides/_rels/slideN.xml.rels`에서 슬라이드별 이미지를 확인한다.
4. 주요 이미지(표지 그림, 책 표지, 강사 사진, 현장 사진, 교구 사진)를 PIL로 모아 한 장으로 보고 쓸 것을 고른다. 작은 아이콘은 쓰지 않는다.
5. 이미지는 JPEG로 줄인다(배경 그림은 긴 변 약 900px, 사진은 400~960px, 품질 78).

## 2. 페이지 구성

제안서 순서를 따르되 홈페이지 흐름으로 묶는다.

- 상단 메뉴: 고정, 가로 스크롤되는 링크, '뉴스레터' 링크, '문의하기' 버튼
- 첫 화면: 기관명, 큰 제목, 한 줄 슬로건, 소개 문장, 버튼 2개, 대표 그림
- 소개: 핵심 장점 3가지 + 기반 저서
- 프로그램 카드
- 수업 진행 방식: 단계 + 현장 사진
- 운영 패키지 표 + 운영 정보 + 공모사업 안내
- 커리큘럼: 프로그램별 탭, '4회·8회 과정만 보기' 같은 필터. 표는 휴대폰에서 카드형(.stack)으로 바뀐다.
- 저자 특강, 기대 효과, 강사 소개(저서, 강의 분야, 이력, 자격)
- **뉴스레터 신청** (아래 4단계)
- 문의: 이메일과 전화를 링크와 글자로 함께 표시

## 3. 만들기

- 게시 전에 `guide` 도구의 pages 항목을 읽고 규칙을 따른다. 외부 이미지는 막히므로 이미지는 data URI로 넣는다.
- 디자인
  - 주제에 맞는 아이디어를 하나 정한다(예: 영화 필름 프레임 + 도서관).
  - 깊은 바탕색 띠, 흰 바탕, 강조색 하나를 쓴다.
  - 제목은 Noto Serif KR, 본문은 Noto Sans KR(Google Fonts)을 쓰고 `word-break: keep-all`을 건다.
  - 라이트·다크 테마 모두에서 잘 읽히게 한다.
- 반복 데이터(프로그램, 커리큘럼 행, 특강)는 JS 배열로 두고 map().join('')으로 그린다. 외부에서 온 값은 escape한다.
- 작업 방식
  - 이미지 자리를 `{{hero}}` 같은 표시로 둔 template.html을 만든다.
  - 짧은 Python 스크립트로 base64를 넣어 index.html을 만든다.
  - 나중에 고칠 때(웹 앱 주소나 이메일 변경 등)도 template.html을 고친 뒤 다시 만든다.
- 점검
  - node로 스크립트 문법을 확인한다.
  - Playwright로 1280px 화면을 스크린샷으로 확인한다.
  - 390px 화면에서 가로로 넘치지 않는지(scrollWidth) 확인한다.
  - 신청 폼에 테스트 값을 넣고 메시지가 뜨는지 확인한다.

## 4. 뉴스레터 신청 폼 (기본 포함)

폼 구성

- 이름, 이메일
- 개인정보 수집·이용 동의 체크박스(필수)
- `<details>` 안내 문구: 수집 항목(이름, 이메일), 목적(뉴스레터·강좌 소식 발송), 보유 기간(수신 거부 또는 동의 철회 시까지), 동의하지 않을 권리
- 스팸 방지용 숨은 칸(name="website")
- 결과 메시지 영역(role=status, aria-live)

동작

- `<form id="nl" data-endpoint="">`. 구글 연결(5단계)이 끝나면 웹 앱 주소(…/exec)를 넣는다.
- 필드는 `form.elements.name`처럼 읽는다. `form.name`은 폼 자체의 속성이라 값이 안 읽힌다.
- 검사: 이름 비었음, 이메일 형식, 동의 안 함 → 각각 안내한다.
- 전송: `fetch(url,{method:'POST',mode:'no-cors',body:new URLSearchParams({name,email,website})})`. 성공하면 "○○님, 신청이 완료되었습니다"를 띄우고, 실패하면 이메일로 신청하라고 안내한다.
- 주소가 비어 있으면 완료처럼 보이지 않게 한다. "아직 접수가 연결되지 않았으니 이메일로 신청해 달라"고 안내한다.
- claude.ai에 게시한 페이지는 보안 정책 때문에 외부 전송이 막힌다. 실제 접수는 Netlify 등에 올린 페이지에서 된다고 꼭 알린다.

## 5. 구글 연결 (기본 포함)

홈페이지를 게시한 뒤 이어서 진행한다.

### Apps Script 코드

`알림받을@주소`는 시작할 때 확인한 주소로 바꾼다. 로컬 사본을 `뉴스레터 접수 코드.gs`로 저장해 함께 보낸다.

```javascript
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
```

### 연결 순서

1. **시트 만들기:** Google Drive 커넥터의 create_file로 빈 스프레드시트를 만든다. 제목은 '뉴스레터 신청자 (홈페이지 이름)', contentMimeType은 `application/vnd.google-apps.spreadsheet`다.
2. **브라우저 확인:** chrome-browser 스킬을 읽고 `tabs_context_mcp`로 Claude in Chrome 연결을 확인한다.
   - 연결돼 있지 않으면 "크롬을 연결해 주시면 이어서 할게요"라고 말하고 기다린다.
   - "연결됐어?"라고 물으면 다시 확인한다.
   - 그래도 브라우저를 쓸 수 없으면, 사용자가 직접 할 수 있도록 아래 3~6번을 쉬운 말로 안내하고 웹 앱 주소를 받아 넣어 준다.
3. **코드 넣기:** 시트를 열고 메뉴 확장 프로그램 → Apps Script를 누른다(새 탭으로 열림).
   - javascript_tool로 `monaco.editor.getModels()[0].setValue(code)`를 실행한다. 코드는 String.raw 템플릿으로 넘긴다.
   - 편집기를 클릭한 뒤 Ctrl+S로 저장하고, 상단에 'Drive에 저장됨'이 뜨는지 확인한다.
4. **테스트 실행:** 함수 목록에서 `testRun`을 고르고 실행한다. '승인 필요' 창이 뜨면 멈추고 사용자에게 이렇게 안내한다.
   - 권한 검토를 누르고 계정을 고른다.
   - 'Google에서 확인하지 않은 앱'이 나오면 고급 → 이동을 누른다.
   - 맨 아래까지 내려 모두 선택 → 계속을 누른다(허용 버튼 대신 이렇게 나오는 경우가 많다).
   - 팝업이 안 보이면 크롬 창 뒤나 작업 표시줄을 확인하고, 주소창의 팝업 차단을 풀어 다시 실행한다.
   - "했어"라고 하면 실행 로그에서 '실행이 완료됨'을 확인한다.
5. **웹 앱 배포:** 배포 → 새 배포 → 유형 선택(톱니바퀴) → 웹 앱을 고른다.
   - 설명에 '뉴스레터 신청 접수'를 적는다.
   - 실행은 '나', 액세스 권한이 있는 사용자는 '모든 사용자'로 두고 배포한다.
   - '액세스 승인'이 뜨면 다시 사용자가 승인하도록 안내한다.
6. **주소 받기:** 배포 → 배포 관리를 열고 javascript_tool로 본문에서 `https://script.google.com/macros/s/…/exec`를 찾는다. Escape로 닫는다.
7. **연결 테스트:** 시트 탭에서 javascript_tool로 같은 fetch(no-cors)를 보내 '연결 테스트' 신청을 한다. 몇 초 뒤 '신청자' 탭에 줄이 들어왔는지 스크린샷으로 확인한다.
8. **홈페이지 반영:** template.html의 `data-endpoint`에 주소를 넣고 다시 빌드한다. 게시 페이지를 갱신하고 HTML 파일을 다시 보낸다.
9. 작업한 브라우저 탭을 닫는다.

### 나중에 바꿀 때

- 알림 이메일이나 코드를 바꿀 때: Apps Script를 고친 뒤 저장하고, 배포 관리 → 연필 → 버전: 새 버전 → 배포를 누른다. 주소는 그대로라 홈페이지는 안 고쳐도 된다.
- 홈페이지에 보이는 이메일을 바꿀 때: 문의란과 폼 안내 문구를 모두 바꾼다. grep으로 빠진 곳이 없는지 확인한다.

## 6. 웹에 올리는 방법 안내

신청 접수는 직접 올린 홈페이지에서만 동작하므로 마무리에서 꼭 안내한다.

1. HTML 파일 이름을 `index.html`로 바꿔 빈 폴더에 넣는다.
2. app.netlify.com/drop 에 폴더를 끌어다 놓는다. 무료이고, 가입하면 주소 이름을 바꿀 수 있다.
3. 내 도메인을 쓰려면 도메인을 사서 Netlify에 연결한다.

링크만 급히 보낼 때는 게시 페이지의 공유 버튼으로 공개할 수 있다. 단, 그 페이지에서는 신청이 접수되지 않는다. 공개하면 연락처가 노출된다는 점도 알린다.

## 7. 보안 안내 (마무리에 짧게)

- 웹 앱은 시트에 한 줄을 추가하는 일만 한다. 주소를 알아도 목록은 못 본다.
- 신청자 시트는 공유하지 않는다.
- 뉴스레터에는 수신 거부 방법을 넣는다(남의 이메일로 신청할 수 있음).
- 구글 계정에는 2단계 인증을 켠다.
- 무료 계정은 하루 메일 발송 수에 한도가 있다.

## 마무리

- 홈페이지 한 줄 요약과 최종 HTML 파일을 전달한다.
- 구글 연결 결과를 알린다: 시트 링크, 알림 받는 주소, 테스트 줄을 지워도 된다는 점.
- 신청은 Netlify 등에 올린 뒤 동작한다는 점을 한 줄로 알린다.
- 아직 끝나지 않은 단계가 있으면(예: 브라우저 미연결, 권한 미승인) 무엇이 남았는지 분명히 말한다.