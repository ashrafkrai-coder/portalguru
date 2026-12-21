/**
 * Portal Guru — Google Apps Script (Code.gs) v7
 * Padanan penuh Tab & Kolum mengikut 19 menu dalam index.html
 * (Tanpa menu Kehadiran Murid dalam unit HEM)
 *
 * Cara Guna:
 * 1. Buka Google Sheet baharu -> Extensions -> Apps Script
 * 2. Padam kod asal dan tampal keseluruhan fail Code.gs ini
 * 3. Jalankan fungsi setupSheets() sekali untuk cipta semua Tab & Header secara automatik
 * 4. Deploy -> New deployment -> Web app -> Execute as: Me -> Who has access: Anyone
 * 5. Salin URL /exec dan tampal ke dalam Tetapan GSheet pada Portal Guru
 */

const TAB_CONFIG = {
  Users: ['Email', 'Name', 'School', 'PasswordHash', 'Avatar', 'CreatedAt'],
  State_Backup: ['Email', 'State_JSON', 'Updated_At'],

  // Kurikulum (9)
  schedule:    ['ID', 'Owner_Email', 'Tarikh_Masa', 'Jenis_Lampiran', 'Nama_Fail', 'URL_Atau_Data', 'Catatan', 'Raw_JSON', 'Updated_At'],
  rpt:         ['ID', 'Owner_Email', 'Tarikh_Masa', 'Jenis_Lampiran', 'Nama_Fail', 'URL_Atau_Data', 'Catatan', 'Raw_JSON', 'Updated_At'],
  rph:         ['ID', 'Owner_Email', 'Tarikh_Masa', 'Jenis_Lampiran', 'Nama_Fail', 'URL_Atau_Data', 'Catatan', 'Raw_JSON', 'Updated_At'],
  dskp:        ['ID', 'Owner_Email', 'Tarikh_Masa', 'Jenis_Lampiran', 'Nama_Fail', 'URL_Atau_Data', 'Catatan', 'Raw_JSON', 'Updated_At'],
  tasks:       ['ID', 'Owner_Email', 'Tarikh_Masa', 'Jenis_Lampiran', 'Nama_Fail', 'URL_Atau_Data', 'Catatan', 'Raw_JSON', 'Updated_At'],
  bookChecks:  ['ID', 'Owner_Email', 'Tarikh_Masa', 'Jenis_Lampiran', 'Nama_Fail', 'URL_Atau_Data', 'Catatan', 'Raw_JSON', 'Updated_At'],
  pbd:         ['ID', 'Owner_Email', 'Tarikh_Masa', 'Jenis_Lampiran', 'Nama_Fail', 'URL_Atau_Data', 'Catatan', 'Raw_JSON', 'Updated_At'],
  headcount:   ['ID', 'Owner_Email', 'Tarikh_Masa', 'Jenis_Lampiran', 'Nama_Fail', 'URL_Atau_Data', 'Catatan', 'Raw_JSON', 'Updated_At'],
  takwim:      ['ID', 'Owner_Email', 'Tarikh_Masa', 'Jenis_Lampiran', 'Nama_Fail', 'URL_Atau_Data', 'Catatan', 'Raw_JSON', 'Updated_At'],

  // HEM & Disiplin (4 — tanpa Kehadiran)
  ssdm:        ['ID', 'Owner_Email', 'Tarikh_Masa', 'Jenis_Lampiran', 'Nama_Fail', 'URL_Atau_Data', 'Catatan', 'Raw_JSON', 'Updated_At'],
  sop137:      ['ID', 'Owner_Email', 'Tarikh_Masa', 'Jenis_Lampiran', 'Nama_Fail', 'URL_Atau_Data', 'Catatan', 'Raw_JSON', 'Updated_At'],
  vandalisme:  ['ID', 'Owner_Email', 'Tarikh_Masa', 'Jenis_Lampiran', 'Nama_Fail', 'URL_Atau_Data', 'Catatan', 'Raw_JSON', 'Updated_At'],
  pengawas:    ['ID', 'Owner_Email', 'Tarikh_Masa', 'Jenis_Lampiran', 'Nama_Fail', 'URL_Atau_Data', 'Catatan', 'Raw_JSON', 'Updated_At'],

  // Kokurikulum KKQ (4)
  kkqMembers:  ['ID', 'Owner_Email', 'Tarikh_Masa', 'Jenis_Lampiran', 'Nama_Fail', 'URL_Atau_Data', 'Catatan', 'Raw_JSON', 'Updated_At'],
  kkqHafazan:  ['ID', 'Owner_Email', 'Tarikh_Masa', 'Jenis_Lampiran', 'Nama_Fail', 'URL_Atau_Data', 'Catatan', 'Raw_JSON', 'Updated_At'],
  kkq:         ['ID', 'Owner_Email', 'Tarikh_Masa', 'Jenis_Lampiran', 'Nama_Fail', 'URL_Atau_Data', 'Catatan', 'Raw_JSON', 'Updated_At'],
  kkqComp:     ['ID', 'Owner_Email', 'Tarikh_Masa', 'Jenis_Lampiran', 'Nama_Fail', 'URL_Atau_Data', 'Catatan', 'Raw_JSON', 'Updated_At'],

  // Peribadi (1)
  notices:     ['ID', 'Owner_Email', 'Tarikh_Masa', 'Jenis_Lampiran', 'Nama_Fail', 'URL_Atau_Data', 'Catatan', 'Raw_JSON', 'Updated_At']
};

const MODULE_KEYS = Object.keys(TAB_CONFIG).filter(k => k !== 'Users' && k !== 'State_Backup');

function setupSheets() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  Object.keys(TAB_CONFIG).forEach(tabName => {
    let sh = ss.getSheetByName(tabName) || ss.insertSheet(tabName);
    const headers = TAB_CONFIG[tabName];
    sh.getRange(1, 1, 1, headers.length)
      .setValues([headers])
      .setFontWeight('bold')
      .setBackground('#4f46e5')
      .setFontColor('#ffffff');
    sh.setFrozenRows(1);
    sh.autoResizeColumns(1, headers.length);
  });
}

function getOrCreateSheet(name) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    const headers = TAB_CONFIG[name] || ['ID', 'Owner_Email', 'Raw_JSON', 'Updated_At'];
    sh.getRange(1, 1, 1, headers.length)
      .setValues([headers])
      .setFontWeight('bold')
      .setBackground('#4f46e5')
      .setFontColor('#ffffff');
    sh.setFrozenRows(1);
  }
  return sh;
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return jsonResponse({ ok: true, service: 'Portal Guru API v7', tabs: Object.keys(TAB_CONFIG) });
}

function doPost(e) {
  try {
    const payload = JSON.parse(e.postData.contents || '{}');
    const action = payload.action || '';
    if (action === 'register') return handleRegister(payload);
    if (action === 'login') return handleLogin(payload);
    if (action === 'sync_push') return handleSyncPush(payload);
    if (action === 'sync_pull') return handleSyncPull(payload);
    return jsonResponse({ ok: false, error: 'Tindakan tidak dikenali: ' + action });
  } catch (err) {
    return jsonResponse({ ok: false, error: err.message });
  }
}

function handleRegister(p) {
  const email = String(p.email || '').trim().toLowerCase();
  const name = String(p.name || '').trim();
  const school = String(p.school || '').trim();
  const passwordHash = String(p.passwordHash || '').trim();
  if (!email || !passwordHash) return jsonResponse({ ok: false, error: 'Emel & kata laluan diperlukan.' });

  const sh = getOrCreateSheet('Users');
  const rows = sh.getDataRange().getValues();
  for (let i = 1; i < rows.length; i++) {
    if (String(rows[i][0]).trim().toLowerCase() === email) {
      return jsonResponse({ ok: false, error: 'Emel telah berdaftar.' });
    }
  }
  sh.appendRow([email, name, school, passwordHash, '', new Date().toISOString()]);
  return jsonResponse({ ok: true, user: { email, name, school, avatar: '' } });
}

function handleLogin(p) {
  const email = String(p.email || '').trim().toLowerCase();
  const passwordHash = String(p.passwordHash || '').trim();
  const sh = getOrCreateSheet('Users');
  const rows = sh.getDataRange().getValues();
  for (let i = 1; i < rows.length; i++) {
    if (String(rows[i][0]).trim().toLowerCase() === email && String(rows[i][3]).trim() === passwordHash) {
      return jsonResponse({
        ok: true,
        user: { email: rows[i][0], name: rows[i][1], school: rows[i][2], avatar: rows[i][4] || '' }
      });
    }
  }
  return jsonResponse({ ok: false, error: 'Emel atau kata laluan tidak sah.' });
}

function handleSyncPush(p) {
  const email = String(p.email || '').trim().toLowerCase();
  const state = p.state || {};
  if (!email) return jsonResponse({ ok: false, error: 'Emel pengguna diperlukan.' });
  const now = new Date().toISOString();

  const backupSh = getOrCreateSheet('State_Backup');
  const bRows = backupSh.getDataRange().getValues();
  let foundRow = -1;
  for (let i = 1; i < bRows.length; i++) {
    if (String(bRows[i][0]).trim().toLowerCase() === email) { foundRow = i + 1; break; }
  }
  const stateStr = JSON.stringify(state);
  if (foundRow > 0) backupSh.getRange(foundRow, 1, 1, 3).setValues([[email, stateStr, now]]);
  else backupSh.appendRow([email, stateStr, now]);

  MODULE_KEYS.forEach(key => {
    if (!Array.isArray(state[key])) return;
    const sh = getOrCreateSheet(key);
    const existing = sh.getDataRange().getValues();
    const header = existing[0] || TAB_CONFIG[key];
    const others = existing.slice(1).filter(r => String(r[1]).trim().toLowerCase() !== email);
    const newRows = [];

    state[key].forEach(item => {
      const id = item.id || Date.now();
      const tarikh = item.date || now.slice(0, 10);
      const atts = Array.isArray(item.attachments) ? item.attachments : [];
      atts.forEach(att => {
        const jenis = detectJenisLampiran(att);
        const urlOrData = att.type === 'link'
          ? (att.data || '')
          : '[DATA_BASE64: ' + (att.type || 'file').toUpperCase() + ' tersimpan dalam State_Backup]';
        newRows.push([id, email, tarikh, jenis, att.name || '-', urlOrData, '', JSON.stringify(item), now]);
      });
    });

    const finalRows = [header].concat(others, newRows);
    sh.clearContents();
    sh.getRange(1, 1, finalRows.length, header.length).setValues(finalRows);
    sh.getRange(1, 1, 1, header.length).setFontWeight('bold').setBackground('#4f46e5').setFontColor('#ffffff');
    sh.setFrozenRows(1);
  });

  return jsonResponse({ ok: true, updatedAt: now, tabsSynced: MODULE_KEYS.length });
}

function detectJenisLampiran(att) {
  const t = String(att?.type || '').toLowerCase();
  const d = String(att?.data || '');
  if (t === 'image') return 'Gambar';
  if (t === 'pdf') return 'PDF';
  if (t === 'link') {
    if (d.includes('docs.google.com/spreadsheets')) return 'Google Sheets';
    if (d.includes('drive.google.com')) return 'Google Drive';
    return 'Pautan Web';
  }
  return t || 'Lain-lain';
}

function handleSyncPull(p) {
  const email = String(p.email || '').trim().toLowerCase();
  if (!email) return jsonResponse({ ok: false, error: 'Emel pengguna diperlukan.' });
  const backupSh = getOrCreateSheet('State_Backup');
  const rows = backupSh.getDataRange().getValues();
  for (let i = 1; i < rows.length; i++) {
    if (String(rows[i][0]).trim().toLowerCase() === email) {
      return jsonResponse({ ok: true, state: JSON.parse(rows[i][1] || '{}'), updatedAt: rows[i][2] });
    }
  }
  return jsonResponse({ ok: true, state: {} });
}
