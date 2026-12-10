function doPost(e) {
  const out = ok => ContentService.createTextOutput(JSON.stringify({ok})).setMimeType(ContentService.MimeType.JSON);
  const lock = LockService.getScriptLock();
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.website || !d.size || !/^\+?[0-9 \-]{10,16}$/.test(d.mobile) || !/^\S+@\S+\.\S+$/.test(d.email) || !d.business) return out(false);
    // The leading ' stops typed text from running as a spreadsheet formula
    const safe = v => "'" + String(v || "").slice(0, 100);
    lock.waitLock(10000);
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (!sheet.getLastRow()) sheet.appendRow(["Submission Date","Sales Team Size","Customer Mobile Number","Customer Email","Business Type","Lead Source","Campaign Name","Business Name","Name"]);
    sheet.appendRow([new Date(), safe(d.size), safe(d.mobile), safe(d.email), safe(d.business), safe(d.source), safe(d.campaign), safe(d.company), safe(d.fullname)]);
    return out(true);
  } catch (err) { return out(false); } finally { lock.releaseLock(); }
}
