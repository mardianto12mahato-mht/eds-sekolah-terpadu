/**
 * EDS Sekolah Terpadu — Bank Instrumen (Disinkronkan otomatis dari backend-gas/Seed.gs)
 */
window.EDS_SEED_INSTRUMEN = [
    // =====================================================================
    // A. 8 STANDAR NASIONAL PENDIDIKAN (8 SNP) — 24 Indikator (3 per standar)
    // =====================================================================
    {
      id: 'SNP-1-1', standar_utama: 'SNP', kode: 'SNP.1.1', kelompok: '1. Standar Kompetensi Lulusan',
      judul: 'Capaian kompetensi literasi, numerasi, dan karakter peserta didik',
      deskripsi: 'Persentase peserta didik mencapai kompetensi minimum literasi, numerasi, serta membudayakan nilai Profil Pelajar Pancasila.',
      rubrik_1: 'Sebagian besar peserta didik belum mencapai kompetensi minimum; belum ada pembiasaan karakter terstruktur.',
      rubrik_2: 'Sebagian peserta didik mencapai kompetensi minimum; pembiasaan karakter masih insidental.',
      rubrik_3: 'Mayoritas peserta didik mencapai kompetensi minimum; pembiasaan karakter berjalan rutin di kelas dan sekolah.',
      rubrik_4: 'Hampir seluruh peserta didik melampaui kompetensi minimum; budaya karakter kuat dan konsisten.',
      bukti_wajib: 'Rekap hasil asesmen akhir/Rapor Pendidikan; jurnal pembiasaan karakter; dokumentasi kegiatan.',
      map_snp: 'SKL', map_rapor: 'A.1, A.2, A.3', map_banpdm: 'BTR.10, BTR.11', bobot: 1, urutan: 1
    },
    {
      id: 'SNP-1-2', standar_utama: 'SNP', kode: 'SNP.1.2', kelompok: '1. Standar Kompetensi Lulusan',
      judul: 'Pengembangan bakat, minat, dan keterampilan sosial peserta didik',
      deskripsi: 'Sekolah memfasilitasi kegiatan kokurikuler dan ekstrakurikuler yang mengembangkan potensi non-akademik siswa.',
      rubrik_1: 'Tidak ada program ekstrakurikuler aktif atau partisipasi siswa sangat rendah.',
      rubrik_2: 'Ada kegiatan ekstrakurikuler terbatas namun belum terdokumentasi dan minim evaluasi.',
      rubrik_3: 'Program ekstrakurikuler beragam, berjalan terjadwal, dan mencatat partisipasi serta capaian siswa.',
      rubrik_4: 'Program terstruktur berbasis minat siswa, berprestasi tingkat kecamatan/kabupaten, dan dievaluasi rutin.',
      bukti_wajib: 'SK pembina, jadwal & daftar hadir ekstrakurikuler, piagam/catatan capaian.',
      map_snp: 'SKL', map_rapor: 'A.3', map_banpdm: 'BTR.11', bobot: 1, urutan: 2
    },
    {
      id: 'SNP-1-3', standar_utama: 'SNP', kode: 'SNP.1.3', kelompok: '1. Standar Kompetensi Lulusan',
      judul: 'Kesiapan melanjutkan pendidikan & kemandirian belajar',
      deskripsi: 'Peserta didik menunjukkan sikap mandiri, bernalar kritis, mampu bekerja sama, dan siap naik jenjang/kelas berikutnya.',
      rubrik_1: 'Siswa masih sangat bergantung pada instruksi guru dan belum terbiasa refleksi belajar.',
      rubrik_2: 'Mulai ada latihan proyek/diskusi kelompok tetapi belum merata di semua kelas.',
      rubrik_3: 'Sebagian besar kelas menerapkan proyek dan diskusi kolaboratif yang melatih kemandirian.',
      rubrik_4: 'Budaya belajar mandiri, portofolio karya, dan kesiapan transisi jenjang berjalan kuat di seluruh kelas.',
      bukti_wajib: 'Portofolio proyek/karya siswa, rekap kelulusan & transisi jenjang.',
      map_snp: 'SKL', map_rapor: 'A.3, D.1', map_banpdm: 'BTR.2, BTR.3', bobot: 1, urutan: 3
    },
    {
      id: 'SNP-2-1', standar_utama: 'SNP', kode: 'SNP.2.1', kelompok: '2. Standar Isi',
      judul: 'Dokumen Kurikulum Satuan Pendidikan (KSP) mutakhir & kontekstual',
      deskripsi: 'Sekolah menyusun KSP sesuai karakteristik satuan pendidikan, kebutuhan siswa, dan perkembangan regulasi terkini.',
      rubrik_1: 'Belum memiliki dokumen KSP tahun berjalan atau menyalin tanpa penyesuaian.',
      rubrik_2: 'Memiliki KSP namun belum melibatkan tim pengembang secara menyeluruh atau belum diperbarui.',
      rubrik_3: 'KSP disusun bersama guru/komite, disahkan, dan relevan dengan konteks lingkungan sekolah.',
      rubrik_4: 'KSP berbasis data Rapor Pendidikan, dievaluasi tiap semester, dan menjadi rujukan hidup seluruh guru.',
      bukti_wajib: 'Dokumen KSP disahkan Kepsek/Komite/Dinas, berita acara penyusunan & daftar hadir.',
      map_snp: 'Isi', map_rapor: 'D.3, E.5', map_banpdm: 'BTR.5, BTR.7', bobot: 1, urutan: 4
    },
    {
      id: 'SNP-2-2', standar_utama: 'SNP', kode: 'SNP.2.2', kelompok: '2. Standar Isi',
      judul: 'Muatan materi esensial, literasi-numerasi, dan muatan lokal',
      deskripsi: 'Pemetaan tujuan pembelajaran (TP/ATP) memuat kompetensi esensial serta mengintegrasikan literasi, numerasi, dan kearifan lokal.',
      rubrik_1: 'ATP/silabus belum lengkap untuk semua mata pelajaran dan kelas.',
      rubrik_2: 'ATP tersedia tetapi integrasi literasi, numerasi, dan muatan lokal masih minim.',
      rubrik_3: 'Seluruh kelas memiliki TP/ATP lengkap yang memuat literasi-numerasi serta muatan lokal.',
      rubrik_4: 'ATP terdiferensiasi, selaras lintas jenjang kelas, dan rutin diselaraskan lewat komunitas belajar.',
      bukti_wajib: 'Arsip CP/TP/ATP semua kelas dan dokumen muatan lokal.',
      map_snp: 'Isi', map_rapor: 'A.1, A.2, D.1', map_banpdm: 'BTR.2, BTR.7', bobot: 1, urutan: 5
    },
    {
      id: 'SNP-2-3', standar_utama: 'SNP', kode: 'SNP.2.3', kelompok: '2. Standar Isi',
      judul: 'Akomodasi pembelajaran inklusif & kebutuhan khusus',
      deskripsi: 'Kurikulum dan materi ajar dapat disesuaikan bagi peserta didik dengan keragaman kemampuan belajar.',
      rubrik_1: 'Belum ada penyesuaian materi bagi siswa yang membutuhkan dukungan khusus.',
      rubrik_2: 'Penyesuaian dilakukan secara informal tanpa catatan/rencana belajar khusus.',
      rubrik_3: 'Tersedia identifikasi kebutuhan siswa serta penyesuaian tugas/materi di kelas.',
      rubrik_4: 'Sekolah menerapkan program inklusif terdokumentasi dengan dukungan guru dan orang tua.',
      bukti_wajib: 'Data pemetaan kebutuhan belajar siswa, contoh modul adaptif/terdiferensiasi.',
      map_snp: 'Isi', map_rapor: 'D.10', map_banpdm: 'BTR.2, BTR.14', bobot: 1, urutan: 6
    },
    {
      id: 'SNP-3-1', standar_utama: 'SNP', kode: 'SNP.3.1', kelompok: '3. Standar Proses',
      judul: 'Kualitas perencanaan & perangkat pembelajaran (Modul Ajar/RPP)',
      deskripsi: 'Guru menyusun perencanaan pembelajaran yang jelas, terukur, berpusat pada siswa, dan kontekstual.',
      rubrik_1: 'Sebagian besar guru mengajar tanpa perangkat pembelajaran tertulis yang mutakhir.',
      rubrik_2: 'Perangkat tersedia secara administratif tetapi belum sesuai kebutuhan belajar siswa.',
      rubrik_3: 'Seluruh guru menyusun Modul Ajar/RPP lengkap dengan tujuan, langkah aktif, dan asesmen.',
      rubrik_4: 'Perangkat dikaji berkala melalui supervisi/kombel dan memfasilitasi pembelajaran berdiferensiasi.',
      bukti_wajib: 'Sampel Modul Ajar/RPP per kelas & lembar telaah/supervisi Kepala Sekolah.',
      map_snp: 'Proses', map_rapor: 'D.1, D.2', map_banpdm: 'BTR.2', bobot: 1, urutan: 7
    },
    {
      id: 'SNP-3-2', standar_utama: 'SNP', kode: 'SNP.3.2', kelompok: '3. Standar Proses',
      judul: 'Pelaksanaan pembelajaran interaktif, aman, dan berpusat pada murid',
      deskripsi: 'Iklim kelas hangat, bebas perundungan, memberi ruang tanya jawab, diskusi, dan eksplorasi bermakna.',
      rubrik_1: 'Pembelajaran didominasi ceramah satu arah; interaksi siswa pasif.',
      rubrik_2: 'Ada diskusi sesekali namun belum merata dan dukungan sosial-emosional belum optimal.',
      rubrik_3: 'Sebagian besar kelas aktif, kolaboratif, aman secara psikologis, dan sesuai rencana.',
      rubrik_4: 'Seluruh kelas menerapkan pembelajaran aktif, mendalam, empatik, dan menumbuhkan nalar kritis.',
      bukti_wajib: 'Catatan observasi/supervisi kelas & foto dokumentasi pembelajaran.',
      map_snp: 'Proses', map_rapor: 'D.1, D.4', map_banpdm: 'BTR.1, BTR.3', bobot: 1, urutan: 8
    },
    {
      id: 'SNP-3-3', standar_utama: 'SNP', kode: 'SNP.3.3', kelompok: '3. Standar Proses',
      judul: 'Supervisi akademik & umpan balik perbaikan pembelajaran',
      deskripsi: 'Kepala sekolah melaksanakan supervisi kelas terjadwal dan menindaklanjuti dengan pembinaan guru.',
      rubrik_1: 'Tidak ada jadwal atau pelaksanaan supervisi akademik dalam setahun.',
      rubrik_2: 'Supervisi dilaksanakan tetapi tidak disertai diskusi umpan balik dan tindak lanjut.',
      rubrik_3: 'Supervisi terjadwal tiap semester lengkap dengan catatan observasi dan tindak lanjut.',
      rubrik_4: 'Supervisi coaching berkelanjutan dan terbukti meningkatkan skor kualitas pembelajaran.',
      bukti_wajib: 'Jadwal supervisi, instrumen observasi terisi, berita acara tindak lanjut.',
      map_snp: 'Proses', map_rapor: 'D.2, D.3', map_banpdm: 'BTR.5, BTR.6', bobot: 1, urutan: 9
    },
    {
      id: 'SNP-4-1', standar_utama: 'SNP', kode: 'SNP.4.1', kelompok: '4. Standar Penilaian Pendidikan',
      judul: 'Asesmen diagnostik, formatif, dan sumatif yang autentik',
      deskripsi: 'Guru memadukan asesmen awal, proses, dan akhir dengan beragam teknik untuk memantau perkembangan siswa.',
      rubrik_1: 'Penilaian hanya mengandalkan tes tertulis akhir semester.',
      rubrik_2: 'Ada penilaian harian tetapi belum mencakup asesmen awal dan umpan balik.',
      rubrik_3: 'Asesmen diagnostik, formatif, dan sumatif diterapkan dengan rubrik yang transparan.',
      rubrik_4: 'Asesmen autentik terintegrasi penuh, disertai analisis butir soal dan refleksi siswa.',
      bukti_wajib: 'Bank soal/rubrik penilaian, hasil asesmen diagnostik & formatif.',
      map_snp: 'Penilaian', map_rapor: 'D.1', map_banpdm: 'BTR.4', bobot: 1, urutan: 10
    },
    {
      id: 'SNP-4-2', standar_utama: 'SNP', kode: 'SNP.4.2', kelompok: '4. Standar Penilaian Pendidikan',
      judul: 'Tindak lanjut hasil asesmen (remedial & pengayaan)',
      deskripsi: 'Hasil evaluasi digunakan untuk memperbaiki metode mengajar serta memberi dukungan belajar tepat sasaran.',
      rubrik_1: 'Nilai hanya direkap untuk rapor tanpa analisis atau program perbaikan.',
      rubrik_2: 'Remedial dilakukan hanya untuk syarat nilai minimum tanpa pemetaan penyebab.',
      rubrik_3: 'Hasil asesmen dianalisis per TP untuk menyusun remedial/pengayaan dan penyesuaian ajar.',
      rubrik_4: 'Tindak lanjut sistematis mendorong peningkatan capaian literasi dan numerasi terukur.',
      bukti_wajib: 'Analisis hasil penilaian, daftar hadir & catatan remedial/pengayaan.',
      map_snp: 'Penilaian', map_rapor: 'A.1, A.2, D.2', map_banpdm: 'BTR.4', bobot: 1, urutan: 11
    },
    {
      id: 'SNP-4-3', standar_utama: 'SNP', kode: 'SNP.4.3', kelompok: '4. Standar Penilaian Pendidikan',
      judul: 'Pelaporan hasil belajar transparan kepada orang tua',
      deskripsi: 'Rapor bersifat informatif, tepat waktu, memuat capaian & saran konkret bagi orang tua/wali.',
      rubrik_1: 'Laporan hanya berupa angka tanpa narasi perkembangan belajar.',
      rubrik_2: 'Rapor memuat narasi umum tetapi jarang dikomunikasikan dua arah dengan orang tua.',
      rubrik_3: 'Rapor tepat waktu dengan deskripsi jelas serta pertemuan pembagian rapor terjadwal.',
      rubrik_4: 'Laporan berkala kolaboratif dilengkapi portofolio dan rencana pendampingan di rumah.',
      bukti_wajib: 'Contoh rapor/deskripsi capaian, daftar hadir pengambilan rapor.',
      map_snp: 'Penilaian', map_rapor: 'E.1', map_banpdm: 'BTR.4, BTR.8', bobot: 1, urutan: 12
    },
    {
      id: 'SNP-5-1', standar_utama: 'SNP', kode: 'SNP.5.1', kelompok: '5. Standar PTK',
      judul: 'Kualifikasi akademik & kecukupan formasi pendidik/tendik',
      deskripsi: 'Keseluruhan guru memiliki kualifikasi minimal S1/D4 dan rasio guru-siswa memadai sesuai jenjang.',
      rubrik_1: 'Lebih dari 20% pendidik belum memenuhi kualifikasi atau ada kekosongan guru kelas inti.',
      rubrik_2: 'Sebagian besar memenuhi kualifikasi namun distribusi beban mengajar belum merata.',
      rubrik_3: 'Seluruh/hampir seluruh guru memenuhi kualifikasi S1/D4 dan rasio kelas ideal.',
      rubrik_4: 'Seluruh PTK berkualifikasi sesuai bidang, tersertifikasi, dan pembagian tugas optimal.',
      bukti_wajib: 'Data Dapodik PTK, rekap ijazah/sertifikat pendidik, SK pembagian tugas.',
      map_snp: 'PTK', map_rapor: 'D.3', map_banpdm: 'BTR.5', bobot: 1, urutan: 13
    },
    {
      id: 'SNP-5-2', standar_utama: 'SNP', kode: 'SNP.5.2', kelompok: '5. Standar PTK',
      judul: 'Pengembangan kompetensi berkelanjutan & Komunitas Belajar',
      deskripsi: 'Guru dan tendik aktif mengikuti pelatihan, KKG/MGMP, PMM, dan refleksi praktik di Komunitas Belajar sekolah.',
      rubrik_1: 'Tidak ada program peningkatan kompetensi atau kegiatan Kombel di sekolah.',
      rubrik_2: 'Pelatihan hanya diikuti segelintir guru tanpa berbagi praktik ke rekan sejawat.',
      rubrik_3: 'Kombel sekolah rutin berjalan tiap bulan dan mayoritas guru mengikuti pengembangan diri.',
      rubrik_4: 'Budaya belajar guru kuat, ada berbagi praktik baik terdokumentasi dan peningkatan kinerja nyata.',
      bukti_wajib: 'Jadwal & notulensi Kombel, sertifikat diklat/KKG/PMM.',
      map_snp: 'PTK', map_rapor: 'D.2', map_banpdm: 'BTR.5', bobot: 1, urutan: 14
    },
    {
      id: 'SNP-5-3', standar_utama: 'SNP', kode: 'SNP.5.3', kelompok: '5. Standar PTK',
      judul: 'Kedisiplinan, etika profesi & keteladanan PTK',
      deskripsi: 'Tingkat kehadiran PTK, budaya tepat waktu, serta penerapan kode etik guru dan perlindungan anak.',
      rubrik_1: 'Kehadiran dan ketepatan waktu masih rendah; belum ada tata tertib/kode etik tertulis.',
      rubrik_2: 'Tata tertib ada tetapi pembinaan dan pemantauan kehadiran belum konsisten.',
      rubrik_3: 'Kehadiran tinggi (>90%), kode etik disosialisasikan dan diterapkan secara konsisten.',
      rubrik_4: 'Keteladanan PTK sangat baik (>95% hadir), menjadi teladan disiplin & ramah anak.',
      bukti_wajib: 'Rekap presensi bulanan PTK, dokumen kode etik & pakta integritas.',
      map_snp: 'PTK', map_rapor: 'D.4', map_banpdm: 'BTR.1, BTR.12', bobot: 1, urutan: 15
    },
    {
      id: 'SNP-6-1', standar_utama: 'SNP', kode: 'SNP.6.1', kelompok: '6. Standar Sarana & Prasarana',
      judul: 'Kelayakan ruang kelas, sanitasi, air bersih, dan keselamatan',
      deskripsi: 'Kondisi fisik bangunan aman, pencahayaan/ventilasi memadai, toilet terpisah bersih, dan jalur evakuasi tersedia.',
      rubrik_1: 'Banyak ruang rusak sedang/berat atau sanitasi tidak layak pakai.',
      rubrik_2: 'Ruang layak secara umum namun ventilasi, sanitasi, atau keamanan perlu perbaikan.',
      rubrik_3: 'Seluruh ruang belajar & sanitasi aman, bersih, layak pakai, dan terawat rutin.',
      rubrik_4: 'Lingkungan fisik sangat prima, ramah difabel, sehat, dilengkapi titik kumpul/APAR.',
      bukti_wajib: 'Data Dapodik sarpras, foto kondisi ruang/toilet, daftar periksa keamanan.',
      map_snp: 'Sarpras', map_rapor: 'D.4', map_banpdm: 'BTR.12', bobot: 1, urutan: 16
    },
    {
      id: 'SNP-6-2', standar_utama: 'SNP', kode: 'SNP.6.2', kelompok: '6. Standar Sarana & Prasarana',
      judul: 'Ketersediaan perpustakaan, buku teks, dan media belajar',
      deskripsi: 'Kecukupan buku pelajaran utama, buku bacaan literasi, alat peraga, dan ruang baca yang dimanfaatkan aktif.',
      rubrik_1: 'Rasio buku kurang memadai dan belum ada sudut baca/perpustakaan aktif.',
      rubrik_2: 'Buku tersedia sebagian tetapi pemanfaatan perpustakaan/pojok baca belum rutin.',
      rubrik_3: 'Buku teks mencukupi rasio 1:1 dan perpustakaan/pojok baca aktif digunakan siswa.',
      rubrik_4: 'Koleksi kaya mutakhir, kunjungan tinggi, alat peraga lengkap dan terintegrasi di kelas.',
      bukti_wajib: 'Inventaris buku/alat peraga (KIB/KIR), jurnal kunjungan perpustakaan.',
      map_snp: 'Sarpras', map_rapor: 'A.1, E.2', map_banpdm: 'BTR.9', bobot: 1, urutan: 17
    },
    {
      id: 'SNP-6-3', standar_utama: 'SNP', kode: 'SNP.6.3', kelompok: '6. Standar Sarana & Prasarana',
      judul: 'Dukungan perangkat TIK, internet, dan pemeliharaan aset',
      deskripsi: 'Ketersediaan perangkat belajar digital, akses internet stabil, serta pencatatan & pemeliharaan inventaris aset.',
      rubrik_1: 'Tidak ada perangkat TIK pembelajaran atau inventaris aset belum tercatat.',
      rubrik_2: 'Perangkat terbatas dan pemeliharaan belum terjadwal.',
      rubrik_3: 'Perangkat TIK/internet mendukung pembelajaran & administrasi; buku induk aset tertib.',
      rubrik_4: 'Ekosistem digital optimal untuk ANBK, belajar interaktif, serta pemeliharaan terjadwal.',
      bukti_wajib: 'Buku induk inventaris/KIR, rekap kondisi perangkat TIK & jadwal perawatan.',
      map_snp: 'Sarpras', map_rapor: 'E.3', map_banpdm: 'BTR.9', bobot: 1, urutan: 18
    },
    {
      id: 'SNP-7-1', standar_utama: 'SNP', kode: 'SNP.7.1', kelompok: '7. Standar Pengelolaan',
      judul: 'Visi, misi, RKJM, dan RKT berbasis data (PBD)',
      deskripsi: 'Sekolah menetapkan arah pengembangan yang selaras dan menyusun perencanaan tahunan/4-tahunan berbasis data mutu.',
      rubrik_1: 'Belum memiliki dokumen RKJM/RKT terkini atau visi misi belum disosialisasikan.',
      rubrik_2: 'RKJM/RKT tersedia tetapi belum merujuk hasil Rapor Pendidikan/EDS.',
      rubrik_3: 'Visi-misi disosialisasikan; RKJM dan RKT disusun partisipatif berbasis data EDS/Rapor.',
      rubrik_4: 'Perencanaan berbasis data dievaluasi tiap triwulan dan menjadi kompas seluruh program.',
      bukti_wajib: 'Dokumen Visi-Misi, RKJM, RKT/PBD disahkan & notulensi penyusunan.',
      map_snp: 'Pengelolaan', map_rapor: 'D.3, E.5', map_banpdm: 'BTR.6, BTR.7', bobot: 1, urutan: 19
    },
    {
      id: 'SNP-7-2', standar_utama: 'SNP', kode: 'SNP.7.2', kelompok: '7. Standar Pengelolaan',
      judul: 'Tata kelola kemitraan, komite sekolah, dan orang tua',
      deskripsi: 'Pelibatan aktif orang tua/wali, komite, dunia usaha/masyarakat, dan instansi sekitar dalam peningkatan mutu.',
      rubrik_1: 'Komite tidak aktif dan komunikasi sekolah-orang tua hanya terjadi bila ada masalah.',
      rubrik_2: 'Ada komunikasi sesekali tetapi belum terprogram dan terdokumentasi.',
      rubrik_3: 'Rapat komite & pertemuan orang tua rutin; aspirasi ditindaklanjuti secara terbuka.',
      rubrik_4: 'Kemitraan aktif bersama komite/masyarakat/puskesmas/du-di berdampak nyata pada mutu.',
      bukti_wajib: 'SK Komite, undangan & notulensi rapat, MoU/dokumentasi kemitraan.',
      map_snp: 'Pengelolaan', map_rapor: 'E.1', map_banpdm: 'BTR.8', bobot: 1, urutan: 20
    },
    {
      id: 'SNP-7-3', standar_utama: 'SNP', kode: 'SNP.7.3', kelompok: '7. Standar Pengelolaan',
      judul: 'Keterbukaan informasi, kebijakan anti-kekerasan & inklusi',
      deskripsi: 'Sekolah memiliki SOP/TPPK pencegahan perundungan, kekerasan, toleransi, serta layanan pengaduan warga sekolah.',
      rubrik_1: 'Belum ada SOP keamanan sekolah, TPPK, maupun mekanisme pelaporan aman.',
      rubrik_2: 'SK TPPK sudah dibentuk namun belum berjalan atau belum disosialisasikan.',
      rubrik_3: 'SK TPPK aktif, SOP disosialisasikan, dan saluran pengaduan ramah anak tersedia.',
      rubrik_4: 'Budaya sekolah aman, setara, toleran, dan inklusif berjalan efektif tanpa kasus terabaikan.',
      bukti_wajib: 'SK TPPK, SOP penanganan kekerasan, dokumentasi sosialisasi & kotak pengaduan.',
      map_snp: 'Pengelolaan', map_rapor: 'D.4, D.6, D.8, D.10, E.5', map_banpdm: 'BTR.12, BTR.13, BTR.14', bobot: 1, urutan: 21
    },
    {
      id: 'SNP-8-1', standar_utama: 'SNP', kode: 'SNP.8.1', kelompok: '8. Standar Pembiayaan',
      judul: 'Keselarasan RKAS/BOSP dengan prioritas peningkatan mutu (PBD)',
      deskripsi: 'Alokasi anggaran BOSP dan sumber dana lainnya diarahkan untuk menutup akar masalah prioritas EDS/Rapor.',
      rubrik_1: 'RKAS belum disusun sesuai kebutuhan mutu atau tidak selaras dengan RKT.',
      rubrik_2: 'RKAS disusun rutin tetapi porsi kegiatan peningkatan mutu/pembelajaran masih kecil.',
      rubrik_3: 'RKAS selaras dengan RKT dan menganggarkan prioritas literasi, numerasi, dan kompetensi guru.',
      rubrik_4: 'Anggaran teroptimalkan secara strategis, berdampak terukur pada kenaikan indikator rapor.',
      bukti_wajib: 'Dokumen RKAS disahkan Dinas/ARKAS & matriks keselarasan PBD-RKAS.',
      map_snp: 'Pembiayaan', map_rapor: 'E.2', map_banpdm: 'BTR.7, BTR.9', bobot: 1, urutan: 22
    },
    {
      id: 'SNP-8-2', standar_utama: 'SNP', kode: 'SNP.8.2', kelompok: '8. Standar Pembiayaan',
      judul: 'Tertib penatausahaan keuangan, BKU, pajak & bukti SPJ',
      deskripsi: 'Seluruh transaksi dicatat tepat waktu dalam BKU, bukti kuitansi/nota lengkap, dan pelaporan pajak patuh.',
      rubrik_1: 'Catatan kas tidak rapi, bukti SPJ sering tidak lengkap atau terlambat.',
      rubrik_2: 'BKU ada tetapi pengarsipan bukti dan penyetoran pajak masih sering tertunda.',
      rubrik_3: 'BKU, SPJ, amprah, kuitansi, dan pajak lengkap, tertib, dan sesuai juknis BOSP.',
      rubrik_4: 'Pembukuan akurat real-time, lolos audit tanpa temuan, dan arsip digital terindeks rapi.',
      bukti_wajib: 'BKU bulanan, arsip SPJ/kwitansi, bukti setor pajak & laporan realisasi.',
      map_snp: 'Pembiayaan', map_rapor: 'E.2', map_banpdm: 'BTR.7', bobot: 1, urutan: 23
    },
    {
      id: 'SNP-8-3', standar_utama: 'SNP', kode: 'SNP.8.3', kelompok: '8. Standar Pembiayaan',
      judul: 'Transparansi dan akuntabilitas laporan keuangan kepada publik',
      deskripsi: 'Sekolah mempublikasikan ringkasan RKAS dan realisasi anggaran BOSP di papan informasi/laman resmi sekolah.',
      rubrik_1: 'Laporan penggunaan dana tidak pernah dibuka kepada warga sekolah/komite.',
      rubrik_2: 'Laporan hanya disampaikan lisan atau tidak ditempel secara berkala.',
      rubrik_3: 'Rekap RKAS & realisasi diumumkan tiap tahap di papan pengumuman dan rapat komite.',
      rubrik_4: 'Transparansi penuh cetak & digital disertai ruang umpan balik masyarakat.',
      bukti_wajib: 'Foto papan transparansi BOSP, berita acara LPJ kepada komite/orang tua.',
      map_snp: 'Pembiayaan', map_rapor: 'E.1, E.2', map_banpdm: 'BTR.7, BTR.8', bobot: 1, urutan: 24
    },

    // =====================================================================
    // B. RAPOR PENDIDIKAN / PBD — 14 Indikator Prioritas & Pendukung
    // =====================================================================
    {
      id: 'RP-A1', standar_utama: 'RAPOR', kode: 'A.1', kelompok: 'Mutu Hasil Belajar',
      judul: 'Kemampuan Literasi Peserta Didik',
      deskripsi: 'Persentase peserta didik yang mampu memahami, menggunakan, mengevaluasi, dan merefleksikan beragam teks (dari Rapor Pendidikan).',
      rubrik_1: 'Kurang (<40% mencapai kompetensi minimum).',
      rubrik_2: 'Sedang (40%–70% mencapai kompetensi minimum).',
      rubrik_3: 'Baik (70%–85% mencapai kompetensi minimum).',
      rubrik_4: 'Sangat Baik (>85% mencapai kompetensi minimum).',
      bukti_wajib: 'Unduhan Excel/PDF Rapor Pendidikan indikator A.1 & analisis ANBK.',
      map_snp: 'SNP.1.1, SNP.2.2, SNP.4.2, SNP.6.2', map_rapor: 'A.1', map_banpdm: 'BTR.2, BTR.10', bobot: 2, urutan: 25
    },
    {
      id: 'RP-A2', standar_utama: 'RAPOR', kode: 'A.2', kelompok: 'Mutu Hasil Belajar',
      judul: 'Kemampuan Numerasi Peserta Didik',
      deskripsi: 'Persentase peserta didik yang mampu berpikir menggunakan konsep, prosedur, fakta, dan alat matematika dalam masalah sehari-hari.',
      rubrik_1: 'Kurang (<40% mencapai kompetensi minimum).',
      rubrik_2: 'Sedang (40%–70% mencapai kompetensi minimum).',
      rubrik_3: 'Baik (70%–85% mencapai kompetensi minimum).',
      rubrik_4: 'Sangat Baik (>85% mencapai kompetensi minimum).',
      bukti_wajib: 'Unduhan Excel/PDF Rapor Pendidikan indikator A.2 & analisis ANBK.',
      map_snp: 'SNP.1.1, SNP.2.2, SNP.4.2', map_rapor: 'A.2', map_banpdm: 'BTR.2, BTR.10', bobot: 2, urutan: 26
    },
    {
      id: 'RP-A3', standar_utama: 'RAPOR', kode: 'A.3', kelompok: 'Mutu Hasil Belajar',
      judul: 'Karakter Peserta Didik',
      deskripsi: 'Tingkat kebiasaan penerapan nilai Profil Pelajar Pancasila (beriman, gotong royong, kreatif, bernalar kritis, kebinekaan, mandiri).',
      rubrik_1: 'Kurang: pembudayaan nilai karakter belum terlihat konsisten.',
      rubrik_2: 'Sedang: nilai karakter berkembang sebagian dan masih perlu pembiasaan.',
      rubrik_3: 'Baik: karakter siswa berkembang konsisten di sebagian besar aspek.',
      rubrik_4: 'Sangat Baik: budaya karakter kuat dan menjadi identitas sekolah.',
      bukti_wajib: 'Laporan Rapor Pendidikan indikator A.3 & dokumentasi pembiasaan/P5.',
      map_snp: 'SNP.1.1, SNP.1.2, SNP.1.3', map_rapor: 'A.3', map_banpdm: 'BTR.10, BTR.11', bobot: 2, urutan: 27
    },
    {
      id: 'RP-D1', standar_utama: 'RAPOR', kode: 'D.1', kelompok: 'Kualitas Pembelajaran',
      judul: 'Kualitas Pembelajaran',
      deskripsi: 'Manajemen kelas, dukungan psikologis, dan metode pembelajaran aktif-interaktif yang dirasakan peserta didik.',
      rubrik_1: 'Kurang: manajemen kelas & metode ajar kurang mendukung pemahaman.',
      rubrik_2: 'Sedang: suasana belajar cukup kondusif namun belum interaktif merata.',
      rubrik_3: 'Baik: pembelajaran terstruktur, interaktif, dan mendukung psikologis siswa.',
      rubrik_4: 'Sangat Baik: pembelajaran adaptif, mendalam, dan memicu nalar kritis.',
      bukti_wajib: 'Rapor Pendidikan D.1, hasil observasi kelas & survei umpan balik siswa.',
      map_snp: 'SNP.3.1, SNP.3.2, SNP.4.1', map_rapor: 'D.1', map_banpdm: 'BTR.1, BTR.2, BTR.3', bobot: 2, urutan: 28
    },
    {
      id: 'RP-D2', standar_utama: 'RAPOR', kode: 'D.2', kelompok: 'Kualitas Pembelajaran',
      judul: 'Refleksi dan Perbaikan Pembelajaran oleh Guru',
      deskripsi: 'Tingkat keaktifan guru melakukan refleksi, belajar tentang pengajaran, dan menerapkan inovasi praktik di kelas.',
      rubrik_1: 'Kurang: refleksi & diskusi perbaikan pembelajaran jarang dilakukan.',
      rubrik_2: 'Sedang: refleksi mulai berjalan tetapi belum konsisten di semua guru.',
      rubrik_3: 'Baik: guru aktif refleksi di Kombel dan mencoba strategi ajar baru.',
      rubrik_4: 'Sangat Baik: budaya inovasi, observasi rekan sejawat, dan perbaikan berkelanjutan.',
      bukti_wajib: 'Rapor Pendidikan D.2, catatan Kombel & jurnal refleksi guru.',
      map_snp: 'SNP.3.1, SNP.3.3, SNP.5.2', map_rapor: 'D.2', map_banpdm: 'BTR.5', bobot: 1.5, urutan: 29
    },
    {
      id: 'RP-D3', standar_utama: 'RAPOR', kode: 'D.3', kelompok: 'Kepemimpinan & Manajemen',
      judul: 'Kepemimpinan Instruksional',
      deskripsi: 'Peran kepala sekolah dalam merumuskan visi-misi mutu, mengelola kurikulum, dan mendukung perbaikan pembelajaran guru.',
      rubrik_1: 'Kurang: kepemimpinan masih dominan administratif semata.',
      rubrik_2: 'Sedang: arahan mutu sudah ada tetapi pendampingan guru belum terencana.',
      rubrik_3: 'Baik: kepala sekolah rutin mendampingi kurikulum, supervisi, dan Kombel.',
      rubrik_4: 'Sangat Baik: kepemimpinan visioner berbasis data yang berdampak ke hasil siswa.',
      bukti_wajib: 'Rapor Pendidikan D.3, program kerja Kepsek & rekap supervisi.',
      map_snp: 'SNP.2.1, SNP.3.3, SNP.5.1, SNP.7.1', map_rapor: 'D.3', map_banpdm: 'BTR.5, BTR.6', bobot: 1.5, urutan: 30
    },
    {
      id: 'RP-D4', standar_utama: 'RAPOR', kode: 'D.4', kelompok: 'Iklim Satuan Pendidikan',
      judul: 'Iklim Keamanan Satuan Pendidikan',
      deskripsi: 'Rasa aman fisik dan psikologis di sekolah: pencegahan perundungan, hukuman fisik, kekerasan seksual, dan narkoba.',
      rubrik_1: 'Kurang: kasus/risiko kekerasan tinggi dan pencegahan belum efektif.',
      rubrik_2: 'Sedang: kebijakan ada namun pemahaman dan pencegahan belum merata.',
      rubrik_3: 'Baik: warga sekolah merasa aman dan SOP pencegahan berjalan baik.',
      rubrik_4: 'Sangat Baik: lingkungan sekolah aman, nyaman, proaktif dan ramah anak.',
      bukti_wajib: 'Rapor Pendidikan D.4, SK TPPK, SOP & laporan kegiatan pencegahan.',
      map_snp: 'SNP.3.2, SNP.5.3, SNP.6.1, SNP.7.3', map_rapor: 'D.4', map_banpdm: 'BTR.12, BTR.13', bobot: 2, urutan: 31
    },
    {
      id: 'RP-D6', standar_utama: 'RAPOR', kode: 'D.6', kelompok: 'Iklim Satuan Pendidikan',
      judul: 'Iklim Kesetaraan Gender',
      deskripsi: 'Dukungan sekolah terhadap hak, kesempatan belajar, kepemimpinan, dan partisipasi setara antara siswa laki-laki dan perempuan.',
      rubrik_1: 'Kurang: masih ditemukan stereotip atau perlakuan tidak setara.',
      rubrik_2: 'Sedang: kesadaran sudah ada namun belum terintegrasi dalam kegiatan.',
      rubrik_3: 'Baik: kesempatan partisipasi dan peran setara dijaga konsisten.',
      rubrik_4: 'Sangat Baik: kesetaraan gender membudaya kuat di kurikulum dan tata kelola.',
      bukti_wajib: 'Rapor Pendidikan D.6, tata tertib & dokumentasi kegiatan setara.',
      map_snp: 'SNP.7.3', map_rapor: 'D.6', map_banpdm: 'BTR.14', bobot: 1, urutan: 32
    },
    {
      id: 'RP-D8', standar_utama: 'RAPOR', kode: 'D.8', kelompok: 'Iklim Satuan Pendidikan',
      judul: 'Iklim Kebinekaan',
      deskripsi: 'Toleransi agama dan budaya, kesetaraan warga sekolah, dan komitmen kebangsaan di lingkungan satuan pendidikan.',
      rubrik_1: 'Kurang: risiko intoleransi atau kurangnya penghormatan keberagaman.',
      rubrik_2: 'Sedang: toleransi berjalan umum namun belum dikuatkan lewat program.',
      rubrik_3: 'Baik: sekolah menghargai keragaman budaya, agama, dan memperkuat kebangsaan.',
      rubrik_4: 'Sangat Baik: budaya kebinekaan menjadi teladan dan dipraktikkan setiap hari.',
      bukti_wajib: 'Rapor Pendidikan D.8, dokumentasi kegiatan kebangsaan & keberagaman.',
      map_snp: 'SNP.7.3', map_rapor: 'D.8', map_banpdm: 'BTR.11, BTR.14', bobot: 2, urutan: 33
    },
    {
      id: 'RP-D10', standar_utama: 'RAPOR', kode: 'D.10', kelompok: 'Iklim Satuan Pendidikan',
      judul: 'Iklim Inklusivitas',
      deskripsi: 'Layanan dan sikap penerimaan terhadap peserta didik penyandang disabilitas dan cerdas istimewa/bakat istimewa.',
      rubrik_1: 'Kurang: belum ada layanan dan kesiapan warga sekolah bagi siswa beragam.',
      rubrik_2: 'Sedang: penerimaan cukup baik namun dukungan fasilitas/strategi terbatas.',
      rubrik_3: 'Baik: guru menerapkan penyesuaian belajar dan lingkungan ramah keberagaman.',
      rubrik_4: 'Sangat Baik: layanan inklusi menyeluruh dengan fasilitas & jejaring rujukan.',
      bukti_wajib: 'Rapor Pendidikan D.10, daftar akomodasi belajar & foto aksesibilitas.',
      map_snp: 'SNP.2.3, SNP.7.3', map_rapor: 'D.10', map_banpdm: 'BTR.14', bobot: 1, urutan: 34
    },
    {
      id: 'RP-E1', standar_utama: 'RAPOR', kode: 'E.1', kelompok: 'Pengelolaan & Partisipasi',
      judul: 'Partisipasi Warga Sekolah',
      deskripsi: 'Keterlibatan aktif orang tua, peserta didik, dan komite dalam perencanaan serta pelaksanaan program sekolah.',
      rubrik_1: 'Kurang: keterlibatan orang tua/siswa sangat minim.',
      rubrik_2: 'Sedang: pelibatan terbatas pada kegiatan seremonial/pengambilan rapor.',
      rubrik_3: 'Baik: orang tua dan siswa aktif berdiskusi dan mendukung kegiatan mutu.',
      rubrik_4: 'Sangat Baik: partisipasi kolaboratif erat dan berkelanjutan.',
      bukti_wajib: 'Rapor Pendidikan E.1, daftar hadir rapat komite/wali & forum siswa.',
      map_snp: 'SNP.4.3, SNP.7.2, SNP.8.3', map_rapor: 'E.1', map_banpdm: 'BTR.8', bobot: 1, urutan: 35
    },
    {
      id: 'RP-E2', standar_utama: 'RAPOR', kode: 'E.2', kelompok: 'Pengelolaan & Partisipasi',
      judul: 'Proporsi Pemanfaatan Sumber Daya Sekolah untuk Peningkatan Mutu',
      deskripsi: 'Pemanfaatan anggaran sekolah (BOSP) untuk buku, pembelajaran, dan peningkatan kompetensi pendidik.',
      rubrik_1: 'Kurang: porsi anggaran untuk peningkatan mutu masih sangat rendah.',
      rubrik_2: 'Sedang: belanja mutu mulai ada namun belum terarah pada akar masalah.',
      rubrik_3: 'Baik: alokasi anggaran selaras dengan prioritas peningkatan mutu PBD.',
      rubrik_4: 'Sangat Baik: penggunaan dana sangat efektif, akuntabel, dan berdampak tinggi.',
      bukti_wajib: 'Rapor Pendidikan E.2 & rekap RKAS/realisasi BOSP per komponen.',
      map_snp: 'SNP.6.2, SNP.8.1, SNP.8.2', map_rapor: 'E.2', map_banpdm: 'BTR.7, BTR.9', bobot: 1, urutan: 36
    },
    {
      id: 'RP-E3', standar_utama: 'RAPOR', kode: 'E.3', kelompok: 'Pengelolaan & Partisipasi',
      judul: 'Pemanfaatan TIK untuk Pengelolaan Anggaran & Pembelajaran',
      deskripsi: 'Adopsi platform digital (ARKAS, SIPLah, PMM, Rapor Pendidikan, media digital kelas) untuk efisiensi dan mutu.',
      rubrik_1: 'Kurang: pengelolaan dan pembelajaran masih mayoritas manual.',
      rubrik_2: 'Sedang: TIK dipakai terbatas pada pelaporan wajib saja.',
      rubrik_3: 'Baik: TIK aktif dipakai dalam perencanaan, SIPLah, dan media ajar.',
      rubrik_4: 'Sangat Baik: ekosistem digital terintegrasi, aman, dan produktif.',
      bukti_wajib: 'Rapor Pendidikan E.3, bukti transaksi ARKAS/SIPLah & akun belajar.id.',
      map_snp: 'SNP.6.3', map_rapor: 'E.3', map_banpdm: 'BTR.9', bobot: 1, urutan: 37
    },
    {
      id: 'RP-E5', standar_utama: 'RAPOR', kode: 'E.5', kelompok: 'Pengelolaan & Partisipasi',
      judul: 'Program dan Kebijakan Satuan Pendidikan (Pencegahan Kekerasan & Karakter)',
      deskripsi: 'Ketersediaan dan efektivitas program pencegahan perundungan, kekerasan seksual, intoleransi, dan penyalahgunaan zat.',
      rubrik_1: 'Kurang: program/kebijakan tertulis belum lengkap.',
      rubrik_2: 'Sedang: kebijakan ada namun implementasi & sosialisasi lemah.',
      rubrik_3: 'Baik: program kebijakan jelas, disosialisasikan, dan berjalan rutin.',
      rubrik_4: 'Sangat Baik: kebijakan menyeluruh, dievaluasi rutin, dan dirasakan dampaknya.',
      bukti_wajib: 'Rapor Pendidikan E.5, dokumen kebijakan & laporan sosialisasi.',
      map_snp: 'SNP.2.1, SNP.7.1, SNP.7.3', map_rapor: 'E.5', map_banpdm: 'BTR.12, BTR.13', bobot: 1, urutan: 38
    },

    // =====================================================================
    // C. BAN-PDM 2024 (Kepmendikbudristek 246/O/2024) — 14 Butir Utama
    // =====================================================================
    {
      id: 'BP-01', standar_utama: 'BANPDM', kode: 'BTR.1', kelompok: 'Komp. 1: Kinerja Pendidik',
      judul: 'Pendidik menyediakan dukungan sosial emosional bagi peserta didik',
      deskripsi: 'Guru menciptakan interaksi positif, menghargai pendapat, membangun rasa percaya diri, dan membantu siswa mengelola emosi.',
      rubrik_1: 'Kurang: interaksi guru kaku, sering mengabaikan kondisi emosional siswa.',
      rubrik_2: 'Cukup: dukungan sosial emosional hanya terjadi pada sebagian guru/situasi.',
      rubrik_3: 'Baik: guru konsisten memberi perhatian, empati, dan umpan balik positif.',
      rubrik_4: 'Sangat Baik: budaya kelas hangat, saling menghargai, dan inklusif menyeluruh.',
      bukti_wajib: 'Dokumentasi interaksi kelas, jurnal bimbingan/catatan wali kelas, kesepakatan kelas.',
      map_snp: 'SNP.3.2, SNP.5.3', map_rapor: 'D.1, D.4', map_banpdm: 'BTR.1', bobot: 1, urutan: 39
    },
    {
      id: 'BP-02', standar_utama: 'BANPDM', kode: 'BTR.2', kelompok: 'Komp. 1: Kinerja Pendidik',
      judul: 'Pendidik mengelola kelas untuk menciptakan suasana belajar aman & nyaman',
      deskripsi: 'Kesepakatan kelas diterapkan konsisten tanpa kekerasan fisik/verbal, dan fokus belajar terjaga secara positif.',
      rubrik_1: 'Kurang: pengelolaan kelas tidak efektif dan masih ada teguran merendahkan.',
      rubrik_2: 'Cukup: aturan kelas ada tetapi penerapan disiplin positif belum konsisten.',
      rubrik_3: 'Baik: disiplin positif & kesepakatan kelas diterapkan konsisten dan efektif.',
      rubrik_4: 'Sangat Baik: siswa ikut menjaga suasana aman, tertib, dan saling mendukung.',
      bukti_wajib: 'Poster kesepakatan kelas, foto suasana belajar, laporan observasi supervisi.',
      map_snp: 'SNP.1.3, SNP.2.2, SNP.3.1', map_rapor: 'D.1, D.4', map_banpdm: 'BTR.2', bobot: 1, urutan: 40
    },
    {
      id: 'BP-03', standar_utama: 'BANPDM', kode: 'BTR.3', kelompok: 'Komp. 1: Kinerja Pendidik',
      judul: 'Pendidik mengelola proses pembelajaran secara efektif dan bermakna',
      deskripsi: 'Pembelajaran terstruktur, kontekstual, melibatkan siswa aktif dalam diskusi/eksperimen, dan menggunakan ragam sumber belajar.',
      rubrik_1: 'Kurang: tujuan tidak jelas, metode monoton, dan waktu tidak terkelola.',
      rubrik_2: 'Cukup: alur mengajar sesuai rencana namun masih minim aktivitas bermakna.',
      rubrik_3: 'Baik: metode beragam, kontekstual, dan memfasilitasi keterlibatan aktif.',
      rubrik_4: 'Sangat Baik: pembelajaran terdiferensiasi, menantang, dan melatih berpikir tingkat tinggi.',
      bukti_wajib: 'Modul ajar/RPP, LKPD kontekstual, hasil karya siswa & dokumentasi praktik.',
      map_snp: 'SNP.1.3, SNP.3.2', map_rapor: 'A.1, A.2, D.1', map_banpdm: 'BTR.3', bobot: 1, urutan: 41
    },
    {
      id: 'BP-04', standar_utama: 'BANPDM', kode: 'BTR.4', kelompok: 'Komp. 1: Kinerja Pendidik',
      judul: 'Pendidik memfasilitasi pembelajaran yang efektif untuk membangun kompetensi & karakter',
      deskripsi: 'Integrasi penguatan keimanan, nalar kritis, akhlak, dan asesmen autentik berumpan balik konstruktif dalam pembelajaran.',
      rubrik_1: 'Kurang: asesmen tidak terhubung tujuan dan tidak menumbuhkan karakter.',
      rubrik_2: 'Cukup: nilai karakter & asesmen ada namun umpan balik kurang mendalam.',
      rubrik_3: 'Baik: pembelajaran menguatkan karakter sekaligus asesmen formatif yang jelas.',
      rubrik_4: 'Sangat Baik: umpan balik mendorong refleksi diri dan kemajuan nyata tiap siswa.',
      bukti_wajib: 'Rubrik asesmen, sampel hasil kerja siswa berumpan balik, dokumentasi P5.',
      map_snp: 'SNP.4.1, SNP.4.2, SNP.4.3', map_rapor: 'A.3, D.1', map_banpdm: 'BTR.4', bobot: 1, urutan: 42
    },
    {
      id: 'BP-05', standar_utama: 'BANPDM', kode: 'BTR.5', kelompok: 'Komp. 2: Kepemimpinan Kepsek',
      judul: 'Kepala satuan pendidikan menerapkan budaya refleksi untuk perbaikan pembelajaran',
      deskripsi: 'Refleksi berkala, evaluasi kinerja guru, pengembangan kompetensi berkelanjutan, dan pengelolaan Kombel yang efektif.',
      rubrik_1: 'Kurang: tidak ada kegiatan refleksi atau pembinaan profesional guru.',
      rubrik_2: 'Cukup: refleksi dilakukan tidak terjadwal tanpa rencana tindak lanjut.',
      rubrik_3: 'Baik: supervisi & Kombel terjadwal rutin menghasilkan perbaikan praktik ajar.',
      rubrik_4: 'Sangat Baik: budaya belajar guru mapan dan berdampak ke peningkatan hasil belajar.',
      bukti_wajib: 'Program supervisi, jadwal & notulensi Kombel, rekap sertifikat diklat PTK.',
      map_snp: 'SNP.2.1, SNP.3.3, SNP.5.1, SNP.5.2', map_rapor: 'D.2, D.3', map_banpdm: 'BTR.5', bobot: 1, urutan: 43
    },
    {
      id: 'BP-06', standar_utama: 'BANPDM', kode: 'BTR.6', kelompok: 'Komp. 2: Kepemimpinan Kepsek',
      judul: 'Kepala satuan pendidikan menghadirkan layanan belajar yang partisipatif dan kolaboratif',
      deskripsi: 'Visi misi jelas dikomunikasikan, tim solid, kepemimpinan kolaboratif melibatkan guru & warga sekolah mencapai visi.',
      rubrik_1: 'Kurang: visi-misi hanya slogan tanpa keterlibatan warga sekolah.',
      rubrik_2: 'Cukup: visi-misi ada tetapi belum menjadi acuan pengambilan keputusan rutin.',
      rubrik_3: 'Baik: warga sekolah memahami visi dan terlibat aktif dalam perencanaan program.',
      rubrik_4: 'Sangat Baik: kolaborasi sangat kuat, inovasi berkelanjutan, dan capaian terukur.',
      bukti_wajib: 'Dokumen Visi-Misi, berita acara rapat kerja, evaluasi program semester.',
      map_snp: 'SNP.3.3, SNP.7.1', map_rapor: 'D.3', map_banpdm: 'BTR.6', bobot: 1, urutan: 44
    },
    {
      id: 'BP-07', standar_utama: 'BANPDM', kode: 'BTR.7', kelompok: 'Komp. 2: Kepemimpinan Kepsek',
      judul: 'Kepala satuan pendidikan memastikan pengelolaan anggaran dilakukan sesuai perencanaan & transparan',
      deskripsi: 'RKAS disusun berbasis evaluasi/refleksi (EDS/PBD), dibelanjakan sesuai rencana, dilaporkan tepat waktu dan terbuka.',
      rubrik_1: 'Kurang: perencanaan & laporan anggaran tidak sinkron dan tertutup.',
      rubrik_2: 'Cukup: administrasi berjalan namun belum berbasis data mutu atau minim publikasi.',
      rubrik_3: 'Baik: RKAS berbasis PBD, realisasi tertib, dan dipublikasikan ke warga sekolah.',
      rubrik_4: 'Sangat Baik: tata kelola keuangan transparan, efisien, tanpa temuan audit.',
      bukti_wajib: 'RKAS/ARKAS, BKU, laporan realisasi BOSP, foto papan transparansi.',
      map_snp: 'SNP.2.1, SNP.7.1, SNP.8.1, SNP.8.2, SNP.8.3', map_rapor: 'E.2', map_banpdm: 'BTR.7', bobot: 1, urutan: 45
    },
    {
      id: 'BP-08', standar_utama: 'BANPDM', kode: 'BTR.8', kelompok: 'Komp. 2: Kepemimpinan Kepsek',
      judul: 'Kepala satuan pendidikan memimpin pengelolaan sarana & prasarana sesuai kebutuhan pembelajaran',
      deskripsi: 'Analisis kebutuhan sarpras, pemanfaatan optimal ruang belajar/perpustakaan/TIK, dan pemeliharaan terjadwal.',
      rubrik_1: 'Kurang: banyak sarana tidak layak/tidak digunakan tanpa rencana perawatan.',
      rubrik_2: 'Cukup: pemanfaatan berjalan sebagian namun perawatan belum sistematis.',
      rubrik_3: 'Baik: sarpras dipelihara rutin, tercatat tertib, dan mendukung proses belajar.',
      rubrik_4: 'Sangat Baik: pengelolaan sarpras strategis, aman, inklusif, dan optimal.',
      bukti_wajib: 'Rencana perawatan sarpras, KIB/KIR, jadwal penggunaan ruang & dokumentasi.',
      map_snp: 'SNP.4.3, SNP.7.2, SNP.8.3', map_rapor: 'E.1', map_banpdm: 'BTR.8', bobot: 1, urutan: 46
    },
    {
      id: 'BP-09', standar_utama: 'BANPDM', kode: 'BTR.9', kelompok: 'Komp. 2: Kepemimpinan Kepsek',
      judul: 'Kepala satuan pendidikan mengembangkan kurikulum yang relevan dengan kebutuhan siswa & visi',
      deskripsi: 'Pengelolaan KSP, struktur kurikulum, asesmen sekolah, serta penyesuaian berkala berdasarkan hasil belajar dan aspirasi.',
      rubrik_1: 'Kurang: dokumen kurikulum belum lengkap atau tidak dijalankan.',
      rubrik_2: 'Cukup: KSP ada namun evaluasi dan penyesuaian tahunan belum terdokumentasi.',
      rubrik_3: 'Baik: KSP relevan, melibatkan guru/komite, dan ditinjau berkala.',
      rubrik_4: 'Sangat Baik: kurikulum inovatif kontekstual yang terbukti menaikkan capaian siswa.',
      bukti_wajib: 'Dokumen KSP terbaru, hasil evaluasi KSP, SK tim pengembang kurikulum.',
      map_snp: 'SNP.6.2, SNP.6.3, SNP.8.1', map_rapor: 'E.2, E.3', map_banpdm: 'BTR.9', bobot: 1, urutan: 47
    },
    {
      id: 'BP-10', standar_utama: 'BANPDM', kode: 'BTR.10', kelompok: 'Komp. 3: Iklim Lingkungan Belajar',
      judul: 'Sekolah memastikan terbangunnya iklim kebinekaan bagi peserta didik, pendidik & tendik',
      deskripsi: 'Sikap menghormati perbedaan agama, suku, budaya, kesetaraan gender, dan penghargaan hak asasi dalam kegiatan sekolah.',
      rubrik_1: 'Kurang: belum ada upaya terencana membangun sikap toleransi dan kesetaraan.',
      rubrik_2: 'Cukup: kegiatan ada sesekali namun belum menyentuh keseharian kelas.',
      rubrik_3: 'Baik: iklim menghargai perbedaan dan kesetaraan diterapkan konsisten.',
      rubrik_4: 'Sangat Baik: toleransi dan persatuan menjadi karakter kuat seluruh warga.',
      bukti_wajib: 'Program kebinekaan, dokumentasi peringatan hari besar & keragaman budaya.',
      map_snp: 'SNP.1.1', map_rapor: 'A.1, A.2, A.3', map_banpdm: 'BTR.10', bobot: 1, urutan: 48
    },
    {
      id: 'BP-11', standar_utama: 'BANPDM', kode: 'BTR.11', kelompok: 'Komp. 3: Iklim Lingkungan Belajar',
      judul: 'Sekolah menyediakan lingkungan belajar yang inklusif bagi keberagaman kebutuhan siswa',
      deskripsi: 'Kesiapan kebijakan, kurikulum, fasilitas, dan sikap warga dalam melayani peserta didik berkebutuhan khusus maupun beragam.',
      rubrik_1: 'Kurang: belum ada prosedur maupun adaptasi bagi siswa beragam.',
      rubrik_2: 'Cukup: penerimaan baik tetapi adaptasi pembelajaran dan sarana terbatas.',
      rubrik_3: 'Baik: tersedia strategi adaptif, koordinasi orang tua, dan lingkungan ramah.',
      rubrik_4: 'Sangat Baik: ekosistem inklusif mapan dengan dukungan ahli/puskesmas/mitra.',
      bukti_wajib: 'Kebijakan sekolah inklusi, catatan pendampingan siswa, foto aksesibilitas.',
      map_snp: 'SNP.1.1, SNP.1.2', map_rapor: 'A.3, D.8', map_banpdm: 'BTR.11', bobot: 1, urutan: 49
    },
    {
      id: 'BP-12', standar_utama: 'BANPDM', kode: 'BTR.12', kelompok: 'Komp. 3: Iklim Lingkungan Belajar',
      judul: 'Sekolah mewujudkan iklim lingkungan belajar aman secara psikis & fisik',
      deskripsi: 'Pencegahan & penanganan perundungan/kekerasan (TPPK aktif), ketiadaan hukuman fisik, serta mitigasi risiko lingkungan.',
      rubrik_1: 'Kurang: tidak ada TPPK/SOP dan terdapat kerawanan perundungan.',
      rubrik_2: 'Cukup: SK/kebijakan ada namun sosialisasi & tindak lanjut belum rutin.',
      rubrik_3: 'Baik: TPPK aktif, prosedur penanganan jelas, dan warga sekolah merasa aman.',
      rubrik_4: 'Sangat Baik: budaya anti-kekerasan kuat, mekanisme lapor cepat & terpercaya.',
      bukti_wajib: 'SK TPPK, SOP penanganan kekerasan, dokumentasi sosialisasi & jalur aduan.',
      map_snp: 'SNP.5.3, SNP.6.1, SNP.7.3', map_rapor: 'D.4, E.5', map_banpdm: 'BTR.12', bobot: 1, urutan: 50
    },
    {
      id: 'BP-13', standar_utama: 'BANPDM', kode: 'BTR.13', kelompok: 'Komp. 3: Iklim Lingkungan Belajar',
      judul: 'Sekolah memastikan keselamatan warga sekolah serta kesiapsiagaan bencana',
      deskripsi: 'Kondisi bangunan aman, P3K, sanitasi sehat, simulasi evakuasi/kebakaran, dan pengawasan lingkungan sekitar.',
      rubrik_1: 'Kurang: fasilitas keselamatan & P3K tidak tersedia/tidak layak.',
      rubrik_2: 'Cukup: kotak P3K tersedia tetapi belum ada jalur evakuasi/simulasi.',
      rubrik_3: 'Baik: bangunan aman, P3K aktif, jalur evakuasi & prosedur darurat tersedia.',
      rubrik_4: 'Sangat Baik: sekolah aman bencana tersertifikasi, simulasi rutin & UKS prima.',
      bukti_wajib: 'Foto jalur evakuasi/UKS/P3K, berita acara simulasi darurat & cek fisik.',
      map_snp: 'SNP.7.3', map_rapor: 'D.4, E.5', map_banpdm: 'BTR.13', bobot: 1, urutan: 51
    },
    {
      id: 'BP-14', standar_utama: 'BANPDM', kode: 'BTR.14', kelompok: 'Komp. 3: Iklim Lingkungan Belajar',
      judul: 'Sekolah menjamin lingkungan sehat, gizi, kesehatan fisik & mental warga',
      deskripsi: 'Program UKS, pembiasaan hidup bersih dan sehat (PHBS), kantin sehat, edukasi kesehatan mental, dan kerja sama puskesmas.',
      rubrik_1: 'Kurang: belum ada program UKS/PHBS dan sanitasi kurang terjaga.',
      rubrik_2: 'Cukup: kegiatan kebersihan berjalan tetapi edukasi kesehatan jarang.',
      rubrik_3: 'Baik: UKS aktif, PHBS dibiasakan, kerja sama rutin dengan puskesmas.',
      rubrik_4: 'Sangat Baik: sekolah sehat teladan dengan pembiasaan fisik & mental kuat.',
      bukti_wajib: 'Program kerja UKS, jadwal kerja bakti/PHBS, dokumentasi pemeriksaan puskesmas.',
      map_snp: 'SNP.2.3, SNP.7.3', map_rapor: 'D.6, D.8, D.10', map_banpdm: 'BTR.14', bobot: 1, urutan: 52
    }
  ];
