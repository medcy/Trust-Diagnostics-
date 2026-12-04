/**
 * Google Apps Script for Trust Diagnostics Appointment Sheet
 *
 * Setup:
 * 1. Open your Google Sheet -> Extensions -> Apps Script.
 * 2. Paste this entire code and click Save.
 * 3. Click Deploy -> New deployment -> Select type: Web app.
 * 4. Set "Execute as": Me, "Who has access": Anyone.
 * 5. Click Deploy, authorize permissions, and copy the Web App URL.
 * 6. Paste that URL into SHEET_WEBHOOK_URL in config.js.
 */

var SPREADSHEET_ID = "1mVJii63s2EV5kd6vXDmgsradLgkuGed7-WfrBE_1eYA";

function doPost(e) {
  var ss = SPREADSHEET_ID
    ? SpreadsheetApp.openById(SPREADSHEET_ID)
    : SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getActiveSheet();

  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "Timestamp",
      "Source",
      "Patient Name",
      "Phone Number",
      "Test / Package",
      "Visit Type / Slot",
      "Address / Notes"
    ]);
  }

  var data = JSON.parse(e.postData.contents);

  sheet.appendRow([
    new Date(),
    data.source || "Website",
    data.name || "",
    data.phone || "",
    data.test || "",
    data.visitType || data.slot || "",
    data.address || ""
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ status: "success" }))
    .setMimeType(ContentService.MimeType.JSON);
}
