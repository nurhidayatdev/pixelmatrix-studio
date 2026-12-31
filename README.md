# PixelMatrix Studio

Aplikasi web untuk mengontrol dan mendesain animasi panel LED matrix **iDotMatrix (`IDM-*`)** ukuran **16×16** langsung dari browser menggunakan **Web Bluetooth API**, lengkap dengan penyimpanan preset berbasis **Firebase Firestore** dan encoder **GIF89a** bawaan.

---

## Struktur Proyek

```text
pixelmatrix-studio/
├── index.html      # Aplikasi web utama (Beranda kontrol + Editor pixel + Web Bluetooth)
└── README.md       # Dokumentasi proyek
```

---

## Fitur Utama

### 1. Halaman Beranda (Kontrol Perangkat)
- **Header Banner Pixel-Art**: Banner matrix 16×5 dekoratif dengan logo dan favicon SVG senada.
- **Kontrol Perangkat (2 Kolom)**: Hubungkan/putuskan koneksi Bluetooth `IDM-*`, tombol **ON / OFF**, dan pengatur **Kecerahan**.
- **Daftar Preset dari Database**: Menampilkan seluruh preset dari **Firebase Firestore** dengan thumbnail preview pixel-art dari frame pertama, lengkap dengan tombol **Jalankan** (muat & kirim ke LED) dan **Edit** (buka langsung di editor).

### 2. Halaman Editor
- **Kanvas Interaktif 16×16**: Pensil (`B`), Hapus (`E`), Isi (`G`), Pipet (`I`), Garis (`L`), Kotak (`R`), Lingkar (`C`), Undo/Redo (`Ctrl+Z` / `Ctrl+Y`), serta pembersihan kanvas.
- **Antarmuka Ringkas & Tidak Penuh**: Opsi sekunder (**Opsi Preview**: *Onion Skin* & *Simulasi Cahaya*, **Transformasi Frame**, dan **Mini Preview LED**) dirapikan ke dalam dropdown dan panel lipat (`<details>`).
- **Timeline & Hold-Frame**: Play/Pause (`Space`), pengaturan FPS global, serta durasi *hold-frame* per frame (`ms`).
- **Generator Animasi & AI**: Teks berjalan (*scrolling text*), *Color Wave*, *Matrix Rain*, *Pulse*, *Fade Transition*, serta opsi integrasi Gemini API (menggunakan API key milik sendiri di `localStorage`).
- **Ekspor & Impor**: Download **GIF89a** (pure JS LZW + loop + *hold-frame*), **PNG**, **JSON** proyek, **Sprite Sheet PNG**, dan **ASCII Map**.
- **Responsif di HP**: Tampilan Beranda dan Editor otomatis menyesuaikan layar ponsel; pada mode mobile kanvas muncul di paling atas agar langsung siap digunakan.

### 3. Manajemen Preset (Firebase Firestore)
- Semua preset disimpan dan disinkronkan melalui koleksi `presets` di Firebase Firestore (dengan cache `localStorage` sebagai cadangan offline).
- Mendukung **Muat**, **Simpan**, **Update**, dan **Hapus** langsung dari UI.

---

## Cara Menggunakan

1. Buka `index.html` melalui server lokal (mis. **Live Server** di VS Code) atau hosting **HTTPS** menggunakan **Google Chrome** atau **Microsoft Edge** (Windows / Android).
2. Di halaman **Beranda**, klik **Hubungkan IDM-*** dan pilih perangkat panel LED Anda.
3. Gunakan tombol **ON / OFF**, atur **Kecerahan**, atau klik **Jalankan** pada kartu preset untuk langsung mengirim animasi ke LED.
4. Klik **Buka Editor**, **+ Buat Baru**, atau **Edit** pada salah satu preset untuk masuk ke halaman editor.

---

## Catatan Protokol BLE iDotMatrix

Komunikasi Web Bluetooth menggunakan karakteristik hasil *reverse-engineering* komunitas (bukan API resmi produsen):

- **Service UUID:** `000000fa-0000-1000-8000-00805f9b34fb`
- **Write UUID:** `0000fa02-0000-1000-8000-00805f9b34fb`
- **Notify UUID:** `0000fa03-0000-1000-8000-00805f9b34fb`

Jika pengiriman gambar/animasi terputus pada firmware tertentu, buka **Pengaturan Lanjutan (MTU & Delay)** di tab **Bluetooth**, lalu sesuaikan nilai *MTU Write (B)* dan *Delay (ms)*.

---

## Troubleshooting Cepat

- **Perangkat `IDM-*` tidak muncul:** Putuskan koneksi Bluetooth dari aplikasi HP iDotMatrix terlebih dahulu, lalu restart panel LED.
- **Web Bluetooth tidak tersedia:** Pastikan menggunakan Chrome/Edge dan mengakses lewat `http://localhost` atau `https://` (bukan `file://`).
- **Animasi tidak terkirim dengan benar:** Saat ekspor GIF untuk perangkat LED, gunakan skala **1×**.

---

## Lisensi & Hak Cipta

© 2026 [nurhidayatdev](https://github.com/nurhidayatdev) - PixelMatrix Studio
