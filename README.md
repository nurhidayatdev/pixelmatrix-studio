# PixelMatrix Studio v2 — Paket Windows (iDotMatrix Toolkit)

Aplikasi web mandiri (100% offline) untuk mendesain animasi LED matrix **16×16** dan **32×32**, lengkap dengan encoder **GIF89a hold-frame**, simulasi LED realistis, **3 preset siap pakai**, serta dua mode koneksi Bluetooth untuk panel LED **iDotMatrix (`IDM-*`)**.

---

## Struktur Paket

```text
pixelmatrix-studio-windows/
├── PixelMatrixStudio.html          # Aplikasi web utama (100% offline, tanpa CDN)
├── idotmatrix_bridge.py            # Jembatan Bluetooth BLE lokal berbasis Python + bleak
├── requirements.txt                # Dependency Python (bleak>=0.22.0)
├── Start-Bridge-Windows.bat        # Peluncur otomatis 1-klik (Web + Python BLE Bridge)
├── Start-Studio-Only.bat           # Peluncur cepat (Mode Offline / Web Bluetooth Chrome/Edge)
├── ASCII_GUIDE.md                  # Panduan koordinat ASCII 16×16 untuk 12 ikon Google Tech
└── presets/
    ├── preset_gdg_brackets.json    # Animasi GDG < > dinamis (32 frame)
    ├── preset_yaya_monogram.json   # Animasi monogram YAYA (30 frame)
    ├── preset_google_tech_12.json  # 12 slide ikon produk tech Google (1200ms/slide)
    ├── gifs/                       # File GIF89a siap pakai untuk ke-3 preset
    └── icons_16x16_png/            # 12 file PNG 16×16 solid
```

---

## Cara Menjalankan di Windows

### Opsi A — Python BLE Bridge (Paling Stabil)
1. Ekstrak seluruh isi folder `pixelmatrix-studio-windows` (jangan dibuka langsung dari dalam file ZIP).
2. Pastikan **Bluetooth Windows** aktif dan panel `IDM-*` menyala (serta tidak sedang terkoneksi ke aplikasi HP).
3. Klik dua kali **`Start-Bridge-Windows.bat`**.
   - Skrip otomatis membuat `.venv`, menginstal `bleak` (hanya butuh internet sekali di awal), menjalankan server lokal di `http://127.0.0.1:8765`, dan membuka studio di browser.
4. Di panel kanan **Bluetooth iDotMatrix → Python Bridge**, klik **Cek Status → Scan → Hubungkan**.

### Opsi B — Web Bluetooth Langsung (Tanpa Python)
1. Klik dua kali **`Start-Studio-Only.bat`** (atau buka `PixelMatrixStudio.html` menggunakan **Google Chrome** atau **Microsoft Edge**).
2. Buka tab **Web Bluetooth** di panel kanan, lalu klik **Hubungkan IDM-***.

> **Catatan:** Web Bluetooth API tidak didukung di Firefox / Safari dan pada sebagian konfigurasi Windows hanya bisa diakses lewat `http://localhost` atau Chrome/Edge modern. Jika `file://` ditolak oleh browser, jalankan lewat `Start-Bridge-Windows.bat` (`http://127.0.0.1:8765`).

---

## Fitur Utama PixelMatrix Studio v2

- **Kanvas Interaktif 16×16 & 32×32:** Pencil (`B`), Eraser (`E`), Fill Bucket (`G`), Eyedropper (`I`), Line (`L`), Rectangle (`R`), Circle (`C`), geser arah, mirror X/Y, rotate 90°, invert, clear.
- **Onion Skin & Undo/Redo:** Overlay transparan frame sebelum/sesudah + histori `Ctrl+Z` / `Ctrl+Y`.
- **Timeline & Hold-Frame:** Play/Pause, kontrol FPS, plus durasi **per frame** (`ms`) sehingga slide bisa ditahan lebih lama (mis. `1200ms` per produk tech).
- **Simulasi LED Realistis:** Pilihan piksel kotak atau LED bulat dengan efek *glow* & kontrol kecerahan simulasi.
- **Ekspor Offline Lengkap:**
  - **GIF89a** (pure JS LZW + Netscape 2.0 loop + *hold-frame* per slide, skala `1×` untuk LED atau `16×` untuk preview/sosmed)
  - **PNG** solid (`1×`) atau upscaled (`16×`)
  - **JSON** proyek (import/export) & salin **ASCII Map**
- **3 Preset Bawaan (Langsung Tertanam):**
  1. **GDG `< >` Dynamic** — 32 frame (fase masuk, ombak vertikal + kilau tengah, rotasi 4 warna Google)
  2. **YAYA Monogram** — 30 frame (gradasi indigo-biru, shimmer diagonal, comet border)
  3. **12 Produk Tech Google** — GDG, Gemini AI, Android, Google Cloud, Firebase, Flutter, Dart, TensorFlow, Angular, Google Colab, Golang, Kubernetes
- **AI & Generator Frame:**
  - Generator offline built-in: *Scrolling Text* (font piksel 4×5), *Color Wave*, *Pulse/Glow*, *Matrix Rain*, dan *Fade Transition*.
  - Integrasi opsional Gemini API (pakai API key milik sendiri, tersimpan lokal di browser).

---

## Catatan Protokol BLE iDotMatrix

Protokol komunikasi iDotMatrix pada `idotmatrix_bridge.py` dan panel Web Bluetooth menggunakan karakteristik hasil **reverse-engineering komunitas** (bukan API resmi dari produsen perangkat):

- Service UUID: `000000fa-0000-1000-8000-00805f9b34fb`
- Write UUID: `0000fa02-0000-1000-8000-00805f9b34fb`
- Notify UUID: `0000fa03-0000-1000-8000-00805f9b34fb`

Jika pengiriman GIF atau PNG ke panel firmware tertentu gagal atau terputus:
- Coba turunkan **Sub-Chunk Size** ke `180` atau `20`–`120` byte (untuk MTU BLE kecil).
- Naikkan **Write Delay** ke `25–40 ms`.
- Aktifkan/nonaktifkan opsi **Write With Response**.
- Gunakan kolom **Raw Hex Command** di tab Python Bridge untuk uji perintah manual.

---

## Troubleshooting Cepat

- **Panel `IDM-` tidak muncul saat scan:** Putuskan dulu koneksi Bluetooth dari aplikasi HP iDotMatrix, lalu matikan/nyalakan panel LED.
- **Gagal kirim GIF animasi besar:** Pastikan ukuran GIF hasil ekspor berada pada **Skala 1×** (16×16 atau 32×32). Jangan kirim GIF preview 16× (256×256) ke perangkat.
- **PowerShell/pip error saat install `bleak`:** Pastikan Python 3.10+ terinstal dengan opsi *Add Python to PATH*.
