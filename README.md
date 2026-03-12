# Senior AI Business Center - Google Sheets 연동 가이드

본 랜딩 페이지의 상담 신청 폼을 구글 시트와 연동하려면 다음 단계를 완료해 주세요.

## 1. 구글 시트 준비
1. [구글 스프레드시트](https://sheets.google.com)로 이동하여 새 시트를 생성합니다.
2. 시트의 이름을 `Senior AI 신청 명단` 등으로 지정합니다.

## 2. Apps Script 설정
1. 시트 상단 메뉴에서 **확장 프로그램** > **Apps Script**를 클릭합니다.
2. 기존 코드를 모두 지우고 프로젝트 내 `AppsScript.gs` 파일의 내용을 복사해서 붙여넣습니다.
3. 상단의 **배포** > **새 배포**를 클릭합니다.
4. 유형 선택에서 **웹 앱**을 선택합니다.
5. 다음 설정을 확인합니다:
   - **설명**: `Form Submission Handler`
   - **다음 사용자로 실행**: `나 (Me)`
   - **액세스 권한이 있는 사용자**: `모든 사용자 (Anyone)` (**중요: 로그인이 필요 없도록 설정**)
6. **배포** 버튼을 클릭합니다.
7. 승인 요청이 뜨면 구글 계정으로 로그인하고 권한을 승인합니다.
8. 배포가 완료되면 생성된 **웹 앱 URL**을 복사합니다.

## 3. index.html 업데이트
1. `index.html` 파일을 엽니다.
2. 하단 `<script>` 부분의 `const WEB_APP_URL = '...';` 부분에 복사한 URL을 붙여넣습니다.

```javascript
const WEB_APP_URL = 'https://script.google.com/macros/s/AKfycb.../exec';
```

이제 폼을 제출하면 설정한 구글 시트에 데이터가 자동으로 기록됩니다!
