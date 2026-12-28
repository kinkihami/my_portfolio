/**
 * Saves contact form messages to this Google Sheet.
 * Paste into the sheet's Extensions > Apps Script, then Deploy > New deployment > Web app,
 * with "Execute as: Me" and "Who has access: Anyone".
 * Set the web app URL as CONTACT_SHEET_URL in .env.local and in Vercel.
 */
function doPost(e) {
  const m = JSON.parse(e.postData.contents);
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Received", "Name", "Email", "Phone", "Subject", "Message"]);
  }
  // The leading apostrophe keeps "+91…" and "=…" as plain text instead of running as a formula.
  const text = (value) => (value ? "'" + value : "");
  sheet.appendRow([new Date(), text(m.name), text(m.email), text(m.phone), text(m.subject), text(m.message)]);
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}
