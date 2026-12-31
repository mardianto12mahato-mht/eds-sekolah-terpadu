# EDS Sekolah Terpadu — Aplikasi PC Windows (Online)

Tersedia **2 cara** memakai EDS Sekolah Terpadu sebagai aplikasi Desktop Windows:

## Cara 1: Langsung Pakai Sekarang (Tanpa Install)
- Klik ganda `Buka_EDS_Sekolah.bat` → terbuka dalam jendela aplikasi PC tersendiri (Edge/Chrome App Mode) langsung terhubung ke server online.
- Klik ganda `Buat_Shortcut_Desktop.bat` untuk menaruh pintasan **EDS Sekolah Terpadu** di Desktop Windows.

## Cara 2: File `.exe` Installer & Portable (Otomatis via GitHub Actions)
Workflow `.github/workflows/build-windows-exe.yml` otomatis menghasilkan:
- `EDS Sekolah Terpadu Setup 1.0.5.exe` (Installer Windows)
- `EDS Sekolah Terpadu 1.0.5.exe` (Portable tanpa install)

Ambil berkasnya di tab **Actions** pada repo GitHub `eds-sekolah-terpadu` → pilih workflow **Build EDS Sekolah Windows EXE** yang berstatus hijau → bagian **Artifacts**.

> Karena aplikasi ini terhubung langsung ke versi online (`https://mardianto12mahato-mht.github.io/eds-sekolah-terpadu/`), setiap pembaruan aplikasi otomatis ikut berubah tanpa perlu install ulang `.exe`.
