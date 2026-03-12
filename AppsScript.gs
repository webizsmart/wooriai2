function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);
    
    // 시트 상단에 제목행이 없다면 생성
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["신청시간", "성함", "이메일", "관심분야"]);
    }
    
    // 데이터 추가
    sheet.appendRow([
      new Date(), // 타임스탬프
      data.name,
      data.email,
      data.interest
    ]);
    
    return ContentService.createTextOutput(JSON.stringify({ "result": "success" }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ "result": "error", "error": err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// 브라우저 테스트용
function doGet(e) {
  return ContentService.createTextOutput("신청 시스템이 정상 작동 중입니다.");
}
