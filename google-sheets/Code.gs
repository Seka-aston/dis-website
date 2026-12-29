/**
 * D.I.S. website forms → Google Sheets
 *
 * Paste this whole file into the Apps Script editor of the Google Sheet that should
 * collect the website's form submissions (Extensions → Apps Script), then deploy it as
 * a web app. Step-by-step instructions: README.md, section "Form submissions → Google Sheets".
 *
 * Every submission becomes one row, on its own tab per form:
 *   Contact form            → "Contact messages"
 *   Program registrations   → "Program registrations" (one tab for all programs, with a Program column)
 *   Partner with Us form    → "Partnership requests"
 * Tabs and column headings are created automatically. When the website adds a new question
 * (for example on a new program), a new column is added at the end; existing rows are untouched.
 */

// Who gets an email for each submission.
//   ''              → the Google account that deployed this script
//   'a@x.com, b@y'  → these addresses
//   'none'          → no emails
const NOTIFY_EMAIL = '';

// The website sends a "form" value with each submission; this picks its tab.
const TABS = {
  'Contact': 'Contact messages',
  'Program registration': 'Program registrations',
  'Partnership inquiry': 'Partnership requests',
};

const TIMESTAMP = 'Submitted at';

function doPost(e) {
  const p = (e && e.parameter) || {};

  // Spam bots fill in the hidden "_gotcha" field; pretend it worked and drop it.
  if (p._gotcha) return json_({ ok: true });

  let labels = {};
  try {
    labels = JSON.parse(p._labels || '{}');
  } catch (err) {
    labels = {};
  }

  const kind = String(p.form || 'Other');
  const tabName = TABS[kind] || kind;

  // The order of the questions on the form. Apps Script receives fields in no particular order,
  // so the website sends it in "_order"; fields missing from it go last.
  let order = [];
  try {
    order = JSON.parse(p._order || '[]');
  } catch (err) {
    order = [];
  }
  const rank = (k) => (order.indexOf(k) === -1 ? order.length : order.indexOf(k));

  // Field name → column heading, in the form's order.
  const entries = Object.keys(p)
    .filter((k) => k !== 'form' && k.charAt(0) !== '_')
    .sort((a, b) => rank(a) - rank(b))
    .map((k) => ({ heading: String(labels[k] || humanize_(k)).trim(), value: String(p[k]).trim() }));

  const lock = LockService.getScriptLock();
  lock.waitLock(30000); // two people submitting at once must not overwrite each other's rows
  try {
    const sheet = sheet_(tabName);
    const headings = headings_(sheet, entries.map((x) => x.heading));
    const row = headings.map((h) => {
      if (h === TIMESTAMP) return new Date();
      const hit = entries.find((x) => x.heading === h);
      return hit ? safe_(hit.value) : '';
    });
    sheet.appendRow(row);
  } finally {
    lock.releaseLock();
  }

  notify_(kind, p, entries);
  return json_({ ok: true });
}

// Opening the web app URL in a browser shows this, so you can check the deployment works.
function doGet() {
  return ContentService.createTextOutput('D.I.S. form collector is running.');
}

// ─── helpers ────────────────────────────────────────────────────────────────

function sheet_(name) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.getRange(1, 1).setValue(TIMESTAMP);
    sheet.setFrozenRows(1);
    sheet.getRange('1:1').setFontWeight('bold');
    sheet.getRange('A:A').setNumberFormat('yyyy-mm-dd hh:mm');
    sheet.getRange(1, 1, sheet.getMaxRows(), sheet.getMaxColumns()).setWrap(true); // long answers wrap instead of overflowing
    sheet.setColumnWidth(1, 140); // room for "yyyy-mm-dd hh:mm" (dates don't wrap)
  }
  return sheet;
}

/** Returns the tab's headings, adding any of `wanted` that aren't there yet at the end. */
function headings_(sheet, wanted) {
  const width = Math.max(sheet.getLastColumn(), 1);
  const current = sheet.getRange(1, 1, 1, width).getValues()[0].map(String);
  if (!current[0]) current[0] = TIMESTAMP;
  const missing = wanted.filter((h, i) => h && current.indexOf(h) === -1 && wanted.indexOf(h) === i);
  if (missing.length) {
    // A new tab has 26 columns; add more when a form has more questions than that, wrapped like the rest.
    const needed = current.length + missing.length;
    const max = sheet.getMaxColumns();
    if (needed > max) {
      sheet.insertColumnsAfter(max, needed - max);
      sheet.getRange(1, max + 1, sheet.getMaxRows(), needed - max).setWrap(true);
    }
    sheet.getRange(1, current.length + 1, 1, missing.length).setValues([missing]).setFontWeight('bold');
  }
  return current.concat(missing);
}

/** "guardian_phone" → "Guardian phone" (used when the website didn't send a label). */
function humanize_(key) {
  const s = String(key).replace(/[_-]+/g, ' ').trim();
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/** Stops text that starts with =, +, - or @ from running as a spreadsheet formula. */
function safe_(value) {
  return /^[=+\-@]/.test(value) ? "'" + value : value;
}

function notify_(kind, p, entries) {
  const to = NOTIFY_EMAIL.trim() || Session.getEffectiveUser().getEmail();
  if (!to || to.toLowerCase() === 'none') return;
  const body = entries
    .filter((x) => x.value)
    .map((x) => x.heading + ': ' + x.value)
    .join('\n');
  const link = SpreadsheetApp.getActiveSpreadsheet().getUrl();
  const options = { to: to, subject: String(p._subject || 'Website: ' + kind), body: body + '\n\nAll submissions: ' + link };
  if (p.email) options.replyTo = String(p.email);
  try {
    MailApp.sendEmail(options);
  } catch (err) {
    console.error('Email not sent: ' + err); // the row is already saved, so the submission isn't lost
  }
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
