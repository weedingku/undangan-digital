/**
 * Google Apps Script for Walimatul Ursy Afi & Rizkah
 * Target Google Sheet:
 * https://docs.google.com/spreadsheets/d/1sOexemaZRhUVlgIjLWDWpE2S6yyZbbJoBHFaH0r7BPI/edit?gid=0#gid=0
 *
 * Cara Deploy:
 * 1. Buka Google Sheet di atas > klik menu Extensions > Apps Script.
 * 2. Hapus kode lama, paste seluruh kode ini, lalu klik Save (Ctrl/Cmd + S).
 * 3. Klik Deploy > New deployment > pilih Type: Web app.
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 4. Klik Deploy, izinkan akses, lalu salin Web App URL yang muncul.
 * 5. Buat file `.env` di root project (salin dari `.env.example`) dan isi:
 *    VITE_GSCRIPT_URL=https://script.google.com/macros/s/....../exec
 */

var SPREADSHEET_ID = '1sOexemaZRhUVlgIjLWDWpE2S6yyZbbJoBHFaH0r7BPI';

function getTargetSheet() {
  var ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  var sheet = ss.getSheets()[0]; // gid=0
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Timestamp', 'Name', 'Attendance', 'Message']);
  }
  return sheet;
}

function doGet() {
  var sheet = getTargetSheet();
  var rows = sheet.getDataRange().getValues();
  var wishes = [];

  for (var i = rows.length - 1; i >= 1; i--) {
    if (rows[i][1] || rows[i][3]) {
      wishes.push({
        timestamp: rows[i][0],
        name: rows[i][1],
        attendance: rows[i][2],
        message: rows[i][3],
      });
    }
  }

  return ContentService.createTextOutput(JSON.stringify({ wishes: wishes }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  var sheet = getTargetSheet();
  var data = JSON.parse(e.postData.contents);

  sheet.appendRow([
    data.timestamp || new Date().toLocaleDateString('id-ID'),
    data.name || '',
    data.attendance || 'Hadir',
    data.message || '',
  ]);

  return ContentService.createTextOutput(JSON.stringify({ status: 'success' }))
    .setMimeType(ContentService.MimeType.JSON);
}
