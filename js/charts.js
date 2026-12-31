/**
 * EDS Sekolah Terpadu — Grafik SVG Murni (0 Library Eksternal, Aksesibel + Legend Angka)
 */
window.EDS_CHARTS = (function () {
  'use strict';

  function esc(s) {
    return String(s === null || s === undefined ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function warnaSkor(skor) {
    if (!skor || skor <= 0) return 'var(--bar-empty)';
    if (skor >= 3.25) return 'var(--ok)';
    if (skor >= 2.5) return 'var(--primary)';
    if (skor >= 1.75) return 'var(--warn)';
    return 'var(--bad)';
  }

  /**
   * Bar horizontal capaian 8 SNP (skala 1-4 / 0-100%)
   */
  function barSnp(bars) {
    if (!bars || !bars.length) {
      return '<p class="muted">Belum ada data 8 SNP untuk ditampilkan.</p>';
    }
    const items = bars.map((b) => {
      const pct = Math.max(0, Math.min(100, Number(b.persen || 0)));
      const label = b.label_pendek || b.kelompok;
      const skorTxt = b.dinilai > 0 ? b.skor_rata.toFixed(2) + ' / 4' : 'Belum';
      const fill = warnaSkor(b.skor_rata);
      return (
        '<div class="bar-row">' +
          '<div class="bar-head">' +
            '<span class="bar-label">' + esc(label) + '</span>' +
            '<span class="bar-val"><strong>' + esc(skorTxt) + '</strong> <small>(' + b.dinilai + '/' + b.total + ')</small></span>' +
          '</div>' +
          '<div class="bar-track" role="progressbar" aria-valuenow="' + pct + '" aria-valuemin="0" aria-valuemax="100" aria-label="' + esc(label) + '">' +
            '<div class="bar-fill" style="width:' + pct + '%;background:' + fill + '"></div>' +
          '</div>' +
        '</div>'
      );
    }).join('');
    return '<div class="bar-list">' + items + '</div>';
  }

  /**
   * Donut SVG status pengisian & validasi indikator
   */
  function donutStatus(sc) {
    const segs = [
      { key: 'disetujui', label: 'Disetujui', val: Number(sc.disetujui || 0), color: 'var(--ok)' },
      { key: 'menunggu', label: 'Menunggu Validasi', val: Number(sc.menunggu || 0), color: 'var(--info)' },
      { key: 'revisi', label: 'Perlu Revisi', val: Number(sc.revisi || 0), color: 'var(--bad)' },
      { key: 'draft', label: 'Draft', val: Number(sc.draft || 0), color: 'var(--warn)' },
      { key: 'belum', label: 'Belum Diisi', val: Number(sc.belum || 0), color: 'var(--bar-empty)' }
    ];
    const total = segs.reduce((a, s) => a + s.val, 0) || 1;
    const r = 56;
    const circ = 2 * Math.PI * r;
    let offset = 0;
    const circles = segs.filter((s) => s.val > 0).map((s) => {
      const len = (s.val / total) * circ;
      const el = '<circle cx="72" cy="72" r="' + r + '" fill="none" stroke="' + s.color + '" stroke-width="18" stroke-dasharray="' + len.toFixed(2) + ' ' + circ.toFixed(2) + '" stroke-dashoffset="' + (-offset).toFixed(2) + '" transform="rotate(-90 72 72)"/>';
      offset += len;
      return el;
    }).join('');

    const pctDone = Math.round(((total - Number(sc.belum || 0)) / total) * 100);
    const legend = segs.map((s) => (
      '<li><span class="dot" style="background:' + s.color + '"></span>' +
      '<span class="leg-lbl">' + esc(s.label) + '</span>' +
      '<strong class="leg-num">' + s.val + '</strong></li>'
    )).join('');

    return (
      '<div class="donut-wrap">' +
        '<svg viewBox="0 0 144 144" class="donut-svg" role="img" aria-label="Ringkasan status verifikasi: ' + pctDone + '% indikator sudah diisi">' +
          '<circle cx="72" cy="72" r="' + r + '" fill="none" stroke="var(--surface-2)" stroke-width="18"/>' +
          circles +
          '<text x="72" y="69" text-anchor="middle" class="donut-big">' + pctDone + '%</text>' +
          '<text x="72" y="88" text-anchor="middle" class="donut-sub">terisi</text>' +
        '</svg>' +
        '<ul class="donut-legend">' + legend + '</ul>' +
      '</div>'
    );
  }

  /**
   * Gauge nilai simulasi BAN-PDM (0-100)
   */
  function gaugeBanpdm(nilai, kode) {
    const clamped = Math.max(0, Math.min(100, Number(nilai || 0)));
    const r = 46;
    const half = Math.PI * r;
    const len = (clamped / 100) * half;
    const color = clamped >= 91 ? 'var(--ok)' : clamped >= 81 ? 'var(--primary)' : clamped >= 71 ? 'var(--warn)' : clamped > 0 ? 'var(--bad)' : 'var(--bar-empty)';
    return (
      '<div class="gauge-wrap">' +
        '<svg viewBox="0 0 120 72" class="gauge-svg" role="img" aria-label="Estimasi nilai BAN-PDM ' + clamped + ' predikat ' + esc(kode || '-') + '">' +
          '<path d="M 14 60 A 46 46 0 0 1 106 60" fill="none" stroke="var(--surface-2)" stroke-width="12" stroke-linecap="round"/>' +
          '<path d="M 14 60 A 46 46 0 0 1 106 60" fill="none" stroke="' + color + '" stroke-width="12" stroke-linecap="round" stroke-dasharray="' + len.toFixed(2) + ' ' + half.toFixed(2) + '"/>' +
          '<text x="60" y="50" text-anchor="middle" class="gauge-num">' + (clamped > 0 ? clamped.toFixed(1) : '—') + '</text>' +
          '<text x="60" y="65" text-anchor="middle" class="gauge-sub">Predikat ' + esc(kode || '-') + '</text>' +
        '</svg>' +
      '</div>'
    );
  }

  /**
   * Perbandingan 3 standar (8 SNP, Rapor Pendidikan, BAN-PDM)
   */
  function tripleCompare(r) {
    const rows = [
      { label: '8 SNP', pct: r.snp.nilai100 || 0, rata: r.snp.rata, done: r.snp.dinilai + '/' + r.snp.total, color: 'var(--primary)' },
      { label: 'Rapor / PBD', pct: r.rapor.nilai100 || 0, rata: r.rapor.rata, done: r.rapor.dinilai + '/' + r.rapor.total, color: 'var(--accent)' },
      { label: 'BAN-PDM', pct: r.banpdm.predikat ? Math.round(r.banpdm.predikat.nilai || 0) : 0, rata: r.banpdm.rata, done: r.banpdm.dinilai + '/' + r.banpdm.total, color: 'var(--ok)' }
    ];
    return '<div class="bar-list">' + rows.map((x) => (
      '<div class="bar-row">' +
        '<div class="bar-head">' +
          '<span class="bar-label">' + esc(x.label) + '</span>' +
          '<span class="bar-val"><strong>' + x.pct + '</strong>/100 <small>(' + (x.rata ? x.rata.toFixed(2) : '0.00') + ' · ' + x.done + ')</small></span>' +
        '</div>' +
        '<div class="bar-track"><div class="bar-fill" style="width:' + x.pct + '%;background:' + x.color + '"></div></div>' +
      '</div>'
    )).join('') + '</div>';
  }

  return { barSnp, donutStatus, gaugeBanpdm, tripleCompare };
})();
