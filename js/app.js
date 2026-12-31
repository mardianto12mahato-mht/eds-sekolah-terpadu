/**
 * EDS Sekolah Terpadu — Controller Utama, Router Instan, Dialog Modal Native & Event Delegation
 */
(function () {
  'use strict';

  const I = (n) => window.EDS_ICON(n);
  const V = window.EDS_VIEWS;
  const API = window.EDS_API;
  const DATA = window.EDS_DATA;

  const SESI_KEY = 'eds_sesi_aktif_v1';
  const THEME_KEY = 'eds_tema_v1';
  const MAX_CLIENT_BYTES = 4 * 1024 * 1024; // 4 MB aman sebelum base64

  const state = {
    route: 'dashboard',
    seq: 0,
    me: null,
    pengaturan: {},
    periode: [],
    periodeAktifId: '',
    periodeAktif: null,
    usersRingkas: [],
    users: [],
    audit: [],
    bundle: { indikator: [], penilaian: [], bukti: [], benahi: [], supervisi: [], ringkasan: { snp: { rata: 0, nilai100: 0, dinilai: 0, total: 0 }, rapor: { rata: 0, nilai100: 0, dinilai: 0, total: 0, baik: 0, sedang: 0, kurang: 0 }, banpdm: { rata: 0, dinilai: 0, total: 0, predikat: { kode: '-', label: '-', nilai: 0 } }, status_count: {}, snp_bars: [], prioritas: [], benahi_status: {}, benahi_anggaran: 0, total_indikator: 0, total_dinilai: 0, total_disetujui: 0, total_bukti: 0, total_benahi: 0 } },
    ui: { std: 'SNP', q: '', status: 'semua', kelompok: 'semua', bStd: 'SEMUA', bQ: '', lapMode: 'lengkap', cfgTab: 'profil' }
  };

  const ROUTE_TITLES = {
    dashboard: 'Dashboard Mutu',
    instrumen: 'Instrumen EDS',
    bukti: 'Bukti Fisik',
    benahi: 'Rencana Benahi / RKT',
    validasi: 'Validasi & Supervisi',
    laporan: 'Laporan & Ekspor',
    pengaturan: 'Pengaturan'
  };

  const $ = (id) => document.getElementById(id);
  let toastTimer = null;

  function toast(msg, kind) {
    const el = $('toast');
    if (!el) return;
    el.textContent = msg;
    el.className = 'toast' + (kind === 'err' ? ' is-err' : kind === 'ok' ? ' is-ok' : '');
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 3200);
  }

  function applyTheme(theme) {
    if (theme === 'dark' || theme === 'light') {
      document.documentElement.setAttribute('data-theme', theme);
      try { localStorage.setItem(THEME_KEY, theme); } catch (e) { /* noop */ }
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    const btn = $('btnTheme');
    if (btn) {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark' ||
        (!document.documentElement.getAttribute('data-theme') && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
      btn.innerHTML = I(isDark ? 'sun' : 'moon');
      btn.setAttribute('aria-label', isDark ? 'Ganti ke tema terang' : 'Ganti ke tema gelap');
    }
  }

  function initFallbackLightDismiss() {
    if ('closedBy' in HTMLDialogElement.prototype) return;
    document.querySelectorAll('dialog[closedby="any"]').forEach((dialog) => {
      let downOutside = false;
      const outside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      dialog.addEventListener('pointerdown', (e) => { downOutside = outside(e); });
      dialog.addEventListener('pointerup', (e) => { if (downOutside && outside(e)) dialog.close(); });
    });
  }

  function bukaDialog(judul, bodyHtml, footHtml) {
    const dlg = $('appDialog');
    $('dlgTitle').textContent = judul;
    clearDlgError();
    $('dlgBody').innerHTML = bodyHtml;
    $('dlgFoot').innerHTML = footHtml || '<button type="button" class="btn" data-dlg-close>Tutup</button>';
    if (!dlg.open) dlg.showModal();
  }

  function showDlgError(msg) {
    const el = $('dlgError');
    if (el) {
      el.textContent = msg || 'Terjadi kesalahan saat menyimpan.';
      el.hidden = false;
      el.scrollIntoView({ block: 'nearest' });
    }
    toast(msg || 'Terjadi kesalahan saat menyimpan.', 'err');
  }

  function clearDlgError() {
    const el = $('dlgError');
    if (el) {
      el.textContent = '';
      el.hidden = true;
    }
  }

  function setDlgBusy(formId, busy, labelBusy) {
    const btn = document.querySelector('button[type="submit"][form="' + formId + '"]');
    if (!btn) return;
    if (busy) {
      if (!btn.hasAttribute('data-orig-html')) btn.setAttribute('data-orig-html', btn.innerHTML);
      btn.disabled = true;
      btn.textContent = labelBusy || 'Menyimpan...';
    } else {
      btn.disabled = false;
      if (btn.hasAttribute('data-orig-html')) {
        btn.innerHTML = btn.getAttribute('data-orig-html');
        btn.removeAttribute('data-orig-html');
      }
    }
  }

  function tutupDialog() {
    clearDlgError();
    const dlg = $('appDialog');
    if (dlg && dlg.open) dlg.close();
  }

  // =====================================================================
  // SESI & AUTH
  // =====================================================================
  function simpanSesiLocal() {
    try {
      sessionStorage.setItem(SESI_KEY, JSON.stringify({
        token: API.token,
        mode: API.mode,
        uid: state.me ? state.me.id : '',
        me: state.me
      }));
    } catch (e) { /* noop */ }
  }

  function simpanBootCache(bootData) {
    try {
      if (API.uid) sessionStorage.setItem('eds_boot_' + API.uid, JSON.stringify(bootData));
    } catch (e) { /* noop */ }
  }

  function bacaBootCache() {
    try {
      if (!API.uid) return null;
      const raw = sessionStorage.getItem('eds_boot_' + API.uid);
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  }

  function hapusSesi() {
    DATA.hapusSemua();
    try {
      sessionStorage.removeItem(SESI_KEY);
      if (API.uid) sessionStorage.removeItem('eds_boot_' + API.uid);
    } catch (e) { /* noop */ }
    API.token = '';
    API.uid = '';
    state.me = null;
  }

  function terapkanBoot(boot) {
    if (!boot) return;
    state.me = boot.me;
    state.pengaturan = boot.pengaturan || {};
    state.periode = boot.periode || [];
    state.periodeAktifId = boot.periode_aktif_id || (state.periode[0] ? state.periode[0].id : '');
    state.periodeAktif = state.periode.find((p) => p.id === state.periodeAktifId) || state.periode[0] || null;
    state.usersRingkas = boot.users_ringkas || [];
    if (boot.data) {
      state.bundle = boot.data;
      DATA.simpanLangsung('eds.bundle', { periode_id: state.periodeAktifId }, boot.data);
    }
    API.uid = state.me ? state.me.id : '';
    simpanSesiLocal();
    simpanBootCache(boot);
    updateShell();
  }

  function tampilkanLogin(errMsg) {
    $('loginScreen').hidden = false;
    $('appShell').hidden = true;
    const errEl = $('loginError');
    if (errMsg) {
      errEl.textContent = errMsg;
      errEl.hidden = false;
    } else {
      errEl.hidden = true;
    }
    API.hangatkan('eds');
  }

  function tampilkanApp() {
    $('loginScreen').hidden = true;
    $('appShell').hidden = false;
  }

  function updateShell() {
    if (!state.me) return;
    $('brandSchool').textContent = state.pengaturan.nama_sekolah || 'Sekolah Anda';
    $('userName').textContent = state.me.nama_lengkap || state.me.username;
    $('userRole').textContent = state.me.role_label || state.me.role;
    const ini = String(state.me.nama_lengkap || state.me.username || 'U')
      .split(/\s+/).slice(0, 2).map((s) => s[0]).join('').toUpperCase();
    $('userAvatar').textContent = ini || 'U';

    const sel = $('periodeSelect');
    sel.innerHTML = (state.periode || []).map((p) => (
      '<option value="' + V.esc(p.id) + '"' + (p.id === state.periodeAktifId ? ' selected' : '') + '>' + V.esc(p.tahun || p.nama_periode) + '</option>'
    )).join('');

    const badgeVal = $('badgeValidasi');
    const sc = (state.bundle && state.bundle.ringkasan && state.bundle.ringkasan.status_count) || {};
    const antre = (sc.menunggu || 0) + (sc.revisi || 0);
    if (badgeVal) {
      badgeVal.textContent = String(antre);
      badgeVal.hidden = antre === 0;
    }

    const pill = $('connPill');
    if (pill) {
      const demo = API.mode === 'demo';
      pill.classList.toggle('is-demo', demo);
      $('connText').textContent = demo ? 'Demo Lokal' : (API.lastMs ? 'GAS · ' + API.lastMs + ' ms' : 'GAS Aktif');
    }
  }

  function setelahLogin(token, mode, boot) {
    API.token = token;
    API.mode = mode;
    if (boot) {
      terapkanBoot(boot);
    }
    tampilkanApp();
    navigasi(parseHash().route || 'dashboard', false);
    // Prefetch data tambahan jika admin
    if (['admin', 'kepsek'].includes(state.me.role)) {
      DATA.prefetch([['users.list', {}], ['audit.list', {}]], false);
    }
  }

  function parseHash() {
    const raw = (location.hash || '#/dashboard').replace(/^#\/?/, '');
    const [routePart, queryPart] = raw.split('?');
    const route = ROUTE_TITLES[routePart] ? routePart : 'dashboard';
    const q = {};
    if (queryPart) {
      new URLSearchParams(queryPart).forEach((v, k) => { q[k] = v; });
    }
    return { route, q };
  }

  function tandaiNavAktif(route) {
    document.querySelectorAll('.side-nav a[data-route], .bottom-nav a[data-route]').forEach((a) => {
      if (a.getAttribute('data-route') === route) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    $('pageCrumb').textContent = ROUTE_TITLES[route] || 'EDS Sekolah';
    document.title = (ROUTE_TITLES[route] || 'EDS') + ' | EDS Sekolah Terpadu';
  }

  function renderSaatIni() {
    const main = $('mainContent');
    if (!main || !state.me) return;
    let html = '';
    if (state.route === 'dashboard') html = V.dashboard(state);
    else if (state.route === 'instrumen') html = V.instrumen(state, state.ui);
    else if (state.route === 'bukti') html = V.bukti(state, state.ui);
    else if (state.route === 'benahi') html = V.benahi(state);
    else if (state.route === 'validasi') html = V.validasi(state);
    else if (state.route === 'laporan') html = V.laporan(state, state.ui);
    else if (state.route === 'pengaturan') html = V.pengaturan(state, state.ui);
    main.innerHTML = html;
    updateShell();
  }

  function navigasi(route, updateHash) {
    if (!ROUTE_TITLES[route]) route = 'dashboard';
    const q = parseHash().q;
    if (route === 'instrumen' && q.std && ['SNP', 'RAPOR', 'BANPDM'].includes(q.std)) {
      state.ui.std = q.std;
      state.ui.kelompok = 'semua';
    }
    state.route = route;
    if (updateHash !== false) {
      const targetHash = '#/' + route + (route === 'instrumen' && state.ui.std ? '?std=' + state.ui.std : '');
      if (location.hash !== targetHash) history.replaceState(null, '', targetHash);
    }
    tandaiNavAktif(route);
    tutupDrawer();

    const seq = ++state.seq;
    const main = $('mainContent');
    let skelTimer = null;
    const tugas = [Q('eds.bundle', { periode_id: state.periodeAktifId })];
    if (route === 'pengaturan' && ['admin', 'kepsek'].includes(state.me.role)) {
      tugas.push(Q('users.list', {}));
      tugas.push(Q('audit.list', {}));
    }

    // Skeleton hanya muncul bila > 90 ms agar navigasi dari cache bebas kedip
    skelTimer = setTimeout(() => {
      if (seq === state.seq) main.classList.add('is-reloading');
    }, 90);

    Promise.all(tugas).then((hasil) => {
      clearTimeout(skelTimer);
      main.classList.remove('is-reloading');
      if (seq !== state.seq) return;
      if (hasil[0]) state.bundle = hasil[0];
      if (hasil[1]) state.users = hasil[1];
      if (hasil[2]) state.audit = hasil[2];
      renderSaatIni();
    }).catch((err) => {
      clearTimeout(skelTimer);
      main.classList.remove('is-reloading');
      toast(err.message || 'Gagal memuat data.', 'err');
    });
  }

  function muatUlangSetelahTulis(pesan) {
    if (pesan) toast(pesan, 'ok');
    const calls = [Q('eds.bundle', { periode_id: state.periodeAktifId }, { paksa: true })];
    if (state.route === 'pengaturan' && ['admin', 'kepsek'].includes(state.me.role)) {
      calls.push(Q('users.list', {}, { paksa: true }));
      calls.push(Q('audit.list', {}, { paksa: true }));
    }
    return Promise.all(calls).then((h) => {
      if (h[0]) state.bundle = h[0];
      if (h[1]) {
        state.users = h[1];
        state.usersRingkas = h[1].filter((u) => u.aktif).map((u) => ({
          id: u.id, nama_lengkap: u.nama_lengkap, role: u.role, role_label: u.role_label || u.role
        }));
      }
      if (h[2]) state.audit = h[2];
      renderSaatIni();
    });
  }

  function tutupDrawer() {
    $('sidebar').classList.remove('is-open');
    $('drawerBackdrop').hidden = true;
  }

  // =====================================================================
  // MODAL DIALOGS
  // =====================================================================
  function bukaModalNilai(indId) {
    const ind = state.bundle.indikator.find((x) => x.id === indId);
    if (!ind) return;
    const n = state.bundle.penilaian.find((r) => r.indikator_id === indId) || {};
    const buktiInd = state.bundle.bukti.filter((b) => b.indikator_id === indId);
    const me = state.me;
    const canEdit = me.role !== 'pengawas';
    const canApprove = ['admin', 'kepsek', 'tpmps'].includes(me.role);
    const dis = canEdit ? '' : ' disabled';

    const rubrikHtml = [1, 2, 3, 4].map((k) => {
      const checked = Number(n.skor) === k ? ' checked' : '';
      return (
        '<label class="rubrik-opt">' +
          '<input type="radio" name="skor" value="' + k + '"' + checked + dis + ' required>' +
          '<div><strong>Skor ' + k + '</strong><span>' + V.esc(ind['rubrik_' + k] || '') + '</span></div>' +
        '</label>'
      );
    }).join('');

    const picOptions = '<option value="">— Belum ditentukan —</option>' +
      (state.usersRingkas || []).map((u) => (
        '<option value="' + V.esc(u.id) + '"' + (n.pic_user_id === u.id ? ' selected' : '') + '>' + V.esc(u.nama_lengkap) + ' (' + V.esc(u.role_label) + ')</option>'
      )).join('');

    const raporFields = ind.standar_utama === 'RAPOR'
      ? '<div class="form-grid">' +
          '<div class="field"><label for="mSkorRapor">Nilai Rapor Pendidikan (0–100)</label><input id="mSkorRapor" name="skor_rapor" type="number" step="0.1" min="0" max="100" value="' + V.esc(n.skor_rapor !== undefined ? n.skor_rapor : '') + '"' + dis + '></div>' +
          '<div class="field"><label for="mSkorLalu">Nilai Tahun Lalu (opsional)</label><input id="mSkorLalu" name="skor_lalu" type="number" step="0.1" min="0" max="100" value="' + V.esc(n.skor_lalu !== undefined ? n.skor_lalu : '') + '"' + dis + '></div>' +
        '</div>'
      : '';

    const buktiMini = buktiInd.length
      ? '<div class="item-list">' + buktiInd.map((bk) => {
          const href = V.safeUrl(bk.url);
          return '<div class="item-row" style="padding:8px 10px"><div class="small"><strong>' + V.esc(bk.judul) + '</strong></div>' +
            (href ? '<a class="btn btn-sm" href="' + V.esc(href) + '" target="_blank" rel="noopener noreferrer">Buka</a>' : '<span class="small muted">Demo</span>') + '</div>';
        }).join('') + '</div>'
      : '<p class="small muted">Belum ada bukti fisik terhubung.</p>';

    const body =
      '<form id="formNilai" class="stack" data-ind-id="' + V.esc(ind.id) + '">' +
        '<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center">' +
          V.badgeStandar(ind.standar_utama) +
          '<span class="badge b-belum">' + V.esc(ind.kelompok) + '</span>' +
          V.badgeStatus(n.status || 'belum') +
        '</div>' +
        '<p class="small muted">' + V.esc(ind.deskripsi) + '</p>' +
        (ind.bukti_wajib ? '<div class="note note-info small"><strong>Bukti Fisik Disarankan:</strong> ' + V.esc(ind.bukti_wajib) + '</div>' : '') +
        (n.catatan_revisi ? '<div class="note note-bad small"><strong>Catatan Revisi:</strong> ' + V.esc(n.catatan_revisi) + '</div>' : '') +
        '<fieldset class="rubrik-fieldset"><legend>Pilih Skor Capaian (1–4)</legend>' + rubrikHtml + '</fieldset>' +
        raporFields +
        '<div class="field"><label for="mKondisi">Kondisi Nyata / Deskripsi Kinerja</label><textarea id="mKondisi" name="kondisi_nyata"' + dis + ' placeholder="Tuliskan kondisi objektif sekolah saat ini beserta fakta/data...">' + V.esc(n.kondisi_nyata || '') + '</textarea></div>' +
        '<div class="field"><label for="mAkar">Akar Masalah (Refleksi PBD — wajib jika skor ≤ 2)</label><textarea id="mAkar" name="akar_masalah"' + dis + ' placeholder="Mengapa indikator ini belum optimal?">' + V.esc(n.akar_masalah || '') + '</textarea></div>' +
        '<div class="field"><label for="mRekom">Rekomendasi Awal / Ide Benahi</label><textarea id="mRekom" name="rekomendasi_awal"' + dis + ' placeholder="Langkah perbaikan yang disarankan...">' + V.esc(n.rekomendasi_awal || '') + '</textarea></div>' +
        (canApprove ? '<div class="field"><label for="mPic">Penanggung Jawab (PIC)</label><select id="mPic" name="pic_user_id">' + picOptions + '</select></div>' : '') +
        '<div class="stack" style="gap:8px">' +
          '<div style="display:flex;justify-content:space-between;align-items:center"><strong class="small">Bukti Fisik Terhubung (' + buktiInd.length + ')</strong>' +
            (canEdit ? '<button type="button" class="btn btn-sm" data-act="open-bukti" data-id="' + V.esc(ind.id) + '">' + I('upload') + 'Tambah Bukti</button>' : '') +
          '</div>' +
          buktiMini +
        '</div>' +
      '</form>';

    let foot = '<button type="button" class="btn" data-dlg-close>Tutup</button>';
    if (canEdit) {
      foot += '<button type="button" class="btn" data-act="save-nilai" data-status="draft">Simpan Draft</button>';
      foot += '<button type="button" class="btn btn-primary" data-act="save-nilai" data-status="menunggu">' + I('check') + 'Ajukan Validasi</button>';
      if (canApprove) {
        foot += '<button type="button" class="btn btn-ok" data-act="save-nilai" data-status="disetujui">' + I('shield') + 'Setujui</button>';
      }
    }
    bukaDialog(ind.kode + ' — ' + ind.judul, body, foot);
  }

  function bukaModalBukti(indId) {
    const opts = state.bundle.indikator.map((ind) => (
      '<option value="' + V.esc(ind.id) + '"' + (ind.id === indId ? ' selected' : '') + '>[' + V.esc(ind.standar_utama) + '] ' + V.esc(ind.kode) + ' — ' + V.esc(ind.judul.slice(0, 62)) + '</option>'
    )).join('');

    const body =
      '<form id="formBukti" class="stack">' +
        '<div class="field"><label for="bkInd">Pilih Indikator Terkait</label><select id="bkInd" name="indikator_id" required>' + opts + '</select></div>' +
        '<div class="field"><label for="bkJudul">Judul Bukti Fisik</label><input id="bkJudul" name="judul" required placeholder="Contoh: Dokumen KSP 2026/2027 (Disahkan)"></div>' +
        '<fieldset class="rubrik-fieldset"><legend>Metode Penyimpanan Bukti</legend>' +
          '<label class="rubrik-opt"><input type="radio" name="jenis" value="link" checked><div><strong>Tautan URL (Google Drive / Docs / Lainnya)</strong><span>Direkomendasikan untuk berkas besar atau video.</span></div></label>' +
          '<label class="rubrik-opt"><input type="radio" name="jenis" value="file"><div><strong>Unggah File Langsung ke Google Drive Sekolah</strong><span>PDF, JPG, PNG, DOC/DOCX, XLS/XLSX, PPT/PPTX (maks. 4 MB).</span></div></label>' +
        '</fieldset>' +
        '<div class="field" id="wrapUrl"><label for="bkUrl">URL Tautan Bukti (https://...)</label><input id="bkUrl" name="url" type="url" placeholder="https://drive.google.com/file/d/..."></div>' +
        '<div class="field" id="wrapFile" hidden><label for="bkFile">Pilih Berkas dari Perangkat</label><input id="bkFile" name="file" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp,.doc,.docx,.xls,.xlsx,.ppt,.pptx"></div>' +
        '<div class="field"><label for="bkKet">Keterangan (opsional)</label><textarea id="bkKet" name="keterangan" placeholder="Ringkasan isi atau halaman yang relevan..."></textarea></div>' +
      '</form>';

    const foot =
      '<button type="button" class="btn" data-dlg-close>Batal</button>' +
      '<button type="submit" form="formBukti" class="btn btn-primary">' + I('upload') + 'Simpan Bukti</button>';

    bukaDialog('Tambah Bukti Fisik EDS', body, foot);
  }

  function bukaModalBenahi(dataObj) {
    const x = dataObj || {};
    const opts = '<option value="">— Umum / Lintas Standar —</option>' + state.bundle.indikator.map((ind) => (
      '<option value="' + V.esc(ind.id) + '"' + (ind.id === x.indikator_id ? ' selected' : '') + '>[' + V.esc(ind.standar_utama) + '] ' + V.esc(ind.kode) + ' — ' + V.esc(ind.judul.slice(0, 60)) + '</option>'
    )).join('');

    const body =
      '<form id="formBenahi" class="stack">' +
        '<input type="hidden" name="id" value="' + V.esc(x.id || '') + '">' +
        '<div class="field"><label for="bnInd">Indikator Terkait (Identifikasi)</label><select id="bnInd" name="indikator_id">' + opts + '</select></div>' +
        '<div class="field"><label for="bnAkar">Akar Masalah (Refleksi)</label><textarea id="bnAkar" name="akar_masalah" placeholder="Penyebab utama rendahnya skor...">' + V.esc(x.akar_masalah || '') + '</textarea></div>' +
        '<div class="field"><label for="bnProg">Program / Kegiatan Benahi</label><input id="bnProg" name="program_benahi" required value="' + V.esc(x.program_benahi || '') + '" placeholder="Contoh: Penguatan Numerasi via Kombel & Pojok Matematika"></div>' +
        '<div class="field"><label for="bnArkas">Padanan Kegiatan ARKAS / Pembiayaan</label><input id="bnArkas" name="kegiatan_arkas" value="' + V.esc(x.kegiatan_arkas || '') + '" placeholder="Contoh: Pengadaan alat peraga / pelatihan guru"></div>' +
        '<div class="form-grid">' +
          '<div class="field"><label for="bnBiaya">Estimasi Biaya (Rp)</label><input id="bnBiaya" name="estimasi_biaya" type="number" min="0" step="1000" value="' + V.esc(x.estimasi_biaya || 0) + '"></div>' +
          '<div class="field"><label for="bnSumber">Sumber Dana</label><select id="bnSumber" name="sumber_dana">' + ['BOSP Reguler', 'BOSP Kinerja', 'Dana Daerah / Lainnya', 'Non-Biaya / Swadaya'].map((s) => '<option' + (x.sumber_dana === s ? ' selected' : '') + '>' + s + '</option>').join('') + '</select></div>' +
          '<div class="field"><label for="bnPic">Penanggung Jawab (PIC)</label><input id="bnPic" name="pic_nama" value="' + V.esc(x.pic_nama || '') + '" placeholder="Nama guru / tim"></div>' +
          '<div class="field"><label for="bnTarget">Target Waktu</label><select id="bnTarget" name="target_waktu">' + ['Triwulan 1', 'Triwulan 2', 'Triwulan 3', 'Triwulan 4', 'Sepanjang Tahun'].map((t) => '<option' + (x.target_waktu === t ? ' selected' : '') + '>' + t + '</option>').join('') + '</select></div>' +
          '<div class="field"><label for="bnStatus">Status Pelaksanaan</label><select id="bnStatus" name="status">' + [['rencana', 'Rencana'], ['berjalan', 'Berjalan'], ['selesai', 'Selesai'], ['tertunda', 'Tertunda']].map((s) => '<option value="' + s[0] + '"' + (x.status === s[0] ? ' selected' : '') + '>' + s[1] + '</option>').join('') + '</select></div>' +
          '<div class="field"><label for="bnProgNum">Progres (%)</label><input id="bnProgNum" name="progres" type="number" min="0" max="100" value="' + V.esc(x.progres || 0) + '"></div>' +
        '</div>' +
        '<div class="field"><label for="bnHasil">Indikator Keberhasilan</label><input id="bnHasil" name="indikator_hasil" value="' + V.esc(x.indikator_hasil || '') + '" placeholder="Contoh: Skor numerasi naik minimal +6 poin"></div>' +
      '</form>';

    bukaDialog(x.id ? 'Ubah Program Benahi' : 'Tambah Program Benahi (PBD → RKT)', body,
      '<button type="button" class="btn" data-dlg-close>Batal</button>' +
      '<button type="submit" form="formBenahi" class="btn btn-primary">' + I('check') + 'Simpan Program</button>'
    );
  }

  function bukaModalSupervisi() {
    const opts = '<option value="">— Umum / Keseluruhan Sekolah —</option>' + state.bundle.indikator.map((ind) => (
      '<option value="' + V.esc(ind.id) + '">[' + V.esc(ind.standar_utama) + '] ' + V.esc(ind.kode) + ' — ' + V.esc(ind.judul.slice(0, 60)) + '</option>'
    )).join('');
    const body =
      '<form id="formSupervisi" class="stack">' +
        '<div class="field"><label for="spInd">Indikator Sasaran</label><select id="spInd" name="indikator_id">' + opts + '</select></div>' +
        '<div class="field"><label for="spIsi">Catatan Temuan Supervisi</label><textarea id="spIsi" name="isi_catatan" required placeholder="Tuliskan hasil pemantauan / verifikasi lapangan..."></textarea></div>' +
        '<div class="field"><label for="spRekom">Rekomendasi Tindak Lanjut</label><textarea id="spRekom" name="rekomendasi" placeholder="Langkah perbaikan yang disarankan untuk sekolah..."></textarea></div>' +
      '</form>';
    bukaDialog('Catatan Supervisi Pengawas / Kepala Sekolah', body,
      '<button type="button" class="btn" data-dlg-close>Batal</button>' +
      '<button type="submit" form="formSupervisi" class="btn btn-primary">' + I('check') + 'Simpan Catatan</button>'
    );
  }

  function bukaModalRevisi(indId) {
    const body =
      '<form id="formRevisi" class="stack" data-ind-id="' + V.esc(indId) + '">' +
        '<div class="field"><label for="revCat">Catatan Perbaikan (Wajib)</label><textarea id="revCat" name="catatan" required placeholder="Jelaskan data/bukti apa yang perlu dilengkapi atau diperbaiki..."></textarea></div>' +
      '</form>';
    bukaDialog('Minta Revisi Penilaian', body,
      '<button type="button" class="btn" data-dlg-close>Batal</button>' +
      '<button type="submit" form="formRevisi" class="btn btn-danger">Kirim Permintaan Revisi</button>'
    );
  }

  function bukaModalUser(u) {
    const x = u || {};
    const isKepsek = state.me.role === 'kepsek';
    const roleOpts = [
      ['admin', 'Admin / Operator'], ['kepsek', 'Kepala Sekolah'],
      ['tpmps', 'Tim TPMPS'], ['guru', 'Guru / PTK'], ['pengawas', 'Pengawas / Asesor']
    ].filter((r) => !(isKepsek && r[0] === 'admin'));

    const body =
      '<form id="formUser" class="stack" novalidate>' +
        '<input type="hidden" name="id" value="' + V.esc(x.id || '') + '">' +
        '<div class="form-grid">' +
          '<div class="field"><label for="uUser">Username</label><input id="uUser" name="username" required value="' + V.esc(x.username || '') + '" autocorrect="off" autocapitalize="none" spellcheck="false" placeholder="mis. guru.kelas5"><span class="hint">3–32 karakter (huruf, angka, titik, _ atau -). Otomatis huruf kecil, tanpa spasi.</span></div>' +
          '<div class="field"><label for="uNama">Nama Lengkap</label><input id="uNama" name="nama_lengkap" required value="' + V.esc(x.nama_lengkap || '') + '" placeholder="mis. Budi Santoso, S.Pd."></div>' +
          '<div class="field"><label for="uRole">Peran (Role)</label><select id="uRole" name="role">' + roleOpts.map((r) => '<option value="' + r[0] + '"' + (x.role === r[0] ? ' selected' : '') + '>' + r[1] + '</option>').join('') + '</select></div>' +
          '<div class="field"><label for="uTugas">Penugasan Standar (Khusus Guru)</label><select id="uTugas" name="penugasan_standar">' +
            [['SEMUA', 'Semua Standar'], ['SNP', '8 SNP saja'], ['RAPOR', 'Rapor / PBD saja'], ['BANPDM', 'BAN-PDM saja'], ['SNP,BANPDM', '8 SNP & BAN-PDM'], ['SNP,RAPOR', '8 SNP & Rapor']].map((t) => '<option value="' + t[0] + '"' + ((x.penugasan_standar || 'SEMUA') === t[0] ? ' selected' : '') + '>' + t[1] + '</option>').join('') +
          '</select></div>' +
          '<div class="field"><label for="uNip">NIP (opsional)</label><input id="uNip" name="nip" value="' + V.esc(x.nip || '') + '"></div>' +
          '<div class="field"><label for="uJab">Jabatan</label><input id="uJab" name="jabatan" value="' + V.esc(x.jabatan || '') + '"></div>' +
          '<div class="field span-2"><label for="uPass">' + (x.id ? 'Kata Sandi Baru (kosongkan jika tidak diganti)' : 'Kata Sandi Awal (min. 6 karakter)') + '</label><input id="uPass" name="password" type="password"' + (x.id ? '' : ' required minlength="6"') + ' autocomplete="new-password" placeholder="Minimal 6 karakter"></div>' +
          (x.id ? '<div class="field"><label for="uAktif">Status Akun</label><select id="uAktif" name="aktif"><option value="true"' + (x.aktif !== false ? ' selected' : '') + '>Aktif</option><option value="false"' + (x.aktif === false ? ' selected' : '') + '>Nonaktif</option></select></div>' : '') +
        '</div>' +
      '</form>';

    bukaDialog(x.id ? 'Ubah Akun Pengguna' : 'Tambah Pengguna Multi-Role', body,
      '<button type="button" class="btn" data-dlg-close>Batal</button>' +
      '<button type="submit" form="formUser" class="btn btn-primary">' + I('check') + 'Simpan Akun</button>'
    );
  }

  function bukaModalPeriode() {
    const nextYr = String(new Date().getFullYear() + 1);
    const body =
      '<form id="formPeriode" class="stack">' +
        '<div class="form-grid">' +
          '<div class="field"><label for="prThn">Tahun (4 digit)</label><input id="prThn" name="tahun" required pattern="\\d{4}" value="' + nextYr + '"></div>' +
          '<div class="field"><label for="prNama">Nama Periode</label><input id="prNama" name="nama_periode" required value="EDS Tahun ' + nextYr + '"></div>' +
          '<div class="field"><label for="prMulai">Tanggal Mulai</label><input id="prMulai" name="tanggal_mulai" type="date" value="' + nextYr + '-01-05"></div>' +
          '<div class="field"><label for="prSelesai">Tanggal Selesai</label><input id="prSelesai" name="tanggal_selesai" type="date" value="' + nextYr + '-12-20"></div>' +
        '</div>' +
        '<label style="display:flex;align-items:center;gap:8px;font-size:0.9rem"><input type="checkbox" name="aktif" style="width:18px;height:18px;min-height:18px" checked> Jadikan periode aktif sekarang</label>' +
      '</form>';
    bukaDialog('Buat Periode EDS Baru', body,
      '<button type="button" class="btn" data-dlg-close>Batal</button>' +
      '<button type="submit" form="formPeriode" class="btn btn-primary">Buat Periode</button>'
    );
  }

  function fileToBase64(file) {
    return new Promise((resolve, reject) => {
      const fr = new FileReader();
      fr.onload = () => resolve(String(fr.result || ''));
      fr.onerror = () => reject(new Error('Gagal membaca berkas.'));
      fr.readAsDataURL(file);
    });
  }

  // =====================================================================
  // EVENT LISTENERS (DELEGATION)
  // =====================================================================
  function ikatEvent() {
    // Navigasi hash & prefetch saat kursor/sentuhan mendekat
    window.addEventListener('hashchange', () => {
      if (!state.me) return;
      navigasi(parseHash().route, false);
    });

    ['mouseover', 'touchstart', 'focusin'].forEach((ev) => {
      document.addEventListener(ev, (e) => {
        const a = e.target.closest && e.target.closest('a[data-route]');
        if (!a || !state.me) return;
        DATA.prefetch([['eds.bundle', { periode_id: state.periodeAktifId }]], true);
      }, { passive: true });
    });

    // Toggle sidebar mobile & tema
    $('btnMenuToggle').addEventListener('click', () => {
      const open = $('sidebar').classList.toggle('is-open');
      $('drawerBackdrop').hidden = !open;
    });
    $('drawerBackdrop').addEventListener('click', tutupDrawer);
    $('btnTheme').addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme');
      const sysDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      const next = (cur === 'dark' || (!cur && sysDark)) ? 'light' : 'dark';
      applyTheme(next);
    });

    // Ganti periode aktif di topbar
    $('periodeSelect').addEventListener('change', (e) => {
      state.periodeAktifId = e.target.value;
      state.periodeAktif = state.periode.find((p) => p.id === state.periodeAktifId) || null;
      Q('eds.bundle', { periode_id: state.periodeAktifId }, { paksa: true }).then((d) => {
        state.bundle = d;
        renderSaatIni();
        toast('Berpindah ke ' + (state.periodeAktif ? state.periodeAktif.nama_periode : 'periode baru'), 'ok');
      }).catch((err) => toast(err.message, 'err'));
    });

    // Login server
    $('loginForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = $('btnLoginSubmit');
      const u = $('loginUser').value.trim();
      const p = $('loginPass').value;
      $('loginError').hidden = true;
      btn.disabled = true;
      API.mode = 'server';
      DATA.hapusSemua();
      T('auth.login', { username: u, password: p }, {
        lengkap: true,
        sesudah: [['app.boot', {}]]
      }).then((res) => {
        const bootRes = res.sesudah && res.sesudah[0];
        if (bootRes && bootRes.ok) {
          setelahLogin(res.data.token, 'server', bootRes.data);
        } else {
          API.token = res.data.token;
          return T('app.boot', {}).then((b) => setelahLogin(res.data.token, 'server', b));
        }
      }).catch((err) => {
        $('loginError').textContent = err.message || 'Gagal masuk.';
        $('loginError').hidden = false;
      }).finally(() => { btn.disabled = false; });
    });

    // Login Demo Lokal (multi-role)
    document.querySelectorAll('.demo-role-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const role = btn.getAttribute('data-demo-role');
        API.mode = 'demo';
        DATA.hapusSemua();
        T('auth.login', { role }, { lengkap: true, sesudah: [['app.boot', {}]] }).then((res) => {
          const b = res.sesudah && res.sesudah[0] && res.sesudah[0].data;
          setelahLogin(res.data.token, 'demo', b);
          toast('Masuk Mode Demo sebagai ' + (b.me.role_label || role), 'ok');
        });
      });
    });

    // Toggle lihat sandi
    $('btnTogglePass').addEventListener('click', () => {
      const inp = $('loginPass');
      const show = inp.type === 'password';
      inp.type = show ? 'text' : 'password';
      $('btnTogglePass').setAttribute('aria-pressed', String(show));
      $('btnTogglePass').setAttribute('aria-label', show ? 'Sembunyikan kata sandi' : 'Lihat kata sandi');
    });

    // Logout
    $('btnLogout').addEventListener('click', () => {
      if (API.token && API.mode === 'server') {
        T('auth.logout', {}, { diam: true }).catch(() => {});
      }
      hapusSesi();
      tampilkanLogin('');
      toast('Anda telah keluar dengan aman.');
    });

    // Click delegation global
    document.addEventListener('click', (e) => {
      if (e.target.closest('[data-dlg-close]')) {
        tutupDialog();
        return;
      }
      const btn = e.target.closest('[data-act]');
      if (!btn) return;
      const act = btn.getAttribute('data-act');
      const id = btn.getAttribute('data-id') || '';

      if (act === 'set-std') {
        state.ui.std = btn.getAttribute('data-std');
        state.ui.kelompok = 'semua';
        history.replaceState(null, '', '#/instrumen?std=' + state.ui.std);
        renderSaatIni();
      } else if (act === 'set-lapmode') {
        state.ui.lapMode = btn.getAttribute('data-mode');
        renderSaatIni();
      } else if (act === 'set-cfgtab') {
        state.ui.cfgTab = btn.getAttribute('data-tab');
        renderSaatIni();
        if (state.ui.cfgTab === 'pengguna' && ['admin', 'kepsek'].includes(state.me.role) && !state.users.length) {
          Q('users.list', {}).then((u) => { if (u) { state.users = u; renderSaatIni(); } }).catch((er) => toast(er.message, 'err'));
        }
      } else if (act === 'open-nilai') {
        bukaModalNilai(id);
      } else if (act === 'open-bukti') {
        bukaModalBukti(id);
      } else if (act === 'quick-benahi') {
        const ind = state.bundle.indikator.find((x) => x.id === id) || {};
        const n = state.bundle.penilaian.find((r) => r.indikator_id === id) || {};
        bukaModalBenahi({
          indikator_id: ind.id,
          akar_masalah: n.akar_masalah || '',
          program_benahi: n.rekomendasi_awal || ('Penguatan ' + (ind.judul || ''))
        });
      } else if (act === 'new-benahi') {
        bukaModalBenahi({});
      } else if (act === 'edit-benahi') {
        const row = state.bundle.benahi.find((x) => x.id === id);
        if (row) bukaModalBenahi(row);
      } else if (act === 'del-benahi') {
        if (!confirm('Hapus program rencana benahi ini?')) return;
        T('benahi.hapus', { id }).then((r) => muatUlangSetelahTulis(r.pesan)).catch((er) => toast(er.message, 'err'));
      } else if (act === 'del-bukti') {
        if (!confirm('Hapus bukti fisik ini?')) return;
        T('bukti.hapus', { id }).then((r) => muatUlangSetelahTulis(r.pesan)).catch((er) => toast(er.message, 'err'));
      } else if (act === 'save-nilai') {
        simpanFormNilai(btn.getAttribute('data-status'));
      } else if (act === 'validasi-ok') {
        T('penilaian.validasi', { periode_id: state.periodeAktifId, indikator_id: id, keputusan: 'disetujui', catatan: '' })
          .then((r) => muatUlangSetelahTulis(r.pesan)).catch((er) => toast(er.message, 'err'));
      } else if (act === 'validasi-revisi') {
        bukaModalRevisi(id);
      } else if (act === 'open-supervisi') {
        bukaModalSupervisi();
      } else if (act === 'new-user') {
        bukaModalUser({});
      } else if (act === 'edit-user') {
        const u = state.users.find((x) => x.id === id);
        if (u) bukaModalUser(u);
      } else if (act === 'revoke-user') {
        if (!confirm('Cabut semua sesi aktif pengguna ini?')) return;
        T('users.cabutSesi', { id }).then((r) => toast(r.pesan, 'ok')).catch((er) => toast(er.message, 'err'));
      } else if (act === 'new-periode') {
        bukaModalPeriode();
      } else if (act === 'set-periode-aktif') {
        const pr = state.periode.find((x) => x.id === id);
        if (!pr) return;
        T('periode.simpan', Object.assign({}, pr, { aktif: true })).then((r) => {
          state.periode.forEach((p) => { p.aktif = (p.id === id); });
          state.periodeAktifId = id;
          state.periodeAktif = pr;
          return muatUlangSetelahTulis(r.pesan);
        }).catch((er) => toast(er.message, 'err'));
      } else if (act === 'force-refresh') {
        DATA.tandaiBasiSemua();
        T('system.refreshCache', {}).catch(() => {}).finally(() => {
          T('app.boot', { periode_id: state.periodeAktifId, _fresh: true }).then((b) => {
            terapkanBoot(b);
            renderSaatIni();
            toast('Data terbaru berhasil disegarkan dari server.', 'ok');
          }).catch((er) => toast(er.message, 'err'));
        });
      } else if (act === 'print-report') {
        if (window.AndroidBridge && typeof window.AndroidBridge.printCurrentPage === 'function') {
          window.AndroidBridge.printCurrentPage('Laporan_EDS_' + (state.periodeAktif ? state.periodeAktif.tahun : 'Sekolah'));
        } else {
          window.print();
        }
      } else if (act === 'export-instrumen-csv') {
        window.EDS_EXPORT.eksporInstrumenCsv(state.bundle, state.periodeAktif ? state.periodeAktif.nama_periode : 'EDS');
      } else if (act === 'export-benahi-csv') {
        window.EDS_EXPORT.eksporBenahiCsv(state.bundle, state.periodeAktif ? state.periodeAktif.nama_periode : 'EDS');
      } else if (act === 'export-bukti-csv') {
        window.EDS_EXPORT.eksporBuktiCsv(state.bundle, state.periodeAktif ? state.periodeAktif.nama_periode : 'EDS');
      } else if (act === 'export-backup-json') {
        T('system.backup', {}).then((bk) => {
          window.EDS_EXPORT.eksporBackupJson(bk);
          toast('Cadangan JSON berhasil diunduh.', 'ok');
        }).catch((er) => toast(er.message, 'err'));
      }
    });

    // Input & change filters (delegated)
    document.addEventListener('input', (e) => {
      if (e.target.id === 'fltSearch') {
        state.ui.q = e.target.value;
        const pos = e.target.selectionStart;
        renderSaatIni();
        const nf = $('fltSearch'); if (nf) { nf.focus(); try { nf.setSelectionRange(pos, pos); } catch (x) { /* noop */ } }
      } else if (e.target.id === 'bSearch') {
        state.ui.bQ = e.target.value;
        const pos = e.target.selectionStart;
        renderSaatIni();
        const nf = $('bSearch'); if (nf) { nf.focus(); try { nf.setSelectionRange(pos, pos); } catch (x) { /* noop */ } }
      }
    });

    document.addEventListener('change', (e) => {
      if (e.target.id === 'fltKel') { state.ui.kelompok = e.target.value; renderSaatIni(); }
      else if (e.target.id === 'fltStatus') { state.ui.status = e.target.value; renderSaatIni(); }
      else if (e.target.id === 'bStd') { state.ui.bStd = e.target.value; renderSaatIni(); }
      else if (e.target.name === 'jenis' && e.target.closest('#formBukti')) {
        const isFile = e.target.value === 'file';
        $('wrapUrl').hidden = isFile;
        $('wrapFile').hidden = !isFile;
      }
    });

    // Form submit delegation (pakai getAttribute('id') agar aman dari DOM clobbering input name="id")
    document.addEventListener('submit', (e) => {
      const form = e.target;
      const formId = form && form.getAttribute ? form.getAttribute('id') : '';
      if (formId === 'formBukti') {
        e.preventDefault();
        kirimFormBukti(form);
      } else if (formId === 'formBenahi') {
        e.preventDefault();
        clearDlgError();
        const fd = Object.fromEntries(new FormData(form).entries());
        fd.periode_id = state.periodeAktifId;
        setDlgBusy('formBenahi', true);
        T('benahi.simpan', fd).then((r) => {
          tutupDialog();
          return muatUlangSetelahTulis(r.pesan);
        }).catch((er) => showDlgError(er.message)).finally(() => setDlgBusy('formBenahi', false));
      } else if (formId === 'formSupervisi') {
        e.preventDefault();
        clearDlgError();
        const fd = Object.fromEntries(new FormData(form).entries());
        fd.periode_id = state.periodeAktifId;
        setDlgBusy('formSupervisi', true);
        T('supervisi.tambah', fd).then((r) => {
          tutupDialog();
          return muatUlangSetelahTulis(r.pesan);
        }).catch((er) => showDlgError(er.message)).finally(() => setDlgBusy('formSupervisi', false));
      } else if (formId === 'formRevisi') {
        e.preventDefault();
        clearDlgError();
        const cat = form.catatan.value.trim();
        if (!cat) { showDlgError('Catatan perbaikan wajib diisi.'); $('revCat').focus(); return; }
        setDlgBusy('formRevisi', true);
        T('penilaian.validasi', { periode_id: state.periodeAktifId, indikator_id: form.getAttribute('data-ind-id'), keputusan: 'revisi', catatan: cat })
          .then((r) => { tutupDialog(); return muatUlangSetelahTulis(r.pesan); })
          .catch((er) => showDlgError(er.message)).finally(() => setDlgBusy('formRevisi', false));
      } else if (formId === 'formPengaturan') {
        e.preventDefault();
        const fd = Object.fromEntries(new FormData(form).entries());
        T('pengaturan.simpan', fd).then((r) => {
          state.pengaturan = r.pengaturan || Object.assign({}, state.pengaturan, fd);
          updateShell();
          toast(r.pesan || 'Profil sekolah disimpan.', 'ok');
        }).catch((er) => toast(er.message, 'err'));
      } else if (formId === 'formUser') {
        e.preventDefault();
        clearDlgError();
        const fd = Object.fromEntries(new FormData(form).entries());
        fd.username = String(fd.username || '').trim().toLowerCase();
        fd.nama_lengkap = String(fd.nama_lengkap || '').trim();
        const uInp = $('uUser');
        if (uInp) uInp.value = fd.username;
        if (!/^[a-z0-9._-]{3,32}$/.test(fd.username)) {
          showDlgError('Username harus 3–32 karakter tanpa spasi (hanya huruf, angka, titik, underscore _, atau strip -). Contoh: kepsek1 atau guru.kelas5');
          if (uInp) uInp.focus();
          return;
        }
        if (!fd.nama_lengkap) {
          showDlgError('Nama lengkap wajib diisi.');
          if ($('uNama')) $('uNama').focus();
          return;
        }
        if (!fd.id && String(fd.password || '').length < 6) {
          showDlgError('Kata sandi awal wajib minimal 6 karakter.');
          if ($('uPass')) $('uPass').focus();
          return;
        }
        if (fd.id && fd.password && String(fd.password).length < 6) {
          showDlgError('Kata sandi baru minimal 6 karakter (atau kosongkan jika tidak ingin mengganti).');
          if ($('uPass')) $('uPass').focus();
          return;
        }
        if (fd.aktif !== undefined) fd.aktif = fd.aktif === 'true';
        setDlgBusy('formUser', true, 'Menyimpan akun...');
        T('users.simpan', fd).then((r) => {
          tutupDialog();
          return muatUlangSetelahTulis(r.pesan);
        }).catch((er) => showDlgError(er.message)).finally(() => setDlgBusy('formUser', false));
      } else if (formId === 'formPeriode') {
        e.preventDefault();
        clearDlgError();
        const fd = Object.fromEntries(new FormData(form).entries());
        fd.aktif = !!form.aktif.checked;
        setDlgBusy('formPeriode', true);
        T('periode.simpan', fd).then((r) => {
          tutupDialog();
          return T('app.boot', { _fresh: true }).then((b) => { terapkanBoot(b); renderSaatIni(); toast(r.pesan, 'ok'); });
        }).catch((er) => showDlgError(er.message)).finally(() => setDlgBusy('formPeriode', false));
      } else if (formId === 'formGantiSandi') {
        e.preventDefault();
        const fd = Object.fromEntries(new FormData(form).entries());
        T('auth.gantiSandi', fd).then((r) => { form.reset(); toast(r.pesan, 'ok'); }).catch((er) => toast(er.message, 'err'));
      }
    });
  }

  function simpanFormNilai(statusBaru) {
    const form = $('formNilai');
    if (!form) return;
    clearDlgError();
    const skorRadio = form.querySelector('input[name="skor"]:checked');
    if (!skorRadio) {
      showDlgError('Pilih skor capaian 1–4 terlebih dahulu.');
      return;
    }
    const fd = Object.fromEntries(new FormData(form).entries());
    fd.periode_id = state.periodeAktifId;
    fd.indikator_id = form.getAttribute('data-ind-id');
    fd.status = statusBaru || 'draft';
    T('penilaian.simpan', fd).then((r) => {
      tutupDialog();
      return muatUlangSetelahTulis(r.pesan);
    }).catch((er) => showDlgError(er.message));
  }

  function kirimFormBukti(form) {
    const jenis = form.jenis.value;
    const payload = {
      periode_id: state.periodeAktifId,
      indikator_id: form.indikator_id.value,
      judul: form.judul.value.trim(),
      jenis: jenis,
      keterangan: form.keterangan.value.trim()
    };
    const btn = document.querySelector('button[form="formBukti"]');
    if (btn) btn.disabled = true;

    const lanjut = jenis === 'file'
      ? (async () => {
          const f = form.file.files && form.file.files[0];
          if (!f) throw new Error('Pilih berkas yang akan diunggah.');
          if (f.size > MAX_CLIENT_BYTES) throw new Error('Ukuran berkas terlalu besar (maks. 4 MB). Untuk file lebih besar, unggah ke Drive lalu pilih metode Tautan URL.');
          payload.nama_file = f.name;
          payload.mime_type = f.type || 'application/octet-stream';
          payload.ukuran_byte = f.size;
          payload.data_base64 = await fileToBase64(f);
        })()
      : Promise.resolve().then(() => {
          const u = form.url.value.trim();
          if (!/^https?:\/\//i.test(u)) throw new Error('URL bukti harus diawali http:// atau https://');
          payload.url = u;
        });

    lanjut.then(() => T('bukti.tambah', payload))
      .then((r) => { tutupDialog(); return muatUlangSetelahTulis(r.pesan); })
      .catch((er) => showDlgError(er.message))
      .finally(() => { if (btn) btn.disabled = false; });
  }

  // =====================================================================
  // INISIALISASI (Boot 0-tunggu via sessionStorage + revalidasi diam)
  // =====================================================================
  function renderIkonStatis() {
    document.querySelectorAll('[data-icon]').forEach((el) => {
      el.innerHTML = I(el.getAttribute('data-icon'));
    });
  }

  function start() {
    renderIkonStatis();
    try { applyTheme(localStorage.getItem(THEME_KEY) || ''); } catch (e) { applyTheme(''); }
    initFallbackLightDismiss();
    ikatEvent();

    API.onTokenUpdate = () => simpanSesiLocal();
    API.onAuthExpired = (msg) => { hapusSesi(); tampilkanLogin(msg || 'Sesi berakhir. Silakan masuk kembali.'); };
    API.onRefreshNeeded = () => renderSaatIni();
    API.onTelemetry = () => updateShell();

    // Daftarkan service worker bila HTTP/HTTPS
    if ('serviceWorker' in navigator && /^https?:/.test(location.protocol)) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }

    // Cek sesi tersimpan di tab ini (F5 instan tanpa layar kosong!)
    let saved = null;
    try { saved = JSON.parse(sessionStorage.getItem(SESI_KEY) || 'null'); } catch (e) { saved = null; }
    if (saved && saved.token && saved.me) {
      API.token = saved.token;
      API.mode = saved.mode || 'server';
      API.uid = saved.uid || saved.me.id;
      const bootLama = bacaBootCache();
      if (bootLama) {
        DATA.pulihkanSesi();
        terapkanBoot(bootLama);
        tampilkanApp();
        navigasi(parseHash().route || 'dashboard', false);
        T('app.boot', { periode_id: state.periodeAktifId }, { diam: true }).then((b) => {
          terapkanBoot(b);
          renderSaatIni();
        }).catch(() => {});
        return;
      }
    }
    tampilkanLogin('');
  }

  // Integrasi tombol Back Android APK (tutup dialog / drawer / kembali ke dashboard)
  window.handleAndroidBackPress = function () {
    const dlg = $('appDialog');
    if (dlg && dlg.open) { tutupDialog(); return true; }
    if ($('sidebar') && $('sidebar').classList.contains('is-open')) { tutupDrawer(); return true; }
    if (state.me && state.route && state.route !== 'dashboard') {
      location.hash = '#/dashboard';
      return true;
    }
    return false;
  };

  start();
})();
