# PixelMatrix Studio — Design System

> **Tactile Hardware-Tech LED System** for **PixelMatrix Studio**, a Web BLE iDotMatrix LED controller and 16×16 pixel animation editor.

---

## 1. Overview & Aesthetic Direction

PixelMatrix Studio uses **Frosted Tech Glassmorphism** across both **Dark Mode** and **Light Mode**:

- **Dark Mode**: Translucent smoked-glass control decks (`backdrop-blur-xl`) float over a deep obsidian-violet ambient mesh, catching crisp specular glass-rim highlights while keeping the 16×16 LED matrix well dark and high-contrast.
- **Light Mode**: Luminous frosted-lavender glass panels (`backdrop-blur-xl`) float over a soft lavender-mist mesh with crisp white LED pixel cells and deep ink typography.

---

## 2. Color Tokens

### Dark Mode (Canonical)

| Role | Token | Hex | Usage |
| :--- | :--- | :--- | :--- |
| Primary | `primary` | `#C6C0FF` | Active highlights, focus rings |
| Primary Container | `primary-container` | `#6D5DF6` | Primary CTAs (`Buka Editor`, `Simpan`), active tools |
| On Primary Container | `on-primary-container` | `#FFFFFF` | Text/icons on primary buttons |
| Secondary Container | `secondary-container` | `#322E63` | Secondary pill & badge fills |
| Tertiary | `tertiary` | `#FFB785` | Warm LED / amber accents |
| Cyan Pulse | `cyan-pulse` | `#22D3EE` | Telemetry values, coordinates (`x: 2, y: 0`), center crosshair |
| Signal On | `signal-on` | `#10B981` | Live BLE connected indicator, power ON |
| Signal On Container | `signal-on-container` | `#0B3B2E` | Positive action chips (`+ Frame`, `Kirim GIF`) |
| Error | `error` | `#FFB4AB` | Destructive labels & disconnected dot |
| Error Container | `error-container` | `#5C141A` | Power OFF & delete buttons (`Hapus`) |
| Background | `background` | `#0B0B12` | Outer workspace canvas |
| Surface | `surface` | `#11111A` | Base surface & LED matrix well |
| Surface Container Lowest | `surface-container-lowest` | `#08080D` | Recessed input cavities |
| Surface Container Low | `surface-container-low` | `#171723` | Recessed sub-panels |
| Surface Container | `surface-container` | `#1C1C2B` | Glassmorphism deck cards & LED cells |
| Surface Container High | `surface-container-high` | `#242436` | Interactive secondary buttons |
| On Surface | `on-surface` | `#E8E6F2` | Primary text |
| On Surface Variant | `on-surface-variant` | `#A8A5BC` | Secondary labels & section headers |
| Outline Variant | `outline-variant` | `#2C2C40` | 1px card & input borders |

### Light Mode (Sibling)

| Role | Token | Hex | Usage |
| :--- | :--- | :--- | :--- |
| Primary | `primary` | `#5441DC` | Active highlights & focus accents |
| Primary Container | `primary-container` | `#6D5DF6` | Primary CTAs & active tool keys |
| Cyan Pulse | `cyan-pulse` | `#006780` | Telemetry values, coordinates, center crosshair |
| Signal On | `signal-on` | `#006C4A` | Live BLE connected indicator |
| Signal On Container | `signal-on-container` | `#D1FAE5` | Positive action chips (`+ Frame`, `Kirim GIF`) |
| Error | `error` | `#BA1A1A` | Disconnected dot & error states |
| Error Container | `error-container` | `#FFDAD6` | Power OFF & delete buttons |
| Background | `background` | `#F4F2FC` | Outer lavender-mist backdrop |
| Surface | `surface` | `#FCF8FF` | Base light surface |
| Surface Container Lowest | `surface-container-lowest` | `#FFFFFF` | Frosted glass cards, inputs, and light LED cells |
| Surface Container Low | `surface-container-low` | `#F6F1FF` | Recessed LED matrix bay |
| Surface Container | `surface-container` | `#F0ECF9` | LED matrix grid frame |
| Surface Container High | `surface-container-high` | `#EAE6F3` | Interactive secondary buttons |
| Surface Variant | `surface-variant` | `#E4E0F4` | Hover states on light LED cells |
| On Surface | `on-surface` | `#1C1B24` | Primary ink text |
| On Surface Variant | `on-surface-variant` | `#474555` | Secondary labels & section headers |
| Outline Variant | `outline-variant` | `#C8C4D7` | 1px hairlines & cell borders |

---

## 3. Typography

- **Headlines & Titles**: `Space Grotesk` (700 / 600)
- **UI Body & Labels**: `Geist` (400 / 500 / 600)
- **Hardware Telemetry & Monospace**: `Space Mono` (400 / 700, `tabular-nums`)

| Token | Font Family | Size / Line Height | Weight | Letter Spacing |
| :--- | :--- | :--- | :--- | :--- |
| `headline-lg` | Space Grotesk | `22px / 28px` | `700` | `-0.2px` |
| `headline-lg-mobile` | Space Grotesk | `18px / 24px` | `700` | `-0.1px` |
| `headline-sm` | Space Grotesk | `16px / 22px` | `600` | `0px` |
| `title-md` | Space Grotesk | `14px / 20px` | `600` | `0.4px` |
| `body-md` | Geist | `13px / 18px` | `400` | `0px` |
| `body-sm` | Geist | `12px / 16px` | `400` | `0px` |
| `label-lg` | Geist | `13px / 18px` | `600` | `0.1px` |
| `label-md` | Geist | `12px / 16px` | `500` | `0px` |
| `label-sm` | Geist | `12px / 14px` | `600` | `0.8px` (uppercase) |
| `mono-md` | Space Mono | `12px / 16px` | `400` | `0px` |
| `mono-sm` | Space Mono | `12px / 14px` | `700` | `0.2px` |

---

## 4. Layout, Spacing & Shapes

- **Desktop Grid**: 3-zone hardware workstation — compact top telemetry bar, left control deck (`280px–300px`), and either a wide feature gallery (Control Panel) or a centered 16×16 matrix bay + right timeline/AI deck (LED Editor).
- **Mobile Stack**: Single-column vertical instrument stack (`390px` viewport) preserving exact section order.
- **Spacing Scale (`4px` base)**:
  - `gutter-xs`: `4px`
  - `gutter-sm`: `8px`
  - `gutter-md`: `12px`
  - `gutter-lg`: `16px`
  - `gutter-xl`: `24px`
  - `page-margin`: `16px`
- **Border Radii**:
  - `sm`: `6px` (LED pixel cells, micro-buttons)
  - `DEFAULT`: `8px` (tool buttons, inputs)
  - `md`: `12px` (feature tiles, frame thumbnails)
  - `lg`: `16px` (glassmorphism deck cards, LED matrix bay)
  - `full`: `9999px` (BLE status pills, slider thumbs)

---

## 5. Elevation, Glassmorphism & Motion

- **Glassmorphism Cards**: `backdrop-blur-xl` with translucent card fill (`bg-surface-container/65` in Dark Mode, `bg-surface-container-lowest/70` in Light Mode) and a specular top rim (`border-t-on-surface/25` or `border-t-surface-bright`).
- **Motion**:
  - `key-press`: `100ms ease-out` (tactile button & pixel toggle)
  - `panel-enter`: `180ms cubic-bezier(0.2, 0, 0, 1)` (panel transitions)

---

## 6. Voice & Content Strategy

- **Language**: Indonesian (`Hubungkan IDM-*`, `Putus`, `Kecerahan`, `Buka Editor`, `Alat Gambar`, `Transformasi Frame`, `Warna Aktif`, `Palet Cepat`, `Kontrol Panel`, `Timeline Frame`, `Teks Berjalan`, `Buat dengan AI`).
- **Section Headers**: Uppercase `label-sm` (`KONTROL PERANGKAT`, `MENU FITUR`, `ALAT GAMBAR`).
- **Telemetry**: All numeric/hardware values (`IDM-459506`, `x: 2, y: 0`, `#FF0000`, `2 FPS`, `100ms`, `75%`) use `Space Mono` with `tabular-nums`.
