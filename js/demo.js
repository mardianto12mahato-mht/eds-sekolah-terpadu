/**
 * EDS Sekolah Terpadu — Mode Demo Lokal Opsional (HANYA aktif bila pengguna menekan "Coba Mode Demo")
 * Menyimulasikan seluruh kontrak backend REST GAS di sessionStorage dengan 5 role lengkap.
 */
window.EDS_DEMO = (function () {
  'use strict';

  const KEY = 'eds_demo_db_v1';
  const ROLE_INFO = {
    admin: { label: 'Admin / Operator', rank: 100 },
    kepsek: { label: 'Kepala Sekolah', rank: 90 },
    tpmps: { label: 'Tim TPMPS', rank: 70 },
    guru: { label: 'Guru / PTK', rank: 40 },
    pengawas: { label: 'Pengawas / Asesor', rank: 30 }
  };

  let _db = null;

  function uid(p) {
    return (p ? p + '_' : '') + Math.random().toString(36).slice(2, 10);
  }

  function nowIso() {
    return new Date().toISOString();
  }

  function buildInitialDb() {
    const ind = (window.EDS_SEED_INSTRUMEN || []).slice();
    const users = [
      { id: 'u_admin', username: 'admin', nama_lengkap: 'Operator Sekolah (Demo)', nip: '199104122020121004', jabatan: 'Operator / Admin EDS', role: 'admin', penugasan_standar: 'SEMUA', email: 'admin@contoh.sch.id', hp: '081200000001', aktif: true, login_terakhir: nowIso() },
      { id: 'u_kepsek', username: 'kepsek', nama_lengkap: 'Dra. Siti Aminah, M.Pd.', nip: '197005151994032005', jabatan: 'Kepala Sekolah', role: 'kepsek', penugasan_standar: 'SEMUA', email: 'kepsek@contoh.sch.id', hp: '081200000002', aktif: true, login_terakhir: nowIso() },
      { id: 'u_tpmps', username: 'tpmps', nama_lengkap: 'Budi Santoso, S.Pd.', nip: '198408212010011009', jabatan: 'Ketua Tim TPMPS', role: 'tpmps', penugasan_standar: 'SEMUA', email: 'tpmps@contoh.sch.id', hp: '081200000003', aktif: true, login_terakhir: '' },
      { id: 'u_guru', username: 'guru', nama_lengkap: 'Rina Lestari, S.Pd.SD', nip: '198902102015022003', jabatan: 'Guru Kelas V', role: 'guru', penugasan_standar: 'SNP,BANPDM', email: 'guru@contoh.sch.id', hp: '081200000004', aktif: true, login_terakhir: '' },
      { id: 'u_pengawas', username: 'pengawas', nama_lengkap: 'Drs. H. Ahmad Fauzi', nip: '196811031993021001', jabatan: 'Pengawas Pembina', role: 'pengawas', penugasan_standar: 'SEMUA', email: 'pengawas@contoh.sch.id', hp: '081200000005', aktif: true, login_terakhir: '' }
    ];

    const skorContoh = {
      'SNP-1-1': [3, 'disetujui'], 'SNP-1-2': [3, 'disetujui'], 'SNP-1-3': [2, 'menunggu'],
      'SNP-2-1': [4, 'disetujui'], 'SNP-2-2': [3, 'disetujui'], 'SNP-2-3': [2, 'revisi'],
      'SNP-3-1': [3, 'disetujui'], 'SNP-3-2': [3, 'disetujui'], 'SNP-3-3': [3, 'menunggu'],
      'SNP-4-1': [3, 'disetujui'], 'SNP-4-2': [2, 'draft'], 'SNP-4-3': [4, 'disetujui'],
      'SNP-5-1': [3, 'disetujui'], 'SNP-5-2': [3, 'disetujui'], 'SNP-5-3': [4, 'disetujui'],
      'SNP-6-1': [3, 'disetujui'], 'SNP-6-2': [2, 'menunggu'], 'SNP-6-3': [3, 'disetujui'],
      'SNP-7-1': [3, 'disetujui'], 'SNP-7-2': [4, 'disetujui'], 'SNP-7-3': [3, 'disetujui'],
      'SNP-8-1': [3, 'disetujui'], 'SNP-8-2': [4, 'disetujui'], 'SNP-8-3': [3, 'disetujui'],
      'RP-A1': [3, 'disetujui', 74.5, 68.2, 'Baik'], 'RP-A2': [2, 'disetujui', 56.4, 51.0, 'Sedang'],
      'RP-A3': [3, 'disetujui', 71.0, 69.5, 'Baik'], 'RP-D1': [3, 'disetujui', 72.3, 68.0, 'Baik'],
      'RP-D2': [2, 'menunggu', 58.1, 55.4, 'Sedang'], 'RP-D3': [3, 'disetujui', 70.0, 66.0, 'Baik'],
      'RP-D4': [4, 'disetujui', 82.6, 78.1, 'Sangat Baik'], 'RP-D6': [3, 'disetujui', 75.0, 74.0, 'Baik'],
      'RP-D8': [3, 'disetujui', 78.4, 76.2, 'Baik'], 'RP-D10': [2, 'revisi', 53.0, 50.0, 'Sedang'],
      'RP-E1': [3, 'disetujui', 73.2, 70.5, 'Baik'], 'RP-E2': [3, 'disetujui', 74.0, 71.0, 'Baik'],
      'RP-E3': [3, 'draft', 69.8, 63.0, 'Baik'], 'RP-E5': [3, 'disetujui', 76.5, 72.0, 'Baik'],
      'BP-01': [4, 'disetujui'], 'BP-02': [3, 'disetujui'], 'BP-03': [3, 'disetujui'],
      'BP-04': [3, 'menunggu'], 'BP-05': [3, 'disetujui'], 'BP-06': [4, 'disetujui'],
      'BP-07': [4, 'disetujui'], 'BP-08': [3, 'disetujui'], 'BP-09': [3, 'disetujui'],
      'BP-10': [4, 'disetujui'], 'BP-11': [2, 'draft'], 'BP-12': [3, 'disetujui'],
      'BP-13': [3, 'disetujui'], 'BP-14': [3, 'disetujui']
    };

    const penilaian = [];
    ind.forEach((x) => {
      const cfg = skorContoh[x.id];
      if (!cfg) return;
      penilaian.push({
        id: 'nil_' + x.id,
        periode_id: 'per_2026',
        indikator_id: x.id,
        standar_utama: x.standar_utama,
        kode: x.kode,
        skor: cfg[0],
        skor_rapor: cfg[2] !== undefined ? cfg[2] : '',
        label_rapor: cfg[4] || '',
        skor_lalu: cfg[3] !== undefined ? cfg[3] : '',
        kondisi_nyata: 'Contoh kondisi nyata untuk indikator ' + x.kode + ' berdasarkan observasi dan arsip sekolah.',
        akar_masalah: cfg[0] <= 2 ? 'Perlu penguatan pendampingan guru, sumber belajar kontekstual, dan pemantauan rutin per triwulan.' : '',
        rekomendasi_awal: cfg[0] <= 2 ? 'Susun program benahi di RKT/RKAS tahun berjalan dan jadwalkan evaluasi di Komunitas Belajar.' : 'Pertahankan praktik baik dan dokumentasikan secara berkala.',
        pic_user_id: x.standar_utama === 'RAPOR' ? 'u_tpmps' : 'u_guru',
        status: cfg[1],
        catatan_revisi: cfg[1] === 'revisi' ? 'Mohon tambahkan bukti foto/dokumen modul adaptif dan perbarui analisis akar masalah.' : '',
        diisi_oleh: 'Rina Lestari, S.Pd.SD',
        diisi_pada: nowIso(),
        divalidasi_oleh: cfg[1] === 'disetujui' || cfg[1] === 'revisi' ? 'Dra. Siti Aminah, M.Pd.' : '',
        divalidasi_pada: cfg[1] === 'disetujui' || cfg[1] === 'revisi' ? nowIso() : ''
      });
    });

    const bukti = [
      { id: 'bkt_1', periode_id: 'per_2026', indikator_id: 'SNP-2-1', kode_indikator: 'SNP.2.1', standar_utama: 'SNP', judul: 'Dokumen KSP Tahun Ajaran 2026/2027 (Disahkan)', jenis: 'link', url: 'https://drive.google.com/', drive_file_id: '', mime_type: '', ukuran_byte: 0, keterangan: 'Contoh tautan bukti fisik KSP', diunggah_oleh: 'Budi Santoso, S.Pd.', diunggah_pada: nowIso() },
      { id: 'bkt_2', periode_id: 'per_2026', indikator_id: 'RP-A2', kode_indikator: 'A.2', standar_utama: 'RAPOR', judul: 'Unduhan Rapor Pendidikan 2026 - Analisis Numerasi', jenis: 'link', url: 'https://raporpendidikan.kemdikbud.go.id/', drive_file_id: '', mime_type: '', ukuran_byte: 0, keterangan: 'Sumber data A.2', diunggah_oleh: 'Budi Santoso, S.Pd.', diunggah_pada: nowIso() },
      { id: 'bkt_3', periode_id: 'per_2026', indikator_id: 'BP-07', kode_indikator: 'BTR.7', standar_utama: 'BANPDM', judul: 'Foto Papan Transparansi BOSP & Rekap RKAS', jenis: 'link', url: 'https://drive.google.com/', drive_file_id: '', mime_type: '', ukuran_byte: 0, keterangan: 'Contoh dokumentasi akuntabilitas anggaran', diunggah_oleh: 'Operator Sekolah (Demo)', diunggah_pada: nowIso() }
    ];

    const benahi = [
      { id: 'bnh_1', periode_id: 'per_2026', indikator_id: 'RP-A2', kode_indikator: 'A.2', standar_utama: 'RAPOR', akar_masalah: 'Penggunaan alat peraga kontekstual & latihan soal pemecahan masalah masih terbatas di kelas rendah.', program_benahi: 'Penguatan Numerasi melalui Kombel & Pojok Matematika Kelas', kegiatan_arkas: 'Belanja alat peraga matematika & pelatihan guru (BOSP Reguler)', estimasi_biaya: 4500000, sumber_dana: 'BOSP Reguler', pic_nama: 'Budi Santoso, S.Pd.', target_waktu: 'Triwulan 2', indikator_hasil: 'Skor numerasi naik minimal +6 poin pada evaluasi berikutnya', status: 'berjalan', progres: 45, catatan: 'Contoh rencana benahi PBD siap masuk RKAS', dibuat_oleh: 'Budi Santoso, S.Pd.', dibuat_pada: nowIso(), diubah_pada: nowIso() },
      { id: 'bnh_2', periode_id: 'per_2026', indikator_id: 'RP-D2', kode_indikator: 'D.2', standar_utama: 'RAPOR', akar_masalah: 'Refleksi pembelajaran rekan sejawat belum terjadwal rutin setiap bulan.', program_benahi: 'Aktivasi Komunitas Belajar (Kombel) & Observasi Kelas Bulanan', kegiatan_arkas: 'Konsumsi rapat Kombel & penggandaan lembar observasi', estimasi_biaya: 1800000, sumber_dana: 'BOSP Reguler', pic_nama: 'Dra. Siti Aminah, M.Pd.', target_waktu: 'Triwulan 1', indikator_hasil: 'Minimal 10 pertemuan Kombel terlaksana dalam 1 tahun', status: 'rencana', progres: 15, catatan: '', dibuat_oleh: 'Dra. Siti Aminah, M.Pd.', dibuat_pada: nowIso(), diubah_pada: nowIso() },
      { id: 'bnh_3', periode_id: 'per_2026', indikator_id: 'SNP-6-2', kode_indikator: 'SNP.6.2', standar_utama: 'SNP', akar_masalah: 'Koleksi buku bacaan fiksi/nonfiksi ramah anak di sudut baca perlu diperbarui.', program_benahi: 'Pengadaan Buku Pengayaan Literasi & Sudut Baca Aktif', kegiatan_arkas: 'Belanja modal buku perpustakaan (SIPLah)', estimasi_biaya: 7200000, sumber_dana: 'BOSP Kinerja', pic_nama: 'Rina Lestari, S.Pd.SD', target_waktu: 'Triwulan 3', indikator_hasil: 'Tambahan 150 judul buku bacaan dan kunjungan meningkat 30%', status: 'rencana', progres: 0, catatan: '', dibuat_oleh: 'Budi Santoso, S.Pd.', dibuat_pada: nowIso(), diubah_pada: nowIso() }
    ];

    const supervisi = [
      { id: 'sup_1', periode_id: 'per_2026', indikator_id: 'RP-A2', kode_indikator: 'A.2', standar_utama: 'RAPOR', isi_catatan: 'Tren numerasi sudah naik +5,4 poin, namun masih kategori Sedang. Perlu fokus penguatan kelas IV dan V.', rekomendasi: 'Jadwalkan klinik numerasi 15 menit sebelum pelajaran inti dan unggah bukti LKPD kontekstual.', pengawas_nama: 'Drs. H. Ahmad Fauzi', pengawas_id: 'u_pengawas', dibuat_pada: nowIso() }
    ];

    return {
      pengaturan: {
        nama_sekolah: 'SD Negeri Contoh Nusantara (Demo)',
        npsn: '10400000',
        jenjang: 'SD',
        status_sekolah: 'Negeri',
        instansi_induk: 'Dinas Pendidikan Pemuda dan Olahraga',
        kabupaten: 'Kabupaten Contoh',
        provinsi: 'Provinsi Riau',
        alamat: 'Jl. Pendidikan No. 39',
        telepon: '(0762) 000000',
        email_sekolah: 'eds@contoh.sch.id',
        website: '',
        logo_url: '',
        kepsek_nama: 'Dra. Siti Aminah, M.Pd.',
        kepsek_nip: '197005151994032005',
        tpmps_nama: 'Budi Santoso, S.Pd.',
        tpmps_nip: '198408212010011009',
        pengawas_nama: 'Drs. H. Ahmad Fauzi',
        pengawas_nip: '196811031993021001',
        tempat_ttd: 'Kabupaten Contoh',
        tanggal_ttd: new Date().toISOString().slice(0, 10),
        kop_baris_1: 'PEMERINTAH KABUPATEN CONTOH',
        kop_baris_2: 'DINAS PENDIDIKAN PEMUDA DAN OLAHRAGA',
        kop_baris_3: 'KOORDINATOR WILAYAH KECAMATAN CONTOH',
        akreditasi_sebelumnya: 'B (85)',
        catatan_laporan: 'Data yang tampil ini adalah contoh simulasi Mode Demo Lokal (tidak dikirim ke server Google Sheets).'
      },
      periode: [
        { id: 'per_2026', tahun: '2026', nama_periode: 'EDS Tahun 2026', status: 'berjalan', tanggal_mulai: '2026-01-05', tanggal_selesai: '2026-12-20', aktif: true, catatan: 'Periode simulasi demo' }
      ],
      pengguna: users,
      indikator: ind,
      penilaian: penilaian,
      bukti: bukti,
      benahi: benahi,
      supervisi: supervisi,
      audit: [
        { id: 'log_1', waktu: nowIso(), user_id: 'u_admin', username: 'admin', role: 'admin', aksi: 'demo.init', ringkasan: 'Mode Demo Lokal diaktifkan dengan data simulasi' }
      ]
    };
  }

  function db() {
    if (!_db) {
      try {
        const raw = sessionStorage.getItem(KEY);
        _db = raw ? JSON.parse(raw) : buildInitialDb();
      } catch (e) {
        _db = buildInitialDb();
      }
      if (!_db.indikator || !_db.indikator.length) _db.indikator = (window.EDS_SEED_INSTRUMEN || []).slice();
    }
    return _db;
  }

  function save() {
    try { sessionStorage.setItem(KEY, JSON.stringify(_db)); } catch (e) { /* noop */ }
  }

  function predikat(skorRata) {
    if (!skorRata || skorRata <= 0) return { kode: '-', label: 'Belum Dinilai', nilai: 0 };
    const nilai = Math.round((skorRata / 4) * 1000) / 10;
    if (nilai >= 91) return { kode: 'A', label: 'Unggul (A)', nilai };
    if (nilai >= 81) return { kode: 'B', label: 'Baik (B)', nilai };
    if (nilai >= 71) return { kode: 'C', label: 'Cukup (C)', nilai };
    return { kode: 'TT', label: 'Belum Terakreditasi (TT)', nilai };
  }

  function ringkasan(periodeId) {
    const d = db();
    const penilaian = d.penilaian.filter((r) => r.periode_id === periodeId);
    const bukti = d.bukti.filter((r) => r.periode_id === periodeId);
    const benahi = d.benahi.filter((r) => r.periode_id === periodeId);
    const supervisi = d.supervisi.filter((r) => r.periode_id === periodeId);
    const mapN = {}; penilaian.forEach((n) => { mapN[n.indikator_id] = n; });
    const mapB = {}; bukti.forEach((b) => { mapB[b.indikator_id] = (mapB[b.indikator_id] || 0) + 1; });

    const perS = {
      SNP: { total: 0, dinilai: 0, disetujui: 0, sumSkor: 0, sumBobot: 0 },
      RAPOR: { total: 0, dinilai: 0, disetujui: 0, sumSkor: 0, sumBobot: 0, baik: 0, sedang: 0, kurang: 0 },
      BANPDM: { total: 0, dinilai: 0, disetujui: 0, sumSkor: 0, sumBobot: 0 }
    };
    const perKel = {};
    const statusCount = { belum: 0, draft: 0, menunggu: 0, revisi: 0, disetujui: 0 };
    const prioritas = [];

    d.indikator.forEach((ind) => {
      const st = ind.standar_utama;
      if (!perS[st]) return;
      perS[st].total++;
      const n = mapN[ind.id];
      const skor = n ? Number(n.skor || 0) : 0;
      const bobot = Number(ind.bobot || 1) || 1;
      const status = n ? (n.status || 'draft') : 'belum';
      statusCount[status] = (statusCount[status] || 0) + 1;
      if (skor >= 1 && skor <= 4) {
        perS[st].dinilai++;
        perS[st].sumSkor += skor * bobot;
        perS[st].sumBobot += bobot;
        if (st === 'RAPOR') {
          if (skor >= 3) perS.RAPOR.baik++;
          else if (skor === 2) perS.RAPOR.sedang++;
          else perS.RAPOR.kurang++;
        }
        if (skor <= 2) {
          prioritas.push({
            indikator_id: ind.id, kode: ind.kode, standar_utama: st, kelompok: ind.kelompok,
            judul: ind.judul, skor, skor_rapor: n && n.skor_rapor !== '' ? Number(n.skor_rapor) : null,
            bukti_count: mapB[ind.id] || 0, status, akar_masalah: n ? (n.akar_masalah || '') : ''
          });
        }
      }
      if (status === 'disetujui') perS[st].disetujui++;
      if (st === 'SNP') {
        if (!perKel[ind.kelompok]) perKel[ind.kelompok] = { kelompok: ind.kelompok, total: 0, dinilai: 0, sum: 0 };
        perKel[ind.kelompok].total++;
        if (skor >= 1 && skor <= 4) { perKel[ind.kelompok].dinilai++; perKel[ind.kelompok].sum += skor; }
      }
    });

    const avg = (o) => o.sumBobot > 0 ? Math.round((o.sumSkor / o.sumBobot) * 100) / 100 : 0;
    const snpR = avg(perS.SNP), rapR = avg(perS.RAPOR), banR = avg(perS.BANPDM);
    prioritas.sort((a, b) => a.skor - b.skor || a.kode.localeCompare(b.kode));
    const benahiStatus = { rencana: 0, berjalan: 0, selesai: 0, tertunda: 0 };
    let benahiAnggaran = 0;
    benahi.forEach((b) => { benahiAnggaran += Number(b.estimasi_biaya || 0); benahiStatus[b.status] = (benahiStatus[b.status] || 0) + 1; });

    return {
      periode_id: periodeId,
      total_indikator: d.indikator.length,
      total_dinilai: perS.SNP.dinilai + perS.RAPOR.dinilai + perS.BANPDM.dinilai,
      total_disetujui: statusCount.disetujui,
      total_bukti: bukti.length,
      total_benahi: benahi.length,
      total_supervisi: supervisi.length,
      benahi_anggaran: benahiAnggaran,
      benahi_status: benahiStatus,
      status_count: statusCount,
      snp: { total: perS.SNP.total, dinilai: perS.SNP.dinilai, disetujui: perS.SNP.disetujui, rata: snpR, nilai100: Math.round((snpR / 4) * 100) },
      rapor: { total: perS.RAPOR.total, dinilai: perS.RAPOR.dinilai, disetujui: perS.RAPOR.disetujui, rata: rapR, nilai100: Math.round((rapR / 4) * 100), baik: perS.RAPOR.baik, sedang: perS.RAPOR.sedang, kurang: perS.RAPOR.kurang },
      banpdm: { total: perS.BANPDM.total, dinilai: perS.BANPDM.dinilai, disetujui: perS.BANPDM.disetujui, rata: banR, predikat: predikat(banR) },
      snp_bars: Object.keys(perKel).sort().map((k) => {
        const g = perKel[k];
        const r = g.dinilai > 0 ? Math.round((g.sum / g.dinilai) * 100) / 100 : 0;
        return { kelompok: g.kelompok, label_pendek: g.kelompok.replace(/^\d+\.\s*Standar\s*/i, ''), total: g.total, dinilai: g.dinilai, skor_rata: r, persen: Math.round((r / 4) * 100) };
      }),
      prioritas: prioritas.slice(0, 8)
    };
  }

  function bundle(periodeId) {
    const d = db();
    const id = periodeId || (d.periode.find((x) => x.aktif) || d.periode[0]).id;
    return {
      periode_id: id,
      indikator: d.indikator,
      penilaian: d.penilaian.filter((r) => r.periode_id === id),
      bukti: d.bukti.filter((r) => r.periode_id === id),
      benahi: d.benahi.filter((r) => r.periode_id === id),
      supervisi: d.supervisi.filter((r) => r.periode_id === id),
      ringkasan: ringkasan(id)
    };
  }

  function addAudit(user, aksi, ringkasanTxt) {
    db().audit.unshift({ id: uid('log'), waktu: nowIso(), user_id: user.id, username: user.username, role: user.role, aksi, ringkasan: ringkasanTxt });
    if (db().audit.length > 100) db().audit.length = 100;
  }

  function currentUser(token) {
    const id = String(token || '').replace(/^demo_/, '');
    const u = db().pengguna.find((x) => x.id === id) || db().pengguna[0];
    return Object.assign({}, u, { role_label: ROLE_INFO[u.role].label });
  }

  function exec(action, payload, token) {
    const d = db();
    const p = payload || {};
    const me = action === 'auth.login' ? null : currentUser(token);

    if (action === 'auth.login') {
      const role = String(p.role || 'admin');
      const u = d.pengguna.find((x) => x.role === role) || d.pengguna.find((x) => x.username === p.username) || d.pengguna[0];
      u.login_terakhir = nowIso();
      addAudit(u, 'demo.login', 'Masuk Mode Demo sebagai ' + ROLE_INFO[u.role].label);
      save();
      return { ok: true, data: { token: 'demo_' + u.id, me: Object.assign({}, u, { role_label: ROLE_INFO[u.role].label }) } };
    }
    if (action === 'auth.logout') return { ok: true, data: { ok: true } };
    if (action === 'app.boot') {
      const pId = p.periode_id || (d.periode.find((x) => x.aktif) || d.periode[0]).id;
      return {
        ok: true,
        data: {
          app: 'EDS Sekolah Terpadu (Demo)', versi: '1.0.0-demo', me,
          pengaturan: d.pengaturan, periode: d.periode, periode_aktif_id: pId,
          users_ringkas: d.pengguna.filter((u) => u.aktif).map((u) => ({ id: u.id, nama_lengkap: u.nama_lengkap, role: u.role, role_label: ROLE_INFO[u.role].label })),
          role_info: ROLE_INFO, data: bundle(pId)
        }
      };
    }
    if (action === 'eds.bundle') return { ok: true, data: bundle(p.periode_id) };
    if (action === 'penilaian.simpan') {
      const ind = d.indikator.find((x) => x.id === p.indikator_id);
      if (!ind) return { ok: false, error: { code: 'NOT_FOUND', message: 'Indikator tidak ditemukan.' } };
      if (me.role === 'pengawas') return { ok: false, error: { code: 'FORBIDDEN', message: 'Pengawas bersifat baca-saja.' } };
      const lama = d.penilaian.find((r) => r.periode_id === p.periode_id && r.indikator_id === p.indikator_id);
      let status = p.status || 'draft';
      if (me.role === 'guru' && (status === 'disetujui' || status === 'revisi')) status = 'menunggu';
      const rec = {
        id: lama ? lama.id : uid('nil'), periode_id: p.periode_id, indikator_id: p.indikator_id,
        standar_utama: ind.standar_utama, kode: ind.kode, skor: p.skor === '' ? '' : Number(p.skor),
        skor_rapor: p.skor_rapor === '' ? '' : Number(p.skor_rapor), label_rapor: p.label_rapor || '',
        skor_lalu: p.skor_lalu === '' ? '' : Number(p.skor_lalu),
        kondisi_nyata: p.kondisi_nyata || '', akar_masalah: p.akar_masalah || '', rekomendasi_awal: p.rekomendasi_awal || '',
        pic_user_id: p.pic_user_id || (lama ? lama.pic_user_id : me.id), status,
        catatan_revisi: lama ? lama.catatan_revisi || '' : '',
        diisi_oleh: me.nama_lengkap, diisi_pada: nowIso(),
        divalidasi_oleh: status === 'disetujui' ? me.nama_lengkap : (lama ? lama.divalidasi_oleh : ''),
        divalidasi_pada: status === 'disetujui' ? nowIso() : (lama ? lama.divalidasi_pada : '')
      };
      if (lama) Object.assign(lama, rec); else d.penilaian.push(rec);
      addAudit(me, 'penilaian.simpan', 'Menyimpan penilaian ' + ind.kode + ' (skor ' + (rec.skor || '-') + ')');
      save();
      return { ok: true, data: { id: rec.id, pesan: 'Penilaian ' + ind.kode + ' tersimpan (Demo).' } };
    }
    if (action === 'penilaian.validasi') {
      if (!['admin', 'kepsek', 'tpmps'].includes(me.role)) return { ok: false, error: { code: 'FORBIDDEN', message: 'Tidak diizinkan.' } };
      const lama = d.penilaian.find((r) => r.periode_id === p.periode_id && r.indikator_id === p.indikator_id);
      if (!lama) return { ok: false, error: { code: 'VALIDATION', message: 'Indikator belum diisi.' } };
      if (p.keputusan === 'revisi' && !p.catatan) return { ok: false, error: { code: 'VALIDATION', message: 'Catatan revisi wajib diisi.' } };
      lama.status = p.keputusan; lama.catatan_revisi = p.catatan || ''; lama.divalidasi_oleh = me.nama_lengkap; lama.divalidasi_pada = nowIso();
      addAudit(me, 'penilaian.validasi', 'Validasi ' + lama.kode + ' → ' + p.keputusan);
      save();
      return { ok: true, data: { pesan: 'Status ' + lama.kode + ' diperbarui.' } };
    }
    if (action === 'bukti.tambah') {
      const ind = d.indikator.find((x) => x.id === p.indikator_id);
      const id = uid('bkt');
      const rec = {
        id, periode_id: p.periode_id, indikator_id: p.indikator_id, kode_indikator: ind ? ind.kode : 'UMUM',
        standar_utama: ind ? ind.standar_utama : 'SNP', judul: p.judul, jenis: p.jenis || 'link',
        url: p.jenis === 'file' ? '#demo-file-' + encodeURIComponent(p.nama_file || 'berkas') : p.url,
        drive_file_id: p.jenis === 'file' ? 'demo_' + id : '', mime_type: p.mime_type || '', ukuran_byte: p.ukuran_byte || 0,
        keterangan: p.keterangan || (p.jenis === 'file' ? 'Simulasi unggahan: ' + (p.nama_file || '') : ''),
        diunggah_oleh: me.nama_lengkap, diunggah_pada: nowIso()
      };
      d.bukti.unshift(rec);
      addAudit(me, 'bukti.tambah', 'Menambahkan bukti ' + rec.judul);
      save();
      return { ok: true, data: { id, url: rec.url, pesan: 'Bukti fisik tersimpan (Demo).' } };
    }
    if (action === 'bukti.hapus') {
      const i = d.bukti.findIndex((b) => b.id === p.id);
      if (i !== -1) d.bukti.splice(i, 1);
      save();
      return { ok: true, data: { pesan: 'Bukti dihapus (Demo).' } };
    }
    if (action === 'benahi.simpan') {
      const ind = d.indikator.find((x) => x.id === p.indikator_id);
      const now = nowIso();
      if (p.id) {
        const lama = d.benahi.find((x) => x.id === p.id);
        if (lama) Object.assign(lama, p, { kode_indikator: ind ? ind.kode : lama.kode_indikator, standar_utama: ind ? ind.standar_utama : lama.standar_utama, diubah_pada: now, progres: p.status === 'selesai' ? 100 : Number(p.progres || 0), estimasi_biaya: Number(p.estimasi_biaya || 0) });
      } else {
        const cleanB = Object.assign({}, p);
        delete cleanB.id;
        d.benahi.unshift(Object.assign({ dibuat_oleh: me.nama_lengkap, dibuat_pada: now }, cleanB, { id: uid('bnh'), kode_indikator: ind ? ind.kode : 'UMUM', standar_utama: ind ? ind.standar_utama : 'RAPOR', diubah_pada: now, estimasi_biaya: Number(p.estimasi_biaya || 0), progres: p.status === 'selesai' ? 100 : Number(p.progres || 0) }));
      }
      addAudit(me, 'benahi.simpan', 'Menyimpan rencana benahi: ' + p.program_benahi);
      save();
      return { ok: true, data: { pesan: 'Rencana benahi tersimpan (Demo).' } };
    }
    if (action === 'benahi.hapus') {
      const i = d.benahi.findIndex((x) => x.id === p.id);
      if (i !== -1) d.benahi.splice(i, 1);
      save();
      return { ok: true, data: { pesan: 'Rencana benahi dihapus (Demo).' } };
    }
    if (action === 'supervisi.tambah') {
      const ind = d.indikator.find((x) => x.id === p.indikator_id);
      d.supervisi.unshift({ id: uid('sup'), periode_id: p.periode_id, indikator_id: ind ? ind.id : '', kode_indikator: ind ? ind.kode : 'UMUM', standar_utama: ind ? ind.standar_utama : 'UMUM', isi_catatan: p.isi_catatan, rekomendasi: p.rekomendasi || '', pengawas_nama: me.nama_lengkap, pengawas_id: me.id, dibuat_pada: nowIso() });
      addAudit(me, 'supervisi.tambah', 'Menambahkan catatan supervisi');
      save();
      return { ok: true, data: { pesan: 'Catatan supervisi tersimpan (Demo).' } };
    }
    if (action === 'pengaturan.simpan') {
      Object.assign(d.pengaturan, p);
      addAudit(me, 'pengaturan.simpan', 'Memperbarui profil sekolah');
      save();
      return { ok: true, data: { pengaturan: d.pengaturan, pesan: 'Profil sekolah diperbarui (Demo).' } };
    }
    if (action === 'periode.simpan') {
      if (p.aktif) d.periode.forEach((x) => { x.aktif = false; });
      if (p.id) {
        const lama = d.periode.find((x) => x.id === p.id);
        if (lama) Object.assign(lama, p);
      } else {
        d.periode.unshift({ id: 'per_' + p.tahun, tahun: p.tahun, nama_periode: p.nama_periode || ('EDS Tahun ' + p.tahun), status: p.status || 'berjalan', tanggal_mulai: p.tanggal_mulai || (p.tahun + '-01-05'), tanggal_selesai: p.tanggal_selesai || (p.tahun + '-12-20'), aktif: !!p.aktif, catatan: p.catatan || '' });
      }
      save();
      return { ok: true, data: { pesan: 'Periode EDS tersimpan (Demo).' } };
    }
    if (action === 'users.list') return { ok: true, data: d.pengguna.map((u) => Object.assign({}, u, { role_label: ROLE_INFO[u.role].label })) };
    if (action === 'users.simpan') {
      const uname = String(p.username || '').trim().toLowerCase();
      if (!/^[a-z0-9._-]{3,32}$/.test(uname)) {
        return { ok: false, error: { code: 'VALIDATION', message: 'Username hanya huruf, angka, titik, _ atau - (3-32 karakter).' } };
      }
      if (!ROLE_INFO[p.role]) {
        return { ok: false, error: { code: 'VALIDATION', message: 'Peran pengguna tidak valid.' } };
      }
      const dup = d.pengguna.find((x) => x.username.toLowerCase() === uname && x.id !== p.id);
      if (dup) {
        return { ok: false, error: { code: 'VALIDATION', message: 'Username "' + uname + '" sudah digunakan.' } };
      }
      const clean = Object.assign({}, p, { username: uname });
      delete clean.password;
      if (p.id) {
        const u = d.pengguna.find((x) => x.id === p.id);
        if (u) Object.assign(u, clean, { aktif: p.aktif !== false && p.aktif !== 'false' });
      } else {
        delete clean.id;
        d.pengguna.push(Object.assign({ login_terakhir: '' }, clean, { id: uid('u'), aktif: true }));
      }
      save();
      return { ok: true, data: { pesan: 'Akun ' + uname + ' tersimpan (Demo).' } };
    }
    if (action === 'users.cabutSesi') return { ok: true, data: { pesan: 'Sesi aktif dicabut (simulasi Demo).' } };
    if (action === 'audit.list') return { ok: true, data: d.audit };
    if (action === 'system.refreshCache') return { ok: true, data: { pesan: 'Cache demo disegarkan.' } };
    if (action === 'system.backup') return { ok: true, data: Object.assign({ app: 'EDS Sekolah Terpadu (Demo)', dieksport_pada: nowIso() }, d) };
    if (action === 'auth.gantiSandi') return { ok: true, data: { pesan: 'Perubahan sandi disimulasikan di Mode Demo.' } };
    return { ok: false, error: { code: 'NOT_FOUND', message: 'Aksi demo tidak dikenal: ' + action } };
  }

  return {
    handle(req) {
      return new Promise((resolve) => {
        setTimeout(() => {
          let res;
          if (req.action === 'batch') {
            res = { ok: true, data: (req.payload.calls || []).map((c) => exec(c.action, c.payload, req.token)) };
          } else {
            const sesudah = req.payload && req.payload._sesudah;
            const p = Object.assign({}, req.payload || {});
            delete p._sesudah;
            res = exec(req.action, p, req.token);
            if (res.ok && sesudah) {
              const tok = (res.data && res.data.token) || req.token;
              res.sesudah = sesudah.map((c) => exec(c[0], c[1] || {}, tok));
            }
          }
          res.ms = 42;
          res.v = '1.0.0-demo';
          res.cached = false;
          resolve(res);
        }, 70);
      });
    },
    reset() {
      sessionStorage.removeItem(KEY);
      _db = null;
    }
  };
})();
