/**
 * Optional Google Sheets + Email Receiver (Google Apps Script)
 *
 * If you want every Talent and Interview submission ALSO logged automatically
 * into a Google Sheet (which you can view as a table or export to Excel .xlsx):
 *
 * 1. Create a new Google Sheet (https://sheets.new).
 * 2. Open Extensions -> Apps Script, paste this script, and Save.
 * 3. Click Deploy -> New deployment -> Web app:
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 4. Copy the Web App URL and add it as VITE_SUBMISSIONS_WEBHOOK_URL
 *    in your .env or GitHub Actions repository variables.
 */

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheetName = data.sheet === 'Interviews' ? 'Interviews' : 'Talents';
    var sheet = ss.getSheetByName(sheetName);

    if (!sheet) {
      sheet = ss.insertSheet(sheetName);
      if (sheetName === 'Talents') {
        sheet.appendRow([
          'Timestamp',
          'Reference Code',
          'Full Name',
          'Gender',
          'Age',
          'City',
          'Contact',
          'Category',
          'Audition Link',
          'Bio',
          'Attachment Name',
        ]);
      } else {
        sheet.appendRow([
          'Timestamp',
          'Tracking Number',
          'Request Type',
          'Organization',
          'Contact Person',
          'Email',
          'Phone',
          'Proposed Date',
          'Topics',
        ]);
      }
      sheet.getRange(1, 1, 1, sheet.getLastColumn()).setFontWeight('bold');
    }

    if (sheetName === 'Talents') {
      sheet.appendRow([
        new Date(),
        data.referenceCode || '',
        data.fullName || '',
        data.gender || '',
        data.age || '',
        data.city || '',
        data.contact || '',
        data.category || '',
        data.auditionLink || '',
        data.bio || '',
        data.attachmentName || '',
      ]);
    } else {
      sheet.appendRow([
        new Date(),
        data.trackingNumber || '',
        data.requestType || '',
        data.organization || '',
        data.contactPerson || '',
        data.email || '',
        data.phone || '',
        data.proposedDate || '',
        data.topics || '',
      ]);
    }

    return ContentService.createTextOutput(
      JSON.stringify({ok: true}),
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ok: false, error: String(err)}),
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
