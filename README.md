# proposal-ppt-to-homepage

**강의·프로그램 제안서 PPT를 올리면, 소개 홈페이지와 구글 시트로 연결된 뉴스레터 신청 폼을 만들어 주는 Claude 스킬**

> A Claude skill that turns a lecture/program proposal deck (.pptx) into a one-page promotional website, with a newsletter signup form wired to Google Sheets.

PPT를 넘겨 보는 웹 슬라이드로 바꾸는 스킬은 많습니다. 이 스킬은 다릅니다. 제안서 내용을 **기관 담당자가 읽는 소개 홈페이지**로 다시 짜고, 관심 있는 사람이 바로 **소식을 신청**할 수 있게 해 줍니다.

## 무엇을 만들어 주나요

- **홈페이지 한 장:** 사진까지 파일 하나에 담긴 HTML이라 어디에나 올릴 수 있습니다.
  - 소개, 프로그램 카드, 수업 진행 방식, 운영 패키지 표
  - 커리큘럼(프로그램별 탭, 과정별 필터)
  - 강사 소개, 문의처
  - 휴대폰 화면 자동 대응, 다크 모드 지원
- **뉴스레터 신청 폼:** 이름과 이메일을 받고, 개인정보 수집·이용 동의(필수)와 스팸 방지 숨은 칸을 넣습니다.
- **구글 시트 연결:** 신청자가 구글 시트 '신청자' 탭에 한 줄씩 쌓이고, 신청마다 알림 메일이 옵니다(Google Apps Script 웹 앱).

## 이렇게 씁니다

1. Claude 대화창에 제안서 PPT를 올립니다.
2. "이 제안서로 홈페이지 만들어 줘"라고 말합니다.
3. 알림 받을 이메일을 알려 줍니다.
4. Claude가 홈페이지를 만들고, 구글 시트와 신청 접수 코드를 연결합니다.
5. 구글 권한 승인 창이 두 번 뜨면 **직접** 승인합니다. Claude는 대신 누르지 않습니다.
6. 받은 HTML 파일을 `index.html`로 이름을 바꿔 [Netlify Drop](https://app.netlify.com/drop)에 끌어다 놓으면 공개 주소가 생깁니다.

신청 폼이 필요 없으면 "신청 폼 없이"라고 말하면 됩니다.

## 설치

### claude.ai (웹·데스크톱 앱)

1. 이 저장소의 `skills/proposal-ppt-to-homepage` 폴더를 zip으로 압축합니다(zip 안에 `SKILL.md`가 들어 있어야 합니다).
2. claude.ai **설정 → 기능(Capabilities) → 스킬**에서 업로드합니다.

### Claude Code

```bash
git clone https://github.com/dove7522-ship-it/proposal-ppt-to-homepage.git
cp -R proposal-ppt-to-homepage/skills/proposal-ppt-to-homepage ~/.claude/skills/
```

## 필요한 것

- **Claude:** 파일 업로드와 코드 실행이 되는 환경
- **구글 계정:** 신청자 시트와 알림 메일용
- **(선택) Google Drive 커넥터:** 시트를 자동으로 만듭니다.
- **(선택) Claude in Chrome:** Apps Script 붙여 넣기와 배포를 Claude가 대신 진행합니다. 없으면 Claude가 순서를 안내하고, 사용자가 직접 붙여 넣으면 됩니다.

Apps Script 코드는 [`apps-script/newsletter.gs`](apps-script/newsletter.gs)에도 따로 있습니다. 맨 위 `NOTIFY_EMAIL`만 바꿔서 쓰세요.

## 꼭 알아 둘 점

- **접수가 되는 곳:** claude.ai에 게시한 미리보기 페이지에서는 보안 정책 때문에 신청이 전송되지 않습니다. Netlify 등에 직접 올린 페이지에서 동작합니다.
- **코드를 고친 뒤:** Apps Script를 고쳤다면 **배포 관리 → 수정(연필) → 버전: 새 버전 → 배포**를 해야 반영됩니다. 주소는 그대로입니다.
- **보안:**
  - 웹 앱은 시트에 한 줄을 추가하는 일만 합니다. 주소를 알아도 신청자 목록은 볼 수 없습니다.
  - 신청자 시트는 공유하지 마세요.
  - 뉴스레터에는 수신 거부 방법을 넣으세요.
  - 구글 계정에는 2단계 인증을 켜 두세요.
- **사실만 옮기기:** 제안서에 없는 경력, 수치, 연락처는 지어내지 않도록 설계했습니다. 그래도 공개 전에 내용을 꼭 확인하세요.

## 만든 사람

한국인문학교육연구소 · 인문학 실천교실 '읽쓰듣말실'

도서관 인문학 프로그램 제안서로 홈페이지를 만든 실제 작업 과정을 Claude와 함께 스킬로 정리했습니다.

## 라이선스

MIT
