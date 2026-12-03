# Surat Binusa — Desktop App (Windows)

Aplikasi desktop Windows yang ringan untuk membuka
**https://surat.binusa.my.id/dashboard** — tampil penuh di dalam aplikasi
menggunakan Tauri + WebView (WebView2), tanpa title bar bawaan Windows 11.

Fitur:

- Title bar kustom ala Windows 11 (tanpa `decorations` bawaan)
- Tombol **Refresh** di sebelah tombol minimize / maximize / close
- Tombol minimize, maximize/restore, close dengan hover khas Windows
  (tutup = merah), ikon maximize ↔ restore berganti otomatis
- Double-click title bar = maximize/restore, drag = pindah window
- Tetap bisa **tiling / snap**: `Win + ←/→/↑`, drag ke tepi layar
- Installer Windows: **NSIS (`.exe`)** dan **MSI**

> Catatan: karena window-nya frameless, flyout *Snap Layouts* saat hover
> tombol maximize tidak muncul (itu hanya milik title bar bawaan Windows),
> tapi semua fungsi tiling & snap keyboard/mouse tetap bekerja normal.

## Struktur

```
src/                  Frontend lokal (tanpa bundler, ringan)
  index.html          Title bar kustom + <iframe> ke /dashboard
  styles.css          Styling Windows 11 (otomatis terang/gelap)
  main.js             Tombol window (Tauri API) + refresh + splash
src-tauri/
  src/main.rs         Backend minimal
  tauri.conf.json     Window frameless + bundle NSIS/MSI
  capabilities/       Izin minimize/maximize/close/listen
  icons/              Ikon aplikasi
.github/workflows/   Build installer otomatis di Windows
```

## Menjalankan saat development (di Windows)

Butuh: [Node.js 20+](https://nodejs.org/) + [Rust stable](https://rustup.rs/)
(dengan workload MSVC — installer Rust menyiapkannya otomatis).

```powershell
npm install
npm run dev
```

## Membangun installer Windows (di Windows)

```powershell
npm install
npm run build
```

Hasilnya ada di:

- `src-tauri\target\release\bundle\nsis\Surat Binusa_0.1.0_x64-setup.exe`
- `src-tauri\target\release\bundle\msi\Surat Binusa_0.1.0_x64_en-US.msi`

## Membangun lewat GitHub Actions (tanpa PC Windows)

1. Push repo ini ke GitHub.
2. Buka tab **Actions** → jalankan workflow **Build Windows installer**
   (atau push tag, mis. `git tag v0.1.0; git push origin v0.1.0`).
3. Unduh artifact `Surat-Binusa-Windows-NSIS` / `-MSI` — itu installer-nya.

## Preview cepat tanpa Tauri (browser biasa)

```powershell
npx serve -l 1420 src
```

lalu buka http://localhost:1420 — tombol minimize/maximize/close otomatis
disembunyikan di mode ini.
