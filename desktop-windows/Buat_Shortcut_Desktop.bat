@echo off
title Buat Shortcut Desktop - EDS Sekolah Terpadu
set "TARGET=%~dp0Buka_EDS_Sekolah.bat"
set "WORKDIR=%~dp0"
set "SHORTCUT=%USERPROFILE%\Desktop\EDS Sekolah Terpadu.lnk"

powershell -NoProfile -ExecutionPolicy Bypass -Command "$ws=New-Object -ComObject WScript.Shell; $s=$ws.CreateShortcut('%SHORTCUT%'); $s.TargetPath='%TARGET%'; $s.WorkingDirectory='%WORKDIR%'; $s.Description='EDS Sekolah Terpadu (Online)'; $s.Save()"

echo.
echo Shortcut "EDS Sekolah Terpadu" berhasil dibuat di Desktop!
pause
