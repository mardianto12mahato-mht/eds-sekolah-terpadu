/**
 * EDS Sekolah Terpadu — Template & Render Seluruh 7 Halaman
 * Seluruh input dinamis di-escape via esc() untuk mencegah XSS.
 */
window.EDS_VIEWS = (function () {
  'use strict';

  const I = (n) => window.EDS_ICON(n);

  function esc(s) {
    return String(s === null || s === undefined ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function safeUrl(u) {
    const s = String(u || '').trim();
    return /^https?:\/\//i.test(s) ? s : '';
  }

  function rupiah(n) {
    return 'Rp ' + Number(n || 0).toLocaleString('id-ID');
  }

  function tglPendek(iso) {
    if (!iso) return '—';
    try {
      return new Date(iso).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
    } catch (e) {
      return String(iso).slice(0, 10);
    }
  }

  function labelStatus(st) {
    const m = {
      belum: 'Belum Diisi',
      draft: 'Draft',
      menunggu: 'Menunggu Validasi',
      revisi: 'Perlu Revisi',
      disetujui: 'Disetujui',
      rencana: 'Rencana',
      berjalan: 'Berjalan',
      selesai: 'Selesai',
      tertunda: 'Tertunda'
    };
    return m[st] || st || '—';
  }

  function labelStandar(st) {
    return st === 'SNP' ? '8 SNP' : st === 'RAPOR' ? 'Rapor / PBD' : st === 'BANPDM' ? 'BAN-PDM' : st;
  }

  function badgeStandar(st) {
    const cls = st === 'SNP' ? 'b-snp' : st === 'RAPOR' ? 'b-rapor' : 'b-banpdm';
    return '<span class="badge ' + cls + '">' + esc(labelStandar(st)) + '</span>';
  }

  function badgeStatus(st) {
    const key = String(st || 'belum').toLowerCase();
    return '<span class="badge b-' + esc(key) + '">' + esc(labelStatus(key)) + '</span>';
  }

  function maps(bundle) {
    const mapN = {};
    (bundle.penilaian || []).forEach((n) => { mapN[n.indikator_id] = n; });
    const mapB = {};
    (bundle.bukti || []).forEach((b) => { mapB[b.indikator_id] = (mapB[b.indikator_id] || 0) + 1; });
    const mapInd = {};
    (bundle.indikator || []).forEach((i) => { mapInd[i.id] = i; });
    return { mapN, mapB, mapInd };
  }

  // =====================================================================
  // 1. DASHBOARD EKSEKUTIF
  // =====================================================================
  function dashboard(state) {
    const b = state.bundle;
    const r = b.ringkasan;
    const p = state.pengaturan;
    const me = state.me;
    const canEdit = me.role !== 'pengawas';
    const canBenahi = ['admin', 'kepsek', 'tpmps'].includes(me.role);
    const antreValidasi = (r.status_count.menunggu || 0) + (r.status_count.revisi || 0);

    const kpiHtml =
      '<div class="grid-4">' +
        '<div class="kpi kpi-accent">' +
          '<span class="kpi-label">8 SNP (Skor Mutu)</span>' +
          '<span class="kpi-val">' + r.snp.nilai100 + '<small style="font-size:0.55em;color:var(--muted)">/100</small></span>' +
          '<span class="kpi-sub">Rata-rata ' + r.snp.rata.toFixed(2) + ' / 4 · ' + r.snp.dinilai + '/' + r.snp.total + ' indikator</span>' +
        '</div>' +
        '<div class="kpi kpi-teal">' +
          '<span class="kpi-label">Rapor Pendidikan / PBD</span>' +
          '<span class="kpi-val">' + r.rapor.nilai100 + '<small style="font-size:0.55em;color:var(--muted)">/100</small></span>' +
          '<span class="kpi-sub">' + r.rapor.baik + ' Baik · ' + r.rapor.sedang + ' Sedang · ' + r.rapor.kurang + ' Kurang</span>' +
        '</div>' +
        '<div class="kpi kpi-green">' +
          '<span class="kpi-label">Estimasi BAN-PDM</span>' +
          '<span class="kpi-val">' + (r.banpdm.predikat.nilai > 0 ? r.banpdm.predikat.nilai.toFixed(1) : '—') + ' <span class="badge b-banpdm">' + esc(r.banpdm.predikat.kode) + '</span></span>' +
          '<span class="kpi-sub">' + esc(r.banpdm.predikat.label) + ' · ' + r.banpdm.dinilai + '/' + r.banpdm.total + ' butir</span>' +
        '</div>' +
        '<div class="kpi kpi-amber">' +
          '<span class="kpi-label">Progres &amp; Bukti</span>' +
          '<span class="kpi-val">' + r.total_dinilai + '<small style="font-size:0.55em;color:var(--muted)">/' + r.total_indikator + '</small></span>' +
          '<span class="kpi-sub">' + r.total_disetujui + ' disetujui · ' + r.total_bukti + ' bukti · ' + r.total_benahi + ' benahi</span>' +
        '</div>' +
      '</div>';

    const prioritasHtml = (r.prioritas && r.prioritas.length)
      ? '<div class="item-list">' + r.prioritas.slice(0, 6).map((x) => (
          '<div class="item-row">' +
            '<div class="item-row-main">' +
              '<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center">' +
                '<strong class="mono">' + esc(x.kode) + '</strong>' +
                badgeStandar(x.standar_utama) +
                '<span class="skor-pill sp-' + x.skor + '">Skor ' + x.skor + '</span>' +
                badgeStatus(x.status) +
              '</div>' +
              '<div><strong>' + esc(x.judul) + '</strong></div>' +
              (x.akar_masalah ? '<div class="small muted">Akar masalah: ' + esc(x.akar_masalah) + '</div>' : '') +
            '</div>' +
            '<div class="item-row-actions">' +
              '<button type="button" class="btn btn-sm" data-act="open-nilai" data-id="' + esc(x.indikator_id) + '">' + I('edit') + (canEdit ? 'Nilai / Bukti' : 'Lihat') + '</button>' +
              (canBenahi ? '<button type="button" class="btn btn-sm btn-accent" data-act="quick-benahi" data-id="' + esc(x.indikator_id) + '">' + I('plus') + 'Benahi</button>' : '') +
            '</div>' +
          '</div>'
        )).join('') + '</div>'
      : '<div class="empty-box"><p>Belum ada indikator dengan skor ≤ 2. Isi penilaian di menu Instrumen untuk melihat prioritas perbaikan otomatis.</p></div>';

    const infoBanner = antreValidasi > 0 && ['admin', 'kepsek', 'tpmps'].includes(me.role)
      ? '<div class="note note-info" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px">' +
          '<span>Terdapat <strong>' + (r.status_count.menunggu || 0) + ' indikator menunggu validasi</strong> dan <strong>' + (r.status_count.revisi || 0) + ' perlu revisi</strong>.</span>' +
          '<a class="btn btn-sm btn-primary" href="#/validasi">Buka Antrean Validasi</a>' +
        '</div>'
      : '';

    return (
      '<div class="page-head">' +
        '<div>' +
          '<h1>Dashboard Mutu EDS</h1>' +
          '<p>' + esc(p.nama_sekolah || 'Sekolah Anda') + ' · Periode <strong>' + esc(state.periodeAktif ? state.periodeAktif.nama_periode : '-') + '</strong> · Peran: <strong>' + esc(me.role_label || me.role) + '</strong></p>' +
        '</div>' +
        '<div class="head-actions">' +
          '<a class="btn btn-primary" href="#/instrumen">' + I('checklist') + 'Isi / Tinjau Instrumen</a>' +
          '<a class="btn" href="#/laporan">' + I('printer') + 'Cetak Laporan</a>' +
        '</div>' +
      '</div>' +
      '<div class="stack">' +
        infoBanner +
        kpiHtml +
        '<div class="grid-dash">' +
          '<div class="card">' +
            '<div class="card-head"><h2>Capaian 8 Standar Nasional Pendidikan (SNP)</h2><a class="small" href="#/instrumen?std=SNP">Lihat semua →</a></div>' +
            window.EDS_CHARTS.barSnp(r.snp_bars) +
          '</div>' +
          '<div class="stack">' +
            '<div class="card">' +
              '<div class="card-head"><h2>Status Pengisian &amp; Validasi</h2><span class="small muted">' + r.total_indikator + ' indikator</span></div>' +
              window.EDS_CHARTS.donutStatus(r.status_count) +
            '</div>' +
            '<div class="card">' +
              '<div class="card-head"><h2>Perbandingan 3 Standar</h2></div>' +
              window.EDS_CHARTS.tripleCompare(r) +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="grid-dash">' +
          '<div class="card">' +
            '<div class="card-head"><h2>Prioritas Perbaikan (Skor ≤ 2)</h2><a class="small" href="#/benahi">Kelola Rencana Benahi →</a></div>' +
            prioritasHtml +
          '</div>' +
          '<div class="card">' +
            '<div class="card-head"><h2>Simulasi Nilai Akreditasi BAN-PDM</h2><a class="small" href="#/instrumen?std=BANPDM">Detail 14 butir →</a></div>' +
            window.EDS_CHARTS.gaugeBanpdm(r.banpdm.predikat.nilai, r.banpdm.predikat.kode) +
            '<div class="stack" style="gap:8px;margin-top:12px">' +
              '<div class="note note-ok">Anggaran Rencana Benahi: <strong>' + rupiah(r.benahi_anggaran) + '</strong> (' + r.benahi_status.berjalan + ' berjalan · ' + r.benahi_status.selesai + ' selesai)</div>' +
              '<div class="small muted">Nilai di atas adalah simulasi mandiri berdasarkan rata-rata skor 14 butir BAN-PDM 2024. Verifikasi resmi dilakukan asesor BAN-PDM.</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  // =====================================================================
  // 2. INSTRUMEN PENILAIAN TERPADU (8 SNP, RAPOR/PBD, BAN-PDM)
  // =====================================================================
  function instrumen(state, ui) {
    const b = state.bundle;
    const { mapN, mapB } = maps(b);
    const std = ui.std || 'SNP';
    const q = (ui.q || '').toLowerCase().trim();
    const fStatus = ui.status || 'semua';
    const fKel = ui.kelompok || 'semua';
    const me = state.me;
    const canEdit = me.role !== 'pengawas';

    const ofStd = b.indikator.filter((x) => x.standar_utama === std);
    const kelompokList = [];
    ofStd.forEach((x) => { if (!kelompokList.includes(x.kelompok)) kelompokList.push(x.kelompok); });

    const filtered = ofStd.filter((ind) => {
      const n = mapN[ind.id];
      const status = n ? (n.status || 'draft') : 'belum';
      if (fStatus !== 'semua' && status !== fStatus) return false;
      if (fKel !== 'semua' && ind.kelompok !== fKel) return false;
      if (q) {
        const hay = (ind.kode + ' ' + ind.judul + ' ' + ind.kelompok + ' ' + ind.deskripsi + ' ' + ind.map_snp + ' ' + ind.map_rapor + ' ' + ind.map_banpdm).toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const userMap = {};
    (state.usersRingkas || []).forEach((u) => { userMap[u.id] = u.nama_lengkap; });

    const cnt = {
      SNP: b.indikator.filter((x) => x.standar_utama === 'SNP').length,
      RAPOR: b.indikator.filter((x) => x.standar_utama === 'RAPOR').length,
      BANPDM: b.indikator.filter((x) => x.standar_utama === 'BANPDM').length
    };

    const rowsHtml = filtered.length ? filtered.map((ind) => {
      const n = mapN[ind.id] || {};
      const skor = Number(n.skor || 0);
      const st = n.status || 'belum';
      const bkt = mapB[ind.id] || 0;
      const picNama = n.pic_user_id ? (userMap[n.pic_user_id] || '') : '';
      const delta = (ind.standar_utama === 'RAPOR' && n.skor_rapor !== '' && n.skor_rapor !== undefined && n.skor_lalu !== '' && n.skor_lalu !== undefined)
        ? (Number(n.skor_rapor) - Number(n.skor_lalu))
        : null;

      return (
        '<tr>' +
          '<th scope="row" style="min-width:94px">' +
            '<span class="mono" style="font-weight:800">' + esc(ind.kode) + '</span>' +
            '<div class="small muted">' + esc(ind.kelompok) + '</div>' +
          '</th>' +
          '<td>' +
            '<strong>' + esc(ind.judul) + '</strong>' +
            '<div class="small muted" style="margin-top:3px">' + esc(ind.deskripsi) + '</div>' +
            '<div class="crosswalk">' +
              (ind.map_snp && std !== 'SNP' ? '<span class="cw-tag">SNP: ' + esc(ind.map_snp) + '</span>' : '') +
              (ind.map_rapor && std !== 'RAPOR' ? '<span class="cw-tag">Rapor: ' + esc(ind.map_rapor) + '</span>' : '') +
              (ind.map_banpdm && std !== 'BANPDM' ? '<span class="cw-tag">BAN-PDM: ' + esc(ind.map_banpdm) + '</span>' : '') +
            '</div>' +
            (n.catatan_revisi && st === 'revisi' ? '<div class="note note-bad small" style="margin-top:6px;padding:6px 9px"><strong>Catatan Revisi:</strong> ' + esc(n.catatan_revisi) + '</div>' : '') +
          '</td>' +
          '<td data-label="Skor" style="white-space:nowrap">' +
            '<span class="skor-pill sp-' + (skor >= 1 && skor <= 4 ? skor : 0) + '">' + (skor ? skor + ' / 4' : '—') + '</span>' +
            (ind.standar_utama === 'RAPOR' && n.skor_rapor !== '' && n.skor_rapor !== undefined
              ? '<div class="small tabular" style="margin-top:4px"><strong>' + Number(n.skor_rapor).toFixed(1) + '</strong>' +
                (delta !== null ? ' <span style="color:' + (delta >= 0 ? 'var(--ok)' : 'var(--bad)') + '">(' + (delta >= 0 ? '+' : '') + delta.toFixed(1) + ')</span>' : '') + '</div>'
              : '') +
          '</td>' +
          '<td data-label="Bukti">' +
            '<span class="badge ' + (bkt > 0 ? 'b-disetujui' : 'b-belum') + '">' + bkt + ' berkas</span>' +
          '</td>' +
          '<td data-label="Status">' +
            badgeStatus(st) +
            (picNama ? '<div class="small muted" style="margin-top:4px">PIC: ' + esc(picNama) + '</div>' : '') +
          '</td>' +
          '<td data-label="Aksi" style="white-space:nowrap">' +
            '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
              '<button type="button" class="btn btn-sm btn-primary" data-act="open-nilai" data-id="' + esc(ind.id) + '">' +
                I(canEdit ? 'edit' : 'eye') + (canEdit ? 'Nilai' : 'Detail') +
              '</button>' +
              '<button type="button" class="btn btn-sm" data-act="open-bukti" data-id="' + esc(ind.id) + '" aria-label="Bukti fisik ' + esc(ind.kode) + '">' +
                I('link') + 'Bukti' +
              '</button>' +
            '</div>' +
          '</td>' +
        '</tr>'
      );
    }).join('') : '<tr><td colspan="6"><div class="empty-box"><p>Tidak ada indikator yang cocok dengan filter saat ini.</p></div></td></tr>';

    const tabDesc = {
      SNP: '8 Standar Nasional Pendidikan (SKL, Isi, Proses, Penilaian, PTK, Sarpras, Pengelolaan, Pembiayaan) — 24 indikator inti dengan pemetaan otomatis ke Rapor Pendidikan & BAN-PDM.',
      RAPOR: 'Indikator Prioritas & Pendukung Rapor Pendidikan (PBD) dengan skor capaian (0–100), perbandingan tahun lalu, serta alur Identifikasi → Refleksi → Benahi (IRB).',
      BANPDM: '14 Butir Instrumen Akreditasi BAN-PDM Dikdasmen 2024 (3 Komponen utama) lengkap dengan rubrik skor 1–4 dan daftar bukti wajib.'
    };

    return (
      '<div class="page-head">' +
        '<div>' +
          '<h1>Instrumen Evaluasi Diri</h1>' +
          '<p>' + esc(tabDesc[std] || '') + '</p>' +
        '</div>' +
        '<div class="head-actions">' +
          '<button type="button" class="btn" data-act="export-instrumen-csv">' + I('download') + 'Ekspor CSV</button>' +
        '</div>' +
      '</div>' +
      '<div class="tablist" role="tablist" aria-label="Pilih standar EDS">' +
        '<button type="button" role="tab" data-act="set-std" data-std="SNP" aria-selected="' + (std === 'SNP') + '">8 SNP (' + cnt.SNP + ')</button>' +
        '<button type="button" role="tab" data-act="set-std" data-std="RAPOR" aria-selected="' + (std === 'RAPOR') + '">Rapor Pendidikan / PBD (' + cnt.RAPOR + ')</button>' +
        '<button type="button" role="tab" data-act="set-std" data-std="BANPDM" aria-selected="' + (std === 'BANPDM') + '">BAN-PDM 2024 (' + cnt.BANPDM + ')</button>' +
      '</div>' +
      '<search>' +
        '<div class="filter-bar">' +
          '<label for="fltSearch" class="visually-hidden">Cari indikator</label>' +
          '<input id="fltSearch" type="search" placeholder="Cari kode, judul indikator, atau pemetaan silang..." value="' + esc(ui.q || '') + '">' +
          '<label for="fltKel" class="visually-hidden">Filter kelompok</label>' +
          '<select id="fltKel">' +
            '<option value="semua">Semua Kelompok</option>' +
            kelompokList.map((k) => '<option value="' + esc(k) + '"' + (fKel === k ? ' selected' : '') + '>' + esc(k) + '</option>').join('') +
          '</select>' +
          '<label for="fltStatus" class="visually-hidden">Filter status</label>' +
          '<select id="fltStatus">' +
            '<option value="semua"' + (fStatus === 'semua' ? ' selected' : '') + '>Semua Status</option>' +
            '<option value="belum"' + (fStatus === 'belum' ? ' selected' : '') + '>Belum Diisi</option>' +
            '<option value="draft"' + (fStatus === 'draft' ? ' selected' : '') + '>Draft</option>' +
            '<option value="menunggu"' + (fStatus === 'menunggu' ? ' selected' : '') + '>Menunggu Validasi</option>' +
            '<option value="revisi"' + (fStatus === 'revisi' ? ' selected' : '') + '>Perlu Revisi</option>' +
            '<option value="disetujui"' + (fStatus === 'disetujui' ? ' selected' : '') + '>Disetujui</option>' +
          '</select>' +
        '</div>' +
      '</search>' +
      '<div class="table-wrap" tabindex="0" role="region" aria-label="Tabel indikator penilaian">' +
        '<table class="data-table">' +
          '<thead><tr><th scope="col">Kode</th><th scope="col">Indikator &amp; Pemetaan Silang</th><th scope="col">Skor</th><th scope="col">Bukti</th><th scope="col">Status</th><th scope="col">Aksi</th></tr></thead>' +
          '<tbody>' + rowsHtml + '</tbody>' +
        '</table>' +
      '</div>' +
      '<p class="small muted" style="margin-top:10px">Menampilkan <strong>' + filtered.length + '</strong> dari ' + ofStd.length + ' indikator pada tab ' + esc(labelStandar(std)) + '.</p>'
    );
  }

  // =====================================================================
  // 3. GUDANG BUKTI FISIK (GOOGLE DRIVE & TAUTAN)
  // =====================================================================
  function bukti(state, ui) {
    const b = state.bundle;
    const { mapInd } = maps(b);
    const std = ui.bStd || 'SEMUA';
    const q = (ui.bQ || '').toLowerCase().trim();
    const me = state.me;
    const canAdd = me.role !== 'pengawas';

    const list = (b.bukti || []).filter((x) => {
      if (std !== 'SEMUA' && x.standar_utama !== std) return false;
      if (q) {
        const hay = (x.judul + ' ' + x.kode_indikator + ' ' + x.keterangan + ' ' + x.diunggah_oleh).toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const rowsHtml = list.length ? list.map((x) => {
      const ind = mapInd[x.indikator_id];
      const href = safeUrl(x.url);
      const canDel = ['admin', 'kepsek', 'tpmps'].includes(me.role) || (me.role === 'guru' && x.diunggah_oleh === me.nama_lengkap);
      return (
        '<tr>' +
          '<th scope="row">' +
            '<span class="mono">' + esc(x.kode_indikator) + '</span>' +
            '<div style="margin-top:4px">' + badgeStandar(x.standar_utama) + '</div>' +
          '</th>' +
          '<td>' +
            '<strong>' + esc(x.judul) + '</strong>' +
            (ind ? '<div class="small muted">' + esc(ind.judul) + '</div>' : '') +
            (x.keterangan ? '<div class="small" style="margin-top:2px">' + esc(x.keterangan) + '</div>' : '') +
          '</td>' +
          '<td data-label="Jenis">' + (x.jenis === 'file' ? '<span class="badge b-snp">File Drive</span>' : '<span class="badge b-rapor">Tautan</span>') +
            (x.ukuran_byte ? '<div class="small muted">' + Math.max(1, Math.round(x.ukuran_byte / 1024)) + ' KB</div>' : '') +
          '</td>' +
          '<td data-label="Pengunggah">' + esc(x.diunggah_oleh || '-') + '<div class="small muted">' + tglPendek(x.diunggah_pada) + '</div></td>' +
          '<td data-label="Aksi" style="white-space:nowrap">' +
            '<div style="display:flex;gap:6px">' +
              (href ? '<a class="btn btn-sm" href="' + esc(href) + '" target="_blank" rel="noopener noreferrer">' + I('external') + 'Buka</a>' : '<span class="small muted">Demo lokal</span>') +
              (canDel ? '<button type="button" class="btn btn-sm btn-danger" data-act="del-bukti" data-id="' + esc(x.id) + '" aria-label="Hapus bukti ' + esc(x.judul) + '">' + I('trash') + '</button>' : '') +
            '</div>' +
          '</td>' +
        '</tr>'
      );
    }).join('') : '<tr><td colspan="5"><div class="empty-box"><p>Belum ada bukti fisik untuk filter ini. Unggah file ke Google Drive atau tambahkan tautan bukti.</p></div></td></tr>';

    return (
      '<div class="page-head">' +
        '<div><h1>Gudang Bukti Fisik</h1><p>Seluruh dokumen &amp; tautan bukti pendukung 8 SNP, Rapor Pendidikan, dan BAN-PDM tersimpan rapi di Google Drive sekolah.</p></div>' +
        '<div class="head-actions">' +
          '<button type="button" class="btn" data-act="export-bukti-csv">' + I('download') + 'Ekspor CSV</button>' +
          (canAdd ? '<button type="button" class="btn btn-primary" data-act="open-bukti" data-id="">' + I('upload') + 'Tambah Bukti</button>' : '') +
        '</div>' +
      '</div>' +
      '<search>' +
        '<div class="filter-bar">' +
          '<input id="bSearch" type="search" placeholder="Cari judul bukti, kode indikator, atau pengunggah..." value="' + esc(ui.bQ || '') + '">' +
          '<select id="bStd">' +
            '<option value="SEMUA"' + (std === 'SEMUA' ? ' selected' : '') + '>Semua Standar</option>' +
            '<option value="SNP"' + (std === 'SNP' ? ' selected' : '') + '>8 SNP</option>' +
            '<option value="RAPOR"' + (std === 'RAPOR' ? ' selected' : '') + '>Rapor Pendidikan</option>' +
            '<option value="BANPDM"' + (std === 'BANPDM' ? ' selected' : '') + '>BAN-PDM</option>' +
          '</select>' +
        '</div>' +
      '</search>' +
      '<div class="table-wrap" tabindex="0" role="region" aria-label="Daftar bukti fisik">' +
        '<table class="data-table">' +
          '<thead><tr><th scope="col">Indikator</th><th scope="col">Judul &amp; Keterangan</th><th scope="col">Jenis</th><th scope="col">Diunggah</th><th scope="col">Aksi</th></tr></thead>' +
          '<tbody>' + rowsHtml + '</tbody>' +
        '</table>' +
      '</div>'
    );
  }

  // =====================================================================
  // 4. RENCANA BENAHI / PBD -> RKT / PRA-RKAS
  // =====================================================================
  function benahi(state) {
    const b = state.bundle;
    const r = b.ringkasan;
    const me = state.me;
    const canManage = ['admin', 'kepsek', 'tpmps'].includes(me.role);

    const perSumber = {};
    (b.benahi || []).forEach((x) => {
      const s = x.sumber_dana || 'Lainnya';
      perSumber[s] = (perSumber[s] || 0) + (Number(x.estimasi_biaya) || 0);
    });

    const rowsHtml = (b.benahi || []).length ? b.benahi.map((x) => (
      '<tr>' +
        '<th scope="row"><span class="mono">' + esc(x.kode_indikator) + '</span><div style="margin-top:4px">' + badgeStandar(x.standar_utama) + '</div></th>' +
        '<td>' +
          '<strong>' + esc(x.program_benahi) + '</strong>' +
          (x.akar_masalah ? '<div class="small muted">Akar masalah: ' + esc(x.akar_masalah) + '</div>' : '') +
          (x.kegiatan_arkas ? '<div class="small" style="margin-top:3px"><strong>ARKAS:</strong> ' + esc(x.kegiatan_arkas) + '</div>' : '') +
        '</td>' +
        '<td data-label="Pembiayaan"><strong class="tabular">' + rupiah(x.estimasi_biaya) + '</strong><div class="small muted">' + esc(x.sumber_dana || '-') + '</div></td>' +
        '<td data-label="PIC & Target">' + esc(x.pic_nama || '-') + '<div class="small muted">' + esc(x.target_waktu || '-') + '</div></td>' +
        '<td data-label="Progres">' +
          badgeStatus(x.status) +
          '<div class="mini-prog" style="margin-top:6px"><div class="bar-track"><div class="bar-fill" style="width:' + (Number(x.progres) || 0) + '%;background:' + (x.status === 'selesai' ? 'var(--ok)' : 'var(--primary)') + '"></div></div><span class="small tabular"><strong>' + (Number(x.progres) || 0) + '%</strong></span></div>' +
        '</td>' +
        '<td data-label="Aksi" style="white-space:nowrap">' +
          (canManage
            ? '<div style="display:flex;gap:6px">' +
                '<button type="button" class="btn btn-sm" data-act="edit-benahi" data-id="' + esc(x.id) + '">' + I('edit') + 'Ubah</button>' +
                '<button type="button" class="btn btn-sm btn-danger" data-act="del-benahi" data-id="' + esc(x.id) + '" aria-label="Hapus rencana ' + esc(x.program_benahi) + '">' + I('trash') + '</button>' +
              '</div>'
            : '<span class="small muted">Baca-saja</span>') +
        '</td>' +
      '</tr>'
    )).join('') : '<tr><td colspan="6"><div class="empty-box"><p>Belum ada Rencana Benahi. Tambahkan dari indikator prioritas (skor ≤ 2) atau klik tombol Tambah Program Benahi.</p></div></td></tr>';

    const sumberChips = Object.keys(perSumber).map((s) => (
      '<span class="badge b-snp">' + esc(s) + ': ' + rupiah(perSumber[s]) + '</span>'
    )).join('');

    return (
      '<div class="page-head">' +
        '<div><h1>Rencana Benahi &amp; RKT (PBD)</h1><p>Siklus <strong>Identifikasi → Refleksi → Benahi</strong> untuk ditindaklanjuti ke Rencana Kerja Tahunan (RKT) dan RKAS/BOSP.</p></div>' +
        '<div class="head-actions">' +
          '<button type="button" class="btn" data-act="export-benahi-csv">' + I('download') + 'Ekspor CSV ARKAS</button>' +
          (canManage ? '<button type="button" class="btn btn-primary" data-act="new-benahi">' + I('plus') + 'Tambah Program Benahi</button>' : '') +
        '</div>' +
      '</div>' +
      '<div class="grid-4" style="margin-bottom:16px">' +
        '<div class="kpi kpi-accent"><span class="kpi-label">Total Program</span><span class="kpi-val">' + r.total_benahi + '</span><span class="kpi-sub">' + (r.benahi_status.selesai || 0) + ' selesai · ' + (r.benahi_status.berjalan || 0) + ' berjalan</span></div>' +
        '<div class="kpi kpi-teal"><span class="kpi-label">Estimasi Anggaran</span><span class="kpi-val" style="font-size:1.45rem">' + rupiah(r.benahi_anggaran) + '</span><span class="kpi-sub">Total seluruh sumber dana</span></div>' +
        '<div class="kpi kpi-amber"><span class="kpi-label">Menunggu / Rencana</span><span class="kpi-val">' + ((r.benahi_status.rencana || 0) + (r.benahi_status.tertunda || 0)) + '</span><span class="kpi-sub">Siap dianggarkan di RKAS</span></div>' +
        '<div class="kpi kpi-green"><span class="kpi-label">Siap Tindak Lanjut</span><span class="kpi-val">' + (r.prioritas ? r.prioritas.length : 0) + '</span><span class="kpi-sub">Indikator prioritas skor ≤ 2</span></div>' +
      '</div>' +
      (sumberChips ? '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px">' + sumberChips + '</div>' : '') +
      '<div class="table-wrap" tabindex="0" role="region" aria-label="Matriks rencana benahi">' +
        '<table class="data-table">' +
          '<thead><tr><th scope="col">Kode</th><th scope="col">Program Benahi &amp; Akar Masalah</th><th scope="col">Pembiayaan</th><th scope="col">PIC &amp; Target</th><th scope="col">Status &amp; Progres</th><th scope="col">Aksi</th></tr></thead>' +
          '<tbody>' + rowsHtml + '</tbody>' +
        '</table>' +
      '</div>'
    );
  }

  // =====================================================================
  // 5. VALIDASI & SUPERVISI
  // =====================================================================
  function validasi(state) {
    const b = state.bundle;
    const { mapInd, mapB } = maps(b);
    const me = state.me;
    const canValidate = ['admin', 'kepsek', 'tpmps'].includes(me.role);
    const canSupervisi = ['admin', 'kepsek', 'pengawas'].includes(me.role);

    const antre = (b.penilaian || []).filter((n) => n.status === 'menunggu' || n.status === 'revisi');
    const antreHtml = antre.length ? '<div class="item-list">' + antre.map((n) => {
      const ind = mapInd[n.indikator_id] || {};
      return (
        '<div class="item-row">' +
          '<div class="item-row-main">' +
            '<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center">' +
              '<strong class="mono">' + esc(n.kode) + '</strong>' +
              badgeStandar(n.standar_utama) +
              '<span class="skor-pill sp-' + (Number(n.skor) || 0) + '">Skor ' + (n.skor || '-') + '</span>' +
              badgeStatus(n.status) +
              '<span class="small muted">' + (mapB[n.indikator_id] || 0) + ' bukti</span>' +
            '</div>' +
            '<div><strong>' + esc(ind.judul || n.kode) + '</strong></div>' +
            '<div class="small muted">Diisi oleh: ' + esc(n.diisi_oleh || '-') + ' (' + tglPendek(n.diisi_pada) + ')</div>' +
            (n.kondisi_nyata ? '<div class="small">' + esc(n.kondisi_nyata) + '</div>' : '') +
            (n.catatan_revisi ? '<div class="note note-bad small" style="padding:6px 10px"><strong>Catatan Revisi:</strong> ' + esc(n.catatan_revisi) + '</div>' : '') +
          '</div>' +
          '<div class="item-row-actions">' +
            '<button type="button" class="btn btn-sm" data-act="open-nilai" data-id="' + esc(n.indikator_id) + '">' + I('eye') + 'Tinjau</button>' +
            (canValidate
              ? '<button type="button" class="btn btn-sm btn-ok" data-act="validasi-ok" data-id="' + esc(n.indikator_id) + '">' + I('check') + 'Setujui</button>' +
                '<button type="button" class="btn btn-sm btn-danger" data-act="validasi-revisi" data-id="' + esc(n.indikator_id) + '">Revisi</button>'
              : '') +
          '</div>' +
        '</div>'
      );
    }).join('') + '</div>' : '<div class="empty-box"><p>Tidak ada indikator yang menunggu validasi atau revisi saat ini.</p></div>';

    const supHtml = (b.supervisi || []).length ? '<div class="item-list">' + b.supervisi.map((s) => (
      '<div class="item-row" style="align-items:flex-start">' +
        '<div class="item-row-main">' +
          '<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center">' +
            '<strong class="mono">' + esc(s.kode_indikator || 'UMUM') + '</strong>' +
            (s.standar_utama && s.standar_utama !== 'UMUM' ? badgeStandar(s.standar_utama) : '') +
            '<span class="small muted">' + esc(s.pengawas_nama) + ' · ' + tglPendek(s.dibuat_pada) + '</span>' +
          '</div>' +
          '<div>' + esc(s.isi_catatan) + '</div>' +
          (s.rekomendasi ? '<div class="note note-info small" style="padding:6px 10px"><strong>Rekomendasi:</strong> ' + esc(s.rekomendasi) + '</div>' : '') +
        '</div>' +
      '</div>'
    )).join('') + '</div>' : '<div class="empty-box"><p>Belum ada catatan supervisi dari Pengawas atau Kepala Sekolah.</p></div>';

    return (
      '<div class="page-head">' +
        '<div><h1>Validasi &amp; Supervisi</h1><p>Persetujuan berjenjang penilaian oleh Kepala Sekolah/TPMPS serta log catatan supervisi Pengawas Pembina.</p></div>' +
        (canSupervisi ? '<div class="head-actions"><button type="button" class="btn btn-primary" data-act="open-supervisi">' + I('plus') + 'Tulis Catatan Supervisi</button></div>' : '') +
      '</div>' +
      '<div class="stack">' +
        '<div class="card">' +
          '<div class="card-head"><h2>Antrean Validasi &amp; Revisi (' + antre.length + ')</h2></div>' +
          antreHtml +
        '</div>' +
        '<div class="card">' +
          '<div class="card-head"><h2>Catatan Supervisi Pengawas / Kepala Sekolah (' + (b.supervisi || []).length + ')</h2></div>' +
          supHtml +
        '</div>' +
      '</div>'
    );
  }

  // =====================================================================
  // 6. LAPORAN RESMI & EKSPOR
  // =====================================================================
  function laporan(state, ui) {
    const mode = ui.lapMode || 'lengkap';
    const previewHtml = window.EDS_EXPORT.bangunHtmlLaporan(mode, state.pengaturan, state.periodeAktif, state.bundle);
    const canBackup = ['admin', 'kepsek'].includes(state.me.role);

    return (
      '<div class="page-head no-print">' +
        '<div><h1>Laporan Resmi &amp; Ekspor</h1><p>Pratinjau dokumen EDS siap cetak (PDF via browser / printer A4/F4) lengkap dengan Kop Sekolah dan blok tanda tangan.</p></div>' +
        '<div class="head-actions">' +
          '<button type="button" class="btn btn-primary" data-act="print-report">' + I('printer') + 'Cetak / Simpan PDF</button>' +
          '<button type="button" class="btn" data-act="export-instrumen-csv">' + I('download') + 'CSV Penilaian</button>' +
          '<button type="button" class="btn" data-act="export-benahi-csv">' + I('download') + 'CSV Benahi/RKT</button>' +
          (canBackup ? '<button type="button" class="btn" data-act="export-backup-json">' + I('download') + 'Backup JSON</button>' : '') +
        '</div>' +
      '</div>' +
      '<div class="tablist no-print" role="tablist" aria-label="Pilih format laporan">' +
        '<button type="button" role="tab" data-act="set-lapmode" data-mode="lengkap" aria-selected="' + (mode === 'lengkap') + '">Laporan Lengkap (3 Standar)</button>' +
        '<button type="button" role="tab" data-act="set-lapmode" data-mode="ringkas" aria-selected="' + (mode === 'ringkas') + '">Ringkasan Eksekutif</button>' +
        '<button type="button" role="tab" data-act="set-lapmode" data-mode="benahi" aria-selected="' + (mode === 'benahi') + '">Matriks Benahi / RKT</button>' +
      '</div>' +
      '<div class="print-preview-wrap">' + previewHtml + '</div>'
    );
  }

  // =====================================================================
  // 7. PENGATURAN, PERIODE, PENGGUNA & AUDIT LOG
  // =====================================================================
  function pengaturan(state, ui) {
    const me = state.me;
    const isAdmin = ['admin', 'kepsek'].includes(me.role);
    const tab = ui.cfgTab || (isAdmin ? 'profil' : 'akun');
    const p = state.pengaturan;

    const tabs = [];
    if (isAdmin) {
      tabs.push(['profil', 'Profil & Kop Sekolah']);
      tabs.push(['periode', 'Periode EDS']);
      tabs.push(['pengguna', 'Pengguna Multi-Role']);
      tabs.push(['audit', 'Audit Log']);
    }
    tabs.push(['akun', 'Akun & Sandi']);
    tabs.push(['server', 'Server & Cache']);

    let body = '';
    if (tab === 'profil' && isAdmin) {
      body =
        '<form id="formPengaturan" class="card stack">' +
          '<h2>Identitas Sekolah &amp; Kop Laporan</h2>' +
          '<div class="form-grid">' +
            '<div class="field span-2"><label for="pNama">Nama Satuan Pendidikan</label><input id="pNama" name="nama_sekolah" value="' + esc(p.nama_sekolah) + '" required></div>' +
            '<div class="field"><label for="pNpsn">NPSN</label><input id="pNpsn" name="npsn" inputmode="numeric" value="' + esc(p.npsn) + '"></div>' +
            '<div class="field"><label for="pJenjang">Jenjang</label><select id="pJenjang" name="jenjang">' + ['PAUD', 'SD', 'MI', 'SMP', 'MTs', 'SMA', 'MA', 'SMK'].map((j) => '<option' + (p.jenjang === j ? ' selected' : '') + '>' + j + '</option>').join('') + '</select></div>' +
            '<div class="field"><label for="pStatus">Status</label><select id="pStatus" name="status_sekolah"><option' + (p.status_sekolah === 'Negeri' ? ' selected' : '') + '>Negeri</option><option' + (p.status_sekolah === 'Swasta' ? ' selected' : '') + '>Swasta</option></select></div>' +
            '<div class="field"><label for="pAkr">Akreditasi Sebelumnya</label><input id="pAkr" name="akreditasi_sebelumnya" placeholder="Contoh: A (92) / B (86)" value="' + esc(p.akreditasi_sebelumnya) + '"></div>' +
            '<div class="field span-2"><label for="pKop1">Kop Baris 1</label><input id="pKop1" name="kop_baris_1" value="' + esc(p.kop_baris_1) + '"></div>' +
            '<div class="field span-2"><label for="pKop2">Kop Baris 2</label><input id="pKop2" name="kop_baris_2" value="' + esc(p.kop_baris_2) + '"></div>' +
            '<div class="field span-2"><label for="pKop3">Kop Baris 3 (Opsional)</label><input id="pKop3" name="kop_baris_3" value="' + esc(p.kop_baris_3) + '"></div>' +
            '<div class="field span-2"><label for="pAlamat">Alamat Lengkap</label><input id="pAlamat" name="alamat" value="' + esc(p.alamat) + '"></div>' +
            '<div class="field"><label for="pKab">Kabupaten / Kota</label><input id="pKab" name="kabupaten" value="' + esc(p.kabupaten) + '"></div>' +
            '<div class="field"><label for="pProv">Provinsi</label><input id="pProv" name="provinsi" value="' + esc(p.provinsi) + '"></div>' +
            '<div class="field"><label for="pTelp">Telepon</label><input id="pTelp" name="telepon" value="' + esc(p.telepon) + '"></div>' +
            '<div class="field"><label for="pEmail">Email Sekolah</label><input id="pEmail" name="email_sekolah" type="email" value="' + esc(p.email_sekolah) + '"></div>' +
            '<div class="field span-2"><label for="pLogo">URL Logo Sekolah (https://..., opsional)</label><input id="pLogo" name="logo_url" type="url" placeholder="https://..." value="' + esc(p.logo_url) + '"></div>' +
            '<div class="field"><label for="pKepsek">Nama Kepala Sekolah</label><input id="pKepsek" name="kepsek_nama" value="' + esc(p.kepsek_nama) + '"></div>' +
            '<div class="field"><label for="pKepsekNip">NIP Kepala Sekolah</label><input id="pKepsekNip" name="kepsek_nip" value="' + esc(p.kepsek_nip) + '"></div>' +
            '<div class="field"><label for="pTpmps">Nama Ketua TPMPS</label><input id="pTpmps" name="tpmps_nama" value="' + esc(p.tpmps_nama) + '"></div>' +
            '<div class="field"><label for="pTpmpsNip">NIP Ketua TPMPS</label><input id="pTpmpsNip" name="tpmps_nip" value="' + esc(p.tpmps_nip) + '"></div>' +
            '<div class="field"><label for="pPengawas">Nama Pengawas Pembina</label><input id="pPengawas" name="pengawas_nama" value="' + esc(p.pengawas_nama) + '"></div>' +
            '<div class="field"><label for="pPengawasNip">NIP Pengawas</label><input id="pPengawasNip" name="pengawas_nip" value="' + esc(p.pengawas_nip) + '"></div>' +
            '<div class="field"><label for="pTempatTtd">Tempat Tanda Tangan</label><input id="pTempatTtd" name="tempat_ttd" value="' + esc(p.tempat_ttd) + '"></div>' +
            '<div class="field"><label for="pTglTtd">Tanggal Laporan</label><input id="pTglTtd" name="tanggal_ttd" type="date" value="' + esc(p.tanggal_ttd) + '"></div>' +
            '<div class="field span-2"><label for="pCatatan">Catatan Pembuka Laporan</label><textarea id="pCatatan" name="catatan_laporan">' + esc(p.catatan_laporan) + '</textarea></div>' +
          '</div>' +
          '<div><button type="submit" class="btn btn-primary">' + I('check') + 'Simpan Profil Sekolah</button></div>' +
        '</form>';
    } else if (tab === 'periode' && isAdmin) {
      const pList = state.periode || [];
      body =
        '<div class="card stack">' +
          '<div class="card-head"><h2>Periode / Tahun Evaluasi Diri</h2><button type="button" class="btn btn-primary btn-sm" data-act="new-periode">' + I('plus') + 'Periode Baru</button></div>' +
          '<div class="item-list">' + pList.map((pr) => (
            '<div class="item-row">' +
              '<div class="item-row-main">' +
                '<strong>' + esc(pr.nama_periode) + ' (' + esc(pr.tahun) + ')</strong>' +
                '<div class="small muted">' + esc(pr.tanggal_mulai || '-') + ' s.d. ' + esc(pr.tanggal_selesai || '-') + ' · Status: ' + esc(pr.status || 'berjalan') + '</div>' +
              '</div>' +
              '<div class="item-row-actions">' +
                ((String(pr.aktif) === 'true' || pr.aktif === true) ? '<span class="badge b-disetujui">Periode Aktif</span>' : '<button type="button" class="btn btn-sm" data-act="set-periode-aktif" data-id="' + esc(pr.id) + '">Jadikan Aktif</button>') +
              '</div>' +
            '</div>'
          )).join('') + '</div>' +
        '</div>';
    } else if (tab === 'pengguna' && isAdmin) {
      const uList = state.users || [];
      body =
        '<div class="card stack">' +
          '<div class="card-head"><h2>Manajemen Pengguna Multi-Role</h2><button type="button" class="btn btn-primary btn-sm" data-act="new-user">' + I('plus') + 'Tambah Pengguna</button></div>' +
          '<div class="table-wrap" tabindex="0" role="region" aria-label="Daftar pengguna">' +
            '<table class="data-table">' +
              '<thead><tr><th scope="col">Pengguna</th><th scope="col">Peran</th><th scope="col">Penugasan</th><th scope="col">Status</th><th scope="col">Aksi</th></tr></thead>' +
              '<tbody>' + (uList.length ? uList.map((u) => (
                '<tr>' +
                  '<th scope="row"><strong>' + esc(u.nama_lengkap) + '</strong><div class="small muted mono">@' + esc(u.username) + (u.nip ? ' · NIP ' + esc(u.nip) : '') + '</div></th>' +
                  '<td data-label="Peran"><span class="badge b-snp">' + esc(u.role_label || u.role) + '</span></td>' +
                  '<td data-label="Penugasan">' + esc(u.penugasan_standar || 'SEMUA') + '</td>' +
                  '<td data-label="Status">' + (u.aktif ? '<span class="badge b-disetujui">Aktif</span>' : '<span class="badge b-revisi">Nonaktif</span>') + '</td>' +
                  '<td data-label="Aksi" style="white-space:nowrap">' +
                    '<div style="display:flex;gap:6px">' +
                      '<button type="button" class="btn btn-sm" data-act="edit-user" data-id="' + esc(u.id) + '">' + I('edit') + 'Ubah</button>' +
                      '<button type="button" class="btn btn-sm btn-danger" data-act="revoke-user" data-id="' + esc(u.id) + '">Cabut Sesi</button>' +
                    '</div>' +
                  '</td>' +
                '</tr>'
              )).join('') : '<tr><td colspan="5"><div class="empty-box"><p>Belum ada pengguna tambahan. Klik Tambah Pengguna untuk membuat akun Kepala Sekolah, TPMPS, Guru, atau Pengawas.</p></div></td></tr>') +
              '</tbody>' +
            '</table>' +
          '</div>' +
        '</div>';
    } else if (tab === 'audit' && isAdmin) {
      const aList = state.audit || [];
      body =
        '<div class="card stack">' +
          '<div class="card-head"><h2>Audit Log Aktivitas</h2><span class="small muted">250 catatan terbaru (rahasia otomatis disamarkan)</span></div>' +
          '<div class="table-wrap" tabindex="0" role="region" aria-label="Audit log">' +
            '<table class="data-table">' +
              '<thead><tr><th scope="col">Waktu</th><th scope="col">Pengguna</th><th scope="col">Aksi</th><th scope="col">Ringkasan</th></tr></thead>' +
              '<tbody>' + (aList.length ? aList.map((a) => (
                '<tr>' +
                  '<th scope="row" class="small tabular">' + esc(tglPendek(a.waktu)) + '</th>' +
                  '<td data-label="Pengguna"><strong>' + esc(a.username) + '</strong> <span class="small muted">(' + esc(a.role) + ')</span></td>' +
                  '<td data-label="Aksi"><code>' + esc(a.aksi) + '</code></td>' +
                  '<td data-label="Ringkasan">' + esc(a.ringkasan) + '</td>' +
                '</tr>'
              )).join('') : '<tr><td colspan="4"><div class="empty-box"><p>Belum ada catatan audit.</p></div></td></tr>') +
              '</tbody>' +
            '</table>' +
          '</div>' +
        '</div>';
    } else if (tab === 'akun') {
      body =
        '<div class="card stack" style="max-width:540px">' +
          '<h2>Akun Saya</h2>' +
          '<div class="note note-info">Masuk sebagai <strong>' + esc(me.nama_lengkap) + '</strong> (<code>@' + esc(me.username) + '</code>) · Peran: <strong>' + esc(me.role_label || me.role) + '</strong></div>' +
          (me.darurat
            ? '<p class="small muted">Anda menggunakan akun <code>admin_darurat</code>. Untuk mengganti kata sandi akun darurat, jalankan fungsi <code>resetAksesDarurat()</code> di editor Google Apps Script.</p>'
            : '<form id="formGantiSandi" class="stack">' +
                '<div class="field"><label for="pwLama">Kata Sandi Lama</label><input id="pwLama" name="password_lama" type="password" required autocomplete="current-password"></div>' +
                '<div class="field"><label for="pwBaru">Kata Sandi Baru (min. 6 karakter)</label><input id="pwBaru" name="password_baru" type="password" required minlength="6" autocomplete="new-password"></div>' +
                '<div><button type="submit" class="btn btn-primary">' + I('lock') + 'Perbarui Kata Sandi</button></div>' +
              '</form>') +
        '</div>';
    } else {
      body =
        '<div class="card stack" style="max-width:680px">' +
          '<h2>Status Koneksi Backend &amp; Cache</h2>' +
          '<div class="item-list">' +
            '<div class="item-row"><div><strong>Mode Koneksi</strong><div class="small muted">' + (window.EDS_API.mode === 'demo' ? 'Mode Demo Lokal (sessionStorage)' : 'Live Google Apps Script (/exec)') + '</div></div><span class="badge ' + (window.EDS_API.mode === 'demo' ? 'b-draft' : 'b-disetujui') + '">' + (window.EDS_API.mode === 'demo' ? 'Demo' : 'Server GAS') + '</span></div>' +
            '<div class="item-row"><div><strong>URL Web App (/exec)</strong><div class="small mono" style="word-break:break-all">' + esc((window.EDS_CONFIG && window.EDS_CONFIG.GAS_API_URL) || '-') + '</div></div></div>' +
            '<div class="item-row"><div><strong>Latensi Terakhir &amp; Versi</strong><div class="small muted">' + window.EDS_API.lastMs + ' ms' + (window.EDS_API.lastCached ? ' (cache L2 server)' : '') + ' · v' + esc(window.EDS_API.versiServer || '-') + '</div></div></div>' +
          '</div>' +
          '<div class="head-actions">' +
            '<button type="button" class="btn btn-primary" data-act="force-refresh">' + I('refresh') + 'Segarkan Data Terbaru</button>' +
          '</div>' +
          '<p class="small muted">Perubahan yang diedit langsung di Google Sheets terlihat otomatis setelah cache habis (≤ 1 jam) atau setelah menekan tombol <strong>Segarkan Data Terbaru</strong> / menjalankan <code>bersihkanCache()</code> di editor Apps Script.</p>' +
        '</div>';
    }

    return (
      '<div class="page-head"><div><h1>Pengaturan &amp; Administrasi</h1><p>Kelola identitas sekolah, periode tahun evaluasi, akun pengguna multi-role, dan audit aktivitas.</p></div></div>' +
      '<div class="tablist" role="tablist" aria-label="Tab pengaturan">' +
        tabs.map((t) => '<button type="button" role="tab" data-act="set-cfgtab" data-tab="' + t[0] + '" aria-selected="' + (tab === t[0]) + '">' + esc(t[1]) + '</button>').join('') +
      '</div>' +
      body
    );
  }

  return { esc, safeUrl, rupiah, tglPendek, labelStatus, labelStandar, badgeStandar, badgeStatus, maps, dashboard, instrumen, bukti, benahi, validasi, laporan, pengaturan };
})();
