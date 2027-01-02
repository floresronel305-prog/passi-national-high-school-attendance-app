// Google Apps Script: nag-e-email sa teacher kapag may bagong enrollment request
const TEACHERS = 'PALITAN@gmail.com'; // puwedeng marami, paghiwalayin ng comma
const API_KEY = 'AIzaSyDWHy5y1leawlsXG7lIC7lLlSOsSKYFqBo';
const PROJECT = 'pnhs-attendance-c37d4';
function doPost(e) {
  const token = e.postData.contents;
  const who = UrlFetchApp.fetch('https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=' + API_KEY,
    {method: 'post', contentType: 'application/json', payload: JSON.stringify({idToken: token})});
  const uid = JSON.parse(who.getContentText()).users[0].localId;
  const res = UrlFetchApp.fetch('https://firestore.googleapis.com/v1/projects/' + PROJECT + '/databases/(default)/documents/enroll/' + uid,
    {headers: {Authorization: 'Bearer ' + token}});
  const f = JSON.parse(res.getContentText()).fields;
  if (f.approved.booleanValue) return ContentService.createTextOutput('skip');
  const cache = CacheService.getScriptCache();
  if (cache.get(uid)) return ContentService.createTextOutput('sent');
  MailApp.sendEmail(TEACHERS, 'PNHS App: bagong enrollment request',
    'Pangalan: ' + f.name.stringValue + '\nSection: ' + f.cls.stringValue + '\nEmail: ' + f.email.stringValue +
    '\n\nBuksan ang app para i-approve o tanggihan.');
  cache.put(uid, '1', 21600);
  return ContentService.createTextOutput('ok');
}
// Patakbuhin ito nang isang beses para payagan ang pag-send ng email
function testEmail() {
  UrlFetchApp.fetch('https://www.google.com');
  MailApp.sendEmail(TEACHERS, 'PNHS App test', 'Gumagana ang email.');
}
