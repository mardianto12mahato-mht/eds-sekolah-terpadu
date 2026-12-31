/**
 * EDS Sekolah Terpadu — Laporan Resmi Siap Cetak (Kop Surat + TTD) & Ekspor CSV/JSON
 */
window.EDS_EXPORT = (function () {
  'use strict';

  function esc(s) {
    return String(s === null || s === undefined ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function rupiah(n) {
    return 'Rp ' + Number(n || 0).toLocaleString('id-ID');
  }

  function csvCell(v) {
    let s = String(v === null || v === undefined ? '' : v);
    // Anti CSV formula injection
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
    return '"' + s.replace(/"/g, '""') + '"';
  }

  function unduhBlob(content, filename, mime) {
    if (window.AndroidBridge && typeof window.AndroidBridge.saveBase64File === 'function') {
      try {
        const bytes = new TextEncoder().encode(String(content));
        let bin = '';
        for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
        window.AndroidBridge.saveBase64File(btoa(bin), filename, mime);
        return;
      } catch (e) { /* fallback blob */ }
    }
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function unduhCsv(headers, rows, filename) {
    const lines = [headers.map(csvCell).join(',')];
    rows.forEach((r) => lines.push(r.map(csvCell).join(',')));
    unduhBlob('\uFEFF' + lines.join('\r\n'), filename, 'text/csv;charset=utf-8;');
  }

  function eksporInstrumenCsv(bundle, periodeNama) {
    const mapN = {};
    (bundle.penilaian || []).forEach((n) => { mapN[n.indikator_id] = n; });
    const mapB = {};
    (bundle.bukti || []).forEach((b) => { mapB[b.indikator_id] = (mapB[b.indikator_id] || 0) + 1; });

    const headers = ['Standar', 'Kode', 'Kelompok', 'Indikator', 'Skor (1-4)', 'Skor Rapor (0-100)', 'Label Rapor', 'Skor Tahun Lalu', 'Status Validasi', 'Jumlah Bukti', 'Map SNP', 'Map Rapor', 'Map BAN-PDM', 'Kondisi Nyata', 'Akar Masalah', 'Rekomendasi Awal', 'Catatan Revisi'];
    const rows = (bundle.indikator || []).map((ind) => {
      const n = mapN[ind.id] || {};
      return [
        ind.standar_utama, ind.kode, ind.kelompok, ind.judul,
        n.skor || '', n.skor_rapor || '', n.label_rapor || '', n.skor_lalu || '',
        n.status || 'belum', mapB[ind.id] || 0,
        ind.map_snp, ind.map_rapor, ind.map_banpdm,
        n.kondisi_nyata || '', n.akar_masalah || '', n.rekomendasi_awal || '', n.catatan_revisi || ''
      ];
    });
    unduhCsv(headers, rows, 'EDS_Penilaian_' + (periodeNama || 'Sekolah').replace(/[^\w-]+/g, '_') + '.csv');
  }

  function eksporBenahiCsv(bundle, periodeNama) {
    const headers = ['Kode Indikator', 'Standar', 'Akar Masalah', 'Program Benahi', 'Kegiatan ARKAS / Pembiayaan', 'Estimasi Biaya (Rp)', 'Sumber Dana', 'PIC', 'Target Waktu', 'Indikator Keberhasilan', 'Status', 'Progres (%)', 'Catatan'];
    const rows = (bundle.benahi || []).map((b) => [
      b.kode_indikator, b.standar_utama, b.akar_masalah, b.program_benahi, b.kegiatan_arkas,
      b.estimasi_biaya || 0, b.sumber_dana, b.pic_nama, b.target_waktu, b.indikator_hasil,
      b.status, b.progres || 0, b.catatan
    ]);
    unduhCsv(headers, rows, 'EDS_Rencana_Benahi_RKT_' + (periodeNama || 'Sekolah').replace(/[^\w-]+/g, '_') + '.csv');
  }

  function eksporBuktiCsv(bundle, periodeNama) {
    const headers = ['Kode Indikator', 'Standar', 'Judul Bukti', 'Jenis', 'URL / Tautan', 'Keterangan', 'Diunggah Oleh', 'Waktu'];
    const rows = (bundle.bukti || []).map((b) => [
      b.kode_indikator, b.standar_utama, b.judul, b.jenis, b.url, b.keterangan, b.diunggah_oleh, b.diunggah_pada
    ]);
    unduhCsv(headers, rows, 'EDS_Bukti_Fisik_' + (periodeNama || 'Sekolah').replace(/[^\w-]+/g, '_') + '.csv');
  }

  function eksporBackupJson(backupData) {
    const tgl = new Date().toISOString().slice(0, 10);
    unduhBlob(JSON.stringify(backupData, null, 2), 'Backup_EDS_Sekolah_' + tgl + '.json', 'application/json;charset=utf-8;');
  }

  function formatTglIndo(iso) {
    if (!iso) return '........................';
    try {
      return new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
    } catch (e) {
      return iso;
    }
  }

  function kopHtml(p) {
    const logo = p.logo_url && /^https?:\/\//i.test(p.logo_url)
      ? '<img class="print-logo" src="' + esc(p.logo_url) + '" alt="Logo Sekolah">'
      : '';
    return (
      '<div class="print-kop">' +
        (logo ? '<div class="print-kop-logo">' + logo + '</div>' : '') +
        '<div class="print-kop-text">' +
          (p.kop_baris_1 ? '<div class="pk-1">' + esc(p.kop_baris_1) + '</div>' : '') +
          (p.kop_baris_2 ? '<div class="pk-2">' + esc(p.kop_baris_2) + '</div>' : '') +
          (p.kop_baris_3 ? '<div class="pk-3">' + esc(p.kop_baris_3) + '</div>' : '') +
          '<div class="pk-school">' + esc(p.nama_sekolah || 'Nama Satuan Pendidikan') + '</div>' +
          '<div class="pk-meta">' +
            (p.npsn ? 'NPSN: ' + esc(p.npsn) + ' · ' : '') +
            esc(p.alamat || '') +
            (p.kabupaten ? ', ' + esc(p.kabupaten) : '') +
            (p.provinsi ? ' — ' + esc(p.provinsi) : '') +
          '</div>' +
          '<div class="pk-meta">' +
            (p.telepon ? 'Telp: ' + esc(p.telepon) + ' · ' : '') +
            (p.email_sekolah ? 'Email: ' + esc(p.email_sekolah) : '') +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function ttdHtml(p) {
    const tgl = formatTglIndo(p.tanggal_ttd || new Date().toISOString().slice(0, 10));
    const tempat = p.tempat_ttd || p.kabupaten || '................';
    return (
      '<div class="print-ttd-grid">' +
        '<div class="print-ttd-col">' +
          '<p>Mengetahui,<br>Pengawas Pembina</p>' +
          '<div class="ttd-space"></div>' +
          '<p class="ttd-name">' + esc(p.pengawas_nama || '_________________________') + '</p>' +
          '<p class="ttd-nip">NIP. ' + esc(p.pengawas_nip || '...........................') + '</p>' +
        '</div>' +
        '<div class="print-ttd-col">' +
          '<p>Ketua Tim Penjaminan Mutu<br>Pendidikan Sekolah (TPMPS)</p>' +
          '<div class="ttd-space"></div>' +
          '<p class="ttd-name">' + esc(p.tpmps_nama || '_________________________') + '</p>' +
          '<p class="ttd-nip">NIP. ' + esc(p.tpmps_nip || '...........................') + '</p>' +
        '</div>' +
        '<div class="print-ttd-col">' +
          '<p>' + esc(tempat) + ', ' + esc(tgl) + '<br>Kepala Sekolah</p>' +
          '<div class="ttd-space"></div>' +
          '<p class="ttd-name">' + esc(p.kepsek_nama || '_________________________') + '</p>' +
          '<p class="ttd-nip">NIP. ' + esc(p.kepsek_nip || '...........................') + '</p>' +
        '</div>' +
      '</div>'
    );
  }

  function bangunHtmlLaporan(mode, pengaturan, periode, bundle) {
    const r = bundle.ringkasan;
    const mapN = {};
    (bundle.penilaian || []).forEach((n) => { mapN[n.indikator_id] = n; });
    const mapB = {};
    (bundle.bukti || []).forEach((b) => { mapB[b.indikator_id] = (mapB[b.indikator_id] || 0) + 1; });

    const judulMap = {
      ringkas: 'LAPORAN RINGKASAN EKSEKUTIF EVALUASI DIRI SEKOLAH (EDS)',
      lengkap: 'LAPORAN LENGKAP EVALUASI DIRI SEKOLAH (EDS) — 8 SNP, RAPOR PENDIDIKAN & BAN-PDM',
      benahi: 'MATRIKS RENCANA BENAHI & TINDAK LANJUT (PBD → RKT / PRA-RKAS)'
    };

    const ringkasBlok =
      '<div class="print-kpi-grid">' +
        '<div><span>Skor 8 SNP</span><strong>' + r.snp.nilai100 + '/100</strong><small>Rata-rata ' + r.snp.rata.toFixed(2) + ' / 4</small></div>' +
        '<div><span>Rapor Pendidikan / PBD</span><strong>' + r.rapor.nilai100 + '/100</strong><small>' + r.rapor.baik + ' Baik · ' + r.rapor.sedang + ' Sedang · ' + r.rapor.kurang + ' Kurang</small></div>' +
        '<div><span>Estimasi BAN-PDM</span><strong>' + (r.banpdm.predikat.nilai || 0).toFixed(1) + ' (' + esc(r.banpdm.predikat.kode) + ')</strong><small>' + esc(r.banpdm.predikat.label) + '</small></div>' +
        '<div><span>Progres &amp; Bukti</span><strong>' + r.total_dinilai + '/' + r.total_indikator + '</strong><small>' + r.total_disetujui + ' Disetujui · ' + r.total_bukti + ' Bukti</small></div>' +
      '</div>';

    const tabelSnpRingkas =
      '<h3>Rekapitulasi Capaian 8 Standar Nasional Pendidikan (SNP)</h3>' +
      '<table class="print-table"><thead><tr><th>Standar Nasional</th><th>Dinilai</th><th>Skor Rata-rata</th><th>Nilai (0–100)</th><th>Keterangan</th></tr></thead><tbody>' +
      r.snp_bars.map((b) => {
        const ket = b.dinilai === 0 ? 'Belum diisi' : b.skor_rata >= 3.25 ? 'Melampaui SNP' : b.skor_rata >= 2.5 ? 'Memenuhi SNP' : b.skor_rata >= 1.75 ? 'Mulai Berkembang' : 'Perlu Perhatian';
        return '<tr><td>' + esc(b.kelompok) + '</td><td>' + b.dinilai + '/' + b.total + '</td><td>' + b.skor_rata.toFixed(2) + '</td><td>' + b.persen + '</td><td>' + ket + '</td></tr>';
      }).join('') +
      '</tbody></table>';

    const tabelDetail = (standar, judul) => {
      const list = (bundle.indikator || []).filter((x) => x.standar_utama === standar);
      return (
        '<h3 class="print-break">' + esc(judul) + '</h3>' +
        '<table class="print-table"><thead><tr><th>Kode</th><th>Indikator</th><th>Skor</th><th>Bukti</th><th>Status</th><th>Analisis / Akar Masalah</th></tr></thead><tbody>' +
        list.map((ind) => {
          const n = mapN[ind.id] || {};
          const skorTxt = n.skor ? (n.skor + '/4' + (n.skor_rapor ? '<br><small>(' + n.skor_rapor + ')</small>' : '')) : '—';
          return '<tr><td>' + esc(ind.kode) + '</td><td><strong>' + esc(ind.judul) + '</strong></td><td>' + skorTxt + '</td><td>' + (mapB[ind.id] || 0) + '</td><td>' + esc(n.status || 'belum') + '</td><td>' + esc(n.kondisi_nyata || '') + (n.akar_masalah ? '<br><em>Akar masalah:</em> ' + esc(n.akar_masalah) : '') + '</td></tr>';
        }).join('') +
        '</tbody></table>'
      );
    };

    const tabelBenahi =
      '<h3>Matriks Rencana Benahi / RKT (PBD → Pra-RKAS)</h3>' +
      '<table class="print-table"><thead><tr><th>Kode</th><th>Akar Masalah</th><th>Program Benahi &amp; ARKAS</th><th>Sumber &amp; Biaya</th><th>PIC &amp; Target</th><th>Status</th></tr></thead><tbody>' +
      ((bundle.benahi || []).length
        ? bundle.benahi.map((b) => (
          '<tr><td>' + esc(b.kode_indikator) + '</td><td>' + esc(b.akar_masalah || '-') + '</td><td><strong>' + esc(b.program_benahi) + '</strong><br><small>' + esc(b.kegiatan_arkas || '') + '</small></td><td>' + esc(b.sumber_dana) + '<br><strong>' + rupiah(b.estimasi_biaya) + '</strong></td><td>' + esc(b.pic_nama || '-') + '<br><small>' + esc(b.target_waktu || '') + '</small></td><td>' + esc(b.status) + ' (' + (b.progres || 0) + '%)</td></tr>'
        )).join('') +
          '<tr><th colspan="3" style="text-align:right">Total Estimasi Anggaran</th><th colspan="3">' + rupiah(r.benahi_anggaran) + '</th></tr>'
        : '<tr><td colspan="6" style="text-align:center">Belum ada rencana benahi tercatat.</td></tr>') +
      '</tbody></table>';

    let body = '';
    if (mode === 'ringkas') {
      body = ringkasBlok + tabelSnpRingkas + tabelBenahi;
    } else if (mode === 'benahi') {
      body = ringkasBlok + tabelBenahi;
    } else {
      body = ringkasBlok + tabelSnpRingkas +
        tabelDetail('SNP', 'Lampiran A — Penilaian 8 Standar Nasional Pendidikan (SNP)') +
        tabelDetail('RAPOR', 'Lampiran B — Capaian Rapor Pendidikan & PBD') +
        tabelDetail('BANPDM', 'Lampiran C — Penilaian Instrumen Akreditasi BAN-PDM 2024') +
        '<div class="print-break">' + tabelBenahi + '</div>';
    }

    return (
      '<article class="print-sheet">' +
        kopHtml(pengaturan) +
        '<div class="print-title-block">' +
          '<h2>' + esc(judulMap[mode] || judulMap.lengkap) + '</h2>' +
          '<p>Periode: <strong>' + esc(periode ? periode.nama_periode : '-') + '</strong> · Status Akreditasi Sebelumnya: <strong>' + esc(pengaturan.akreditasi_sebelumnya || '-') + '</strong></p>' +
        '</div>' +
        (pengaturan.catatan_laporan ? '<p class="print-intro">' + esc(pengaturan.catatan_laporan) + '</p>' : '') +
        body +
        ttdHtml(pengaturan) +
      '</article>'
    );
  }

  return {
    eksporInstrumenCsv,
    eksporBenahiCsv,
    eksporBuktiCsv,
    eksporBackupJson,
    bangunHtmlLaporan
  };
})();
