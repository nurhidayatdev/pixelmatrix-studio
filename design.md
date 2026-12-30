# Design System — PixelMatrix Studio (v2.0)

Dokumentasi standar desain antarmuka modern (Web & PWA) untuk **PixelMatrix Studio** — aplikasi kontrol & editor animasi panel LED **iDotMatrix `IDM-*`**.

---

## 1. Prinsip Desain

- **Modern Hardware-Studio**: Estetika *obsidian matte* dengan aksen *glassmorphism* halus (`backdrop-filter: blur(12px)`) pada header/floating bar, garis batas *hairline* transparan, dan tanpa bayangan kartun agar pancaran warna LED di kanvas tetap menjadi fokus utama.
- **Native-Feel PWA**: Mengadopsi ergonomi aplikasi *native* di mobile melalui *bottom navigation bar*, *bottom sheet* untuk modal/pengaturan, *safe-area inset*, dan *haptic feedback* (`navigator.vibrate`) pada interaksi penting.
- **Tanpa Emoji & Konsisten**: Seluruh ikon menggunakan **inline SVG garis tipis** (`stroke-width: 1.75`, `stroke-linecap: round`, `stroke-linejoin: round`, `stroke: currentColor`).
- **Tanpa Popup Bawaan Browser**: Semua dialog menggunakan komponen kustom (`#promptModal`, `#confirmModal`, `#settingsModal`, `#exportModal`) serta **Toast Notification** non-blocking untuk status simpan, Bluetooth, dan salin kode.
- **Zero-Clutter & Progressive Disclosure**: Aksi sekunder disembunyikan di dalam menu *overflow* atau modal pengaturan sehingga ruang kerja kanvas selalu maksimal.

---

## 2. Design Tokens (CSS Variables)

### A. Palet Warna & Permukaan
| Token | Nilai | Kegunaan |
| :--- | :--- | :--- |
| `--bg` | `#09090b` | Latar belakang utama kanvas halaman (*Zinc 950*) |
| `--bg-panel` | `#111114` | Permukaan panel sisi & kartu utama |
| `--bg-card` | `#18181c` | Kartu item, input, tombol netral |
| `--bg-elev` | `#222228` | State hover, dropdown, dan permukaan terangkat |
| `--bg-glass` | `rgba(17, 17, 20, 0.78)` | Navbar, bottom bar, & overlay (dengan `blur(12px)`) |
| `--border` | `rgba(255, 255, 255, 0.08)` | Garis batas *hairline* standar (`1px`) |
| `--border-bright` | `rgba(255, 255, 255, 0.16)` | Garis batas hover, fokus, atau bezel kanvas |
| `--accent` | `#3b82f6` | Aksi utama, state aktif & terpilih |
| `--accent-hover` | `#60a5fa` | Hover aksi utama |
| `--accent-soft` | `rgba(59, 130, 246, 0.14)` | Latar belakang chip/tab aktif |
| `--green` | `#22c55e` | Status terhubung / tombol ON |
| `--amber` | `#f59e0b` | Peringatan, loading Bluetooth, & countdown |
| `--red` | `#ef4444` | Aksi destruktif, OFF, status terputus |
| `--text` | `#f4f4f5` | Teks utama (kontras tinggi) |
| `--text-secondary` | `#a1a1aa` | Teks deskripsi & ikon pasif |
| `--muted` | `#71717a` | Label sekunder, placeholder & metadata |

### B. Radius, Elevasi & Transisi
```css
--radius-sm: 6px;    /* Tombol kecil, badge, pixel cell */
--radius-md: 10px;   /* Input, kartu item, tombol utama */
--radius-lg: 14px;   /* Panel utama, preview galeri */
--radius-xl: 20px;   /* Modal dialog & bottom sheet mobile */
--radius-full: 9999px;

--shadow-modal: 0 24px 48px -12px rgba(0, 0, 0, 0.75);
--transition-fast: 150ms cubic-bezier(0.2, 0.8, 0.2, 1);
--transition-smooth: 260ms cubic-bezier(0.16, 1, 0.3, 1);
```

### C. Palet Cepat Editor (2 × 8 Warna Primer)
```text
Baris 1: #000000  #FFFFFF  #FF0000  #FF8000  #FFFF00  #00FF00  #00FFFF  #0000FF
Baris 2: #808080  #990000  #FF00FF  #FF4081  #8000FF  #4285F4  #38BDF8  #34A853
```

---

## 3. Tipografi

- **Sans-Serif Utama**: `Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`
  - Skala Desktop: Base `13px` | Section Header `14px (600)` | Page Title `16px (600)`
  - Skala Mobile (`<= 640px`): Base `15px` | Minimum touch label `12px`
- **Monospace**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Consolas, monospace`
  - Wajib `font-variant-numeric: tabular-nums` agar angka koordinat (`x, y`), jam/timer, scoreboard (`000`), FPS, dan hex warna tidak "goyang" saat berubah.

---

## 4. Arsitektur Halaman & UX

### A. Halaman Beranda (`#homeView`)
Dirancang **1 viewport penuh tanpa scroll halaman** di desktop (`height: 100dvh; overflow: hidden`), dengan scroll internal halus hanya di area galeri.

- **Header (Glass Bar)**: Logo `4×4` PixelMatrix Studio, hiasan pixel-art `16×5` (opsional di layar lebar), **Live Connection Pill** (indikator titik hijau/merah + nama perangkat `IDM-*`), dan tombol **`Buka Editor`**.
- **Kolom Kiri (`312px`)**:
  - **Quick Device Control**: Tombol `Hubungkan` / `Putus` dengan animasi pulse saat *scanning*, segmented button besar **`ON` / `OFF`**, dan slider **Kecerahan** modern (*custom track* + *debounce* `150ms`).
  - **Menu Fitur (Grid `3×3`)**: `Graffiti`, `Animasi`, `Teks`, `Alarm`, `Jadwal`, `Stopwatch`, `Countdown`, `Scoreboard`, `Preset`. Dilengkapi *hover lift* halus dan *active indicator* warna `--accent-soft`.
- **Kolom Kanan (`1fr`)**:
  - **Contextual Action Bar**: Menampilkan judul fitur, *search/filter* mini, item yang dipilih, serta tombol **`Edit`** & **`Hapus`** (klik kartu langsung mengirim/menjalankan ke panel LED).
  - **Galeri Preset**: Grid responsif (`minmax(144px, 1fr)`) dengan thumbnail pixel-art **`128×128`** yang mendukung *live animation preview* dan *active ring* `--accent`.
  - **Empty State**: Ilustrasi grid LED redup + tombol CTA **`+ Buat Baru`** jika kategori belum memiliki item.

### B. Halaman Editor (`#editorView`)
Layout 3 kolom fleksibel (`240px` | `minmax(360px, 1fr)` | `308px`, `max-width: 1440px`):

- **Top Toolbar**: Logo (kembali ke Beranda), status Bluetooth ringkas, tombol **Undo/Redo** cepat, tombol **`Pengaturan`**, dan tombol utama **`Simpan`** (dengan indikator titik *unsaved changes*).
- **Panel Kiri (Tools & Color)**:
  - **Alat Gambar (`5×2`)**: Pensil, Hapus, Isi, Pipet, Garis, Kotak, Lingkar, Undo, Redo, Bersihkan (dilengkapi *tooltip* shortcut keyboard).
  - **Transformasi Frame (`4×2`)**: Geser 4 arah, Mirror X/Y, Putar 90°, Invert + toggle *Wrap-around*.
  - **Color Picker & Palet Cepat (`8×2`)**: Pratinjau warna aktif besar + hex input.
  - **Kontrol Panel**: Slider **Brightness**, aksi cepat `Kirim PNG` / `Kirim GIF`, serta pill koordinat (`X:08 Y:12`) dan indikator frame aktif.
- **Area Tengah (Workspace Kanvas)**:
  - **Kanvas LED** dalam bezel gelap bergaya *hardware monitor* dengan dukungan **Pinch/Wheel Zoom** (khusus desktop & tablet), garis bantu tengah **`+`**, dan penggaris koordinat `1..16`.
  - Mendukung **Live Draw** otomatis dengan *throttling* agar koneksi Bluetooth tetap stabil.
- **Panel Kanan (Timeline, Teks & AI)**:
  - **Timeline Frame**: Play/Pause, slider **FPS**, Hold (ms), tombol kelola frame (tambah/duplikat/hapus), dan strip preview horizontal yang bisa di-*scroll*.
  - **Teks Berjalan**: Input teks, mode scroll/tengah, pemilih warna & kecepatan.
  - **AI Prompt**: Generate 1 frame atau animasi multi-frame (`1–12` frame) menggunakan Gemini API (`/api/gemini`) dengan status *loading skeleton*.

### C. Modal, Bottom Sheet & Toast
- **`#settingsModal`**: **Impor & Ekspor**, **Opsi Preview** (`Grid`, `LED Bulat`, `Garis +`, `Onion Skin`, `Simulasi Cahaya`), **MTU & Delay** (`180 B / 15 ms`), **Log Bluetooth** (`220px`, tombol *Clear* & *Copy*), serta **Protokol & Shortcut**.
- **`#exportModal`**: Download `GIF89a`, `PNG`, `JSON`, `Sprite Sheet PNG`, dan salin `ASCII`.
- **`#promptModal` & `#confirmModal`**: Input nama preset & konfirmasi hapus dengan fokus otomatis (`autofocus`) dan dukungan tombol `Enter` / `Esc`.
- **Toast Notification**: Muncul di pojok kanan bawah (desktop) atau di atas bottom bar (mobile) selama `2.5–3.5 detik`.

---

## 5. Perilaku Responsif (Web Tablet & Mobile PWA)

### Breakpoints
- **Desktop**: `> 1024px` (Layout 2 kolom di Beranda, 3 kolom di Editor).
- **Tablet**: `821px – 1024px` (Panel samping sedikit menyempit, padding tetap lega).
- **Mobile / PWA**: `<= 820px` (Optimalisasi penuh untuk pengoperasian satu tangan).

### Aturan Mobile PWA
- **Safe Area Support**: Wajib menggunakan `viewport-fit=cover` dan padding `env(safe-area-inset-top)` / `env(safe-area-inset-bottom)` agar tidak tertutup *notch* atau *home indicator*.
- **Target Sentuh Minimum**: Semua tombol, tile menu, dan slider memiliki area sentuh minimal **`44×44px`**.
- **Beranda Mobile**: Menggunakan `min-height: 100dvh`. Mengetuk tile menu membuka panel fitur sebagai halaman penuh (*drill-down*) dengan header **`← Kembali`**.
- **Bottom Navigation Bar**: Pada mode PWA mobile, navigasi utama (`Beranda`, `Editor`, `Koneksi`, `Pengaturan`) selalu mudah dijangkau oleh ibu jari di bagian bawah layar.
- **Editor Mobile**:
  - Kanvas LED dikunci di urutan paling atas (`order: -1`) dengan lebar penuh (`100%`, `touch-action: none` agar halaman tidak ikut ter-scroll saat menggambar).
  - Alat gambar dan warna disusun dalam strip horizontal/bottom drawer agar ruang menggambar tidak sempit.
- **Modal → Bottom Sheet**: Di layar `<= 640px`, seluruh modal otomatis berubah menjadi **Bottom Sheet** yang muncul dari bawah layar dengan pegangan visual (*drag handle*) di bagian atas.

---

## 6. Spesifikasi PWA & Identitas

- **Nama Aplikasi**: `PixelMatrix Studio` (`short_name`: `PixelMatrix`)
- **Konfigurasi `manifest.json`**:
  - `display`: `standalone` (dengan fallback `window-controls-overlay` untuk desktop PWA)
  - `orientation`: `any`
  - `theme_color`: `#09090b`
  - `background_color`: `#09090b`
  - `icons`: `icon.svg` (`any maskable`), `icon-192.png`, `icon-512.png`
- **Offline Ready**: Aset statis (`HTML`, `CSS`, `JS`, `icon.svg`, font) di-*cache* melalui **Service Worker** sehingga Editor tetap bisa dibuka secara offline.
- **Kualitas UX**: Tambahkan CSS `overscroll-behavior-y: contain` dan `-webkit-tap-highlight-color: transparent` agar terasa seperti aplikasi *native*.
- **Hak Cipta**: © 2026 [nurhidayatdev](https://github.com/nurhidayatdev) · PixelMatrix Studio