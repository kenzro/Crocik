# Panduan Desain & Struktur Website — CROCKI INDONESIA

Dokumen ini merupakan cetak biru (*blueprint*) desain antarmuka (UI), struktur navigasi, konten, optimasi aset `.webp`, arsitektur *tech stack* profesional, serta panduan responsif (*mobile-first*) untuk website resmi **Crocki Indonesia**, mengusung tema **Warm Safari / Jungle Adventure** yang ramah anak, ceria, dan edukatif.

## 1. Identitas & Slogan Utama

* **Nama Brand:** CROCKI INDONESIA
* **Sub-brand:** Edukasi Kreativitas Anak
* **Slogan Utama (Hero & Banner):**
  > *"Bermain, belajar, berekspresi dan berpetualang."*

## 2. Palet Warna (Color Palette)

Palet warna diambil dari nuansa petualangan alam yang hangat (*earthy tones*) dipadukan dengan warna cerah untuk menarik perhatian anak-anak dan orang tua.

### A. Warna Utama (Primary Colors)

| Nama Warna | Kode HEX | Penggunaan pada Web | 
| ----- | ----- | ----- | 
| **Jungle Green** | `#659E1D` | Warna utama tombol (CTA), aksen logo, dan elemen interaktif | 
| **Golden Yellow** | `#F2B629` | Sorotan (*highlight*), lencana (*badge*), dan ikon pendukung | 
| **Safari Khaki** | `#C09E6B` | Aksen kartu (*card*), garis tepi (*border*), dan elemen navigasi sekunder | 
| **Deep Forest Green** | `#3B591B` | Efek *hover* tombol hijau, footer, dan teks sub-judul | 

### B. Warna Aksen & Pendukung (Accent Colors)

| Nama Warna | Kode HEX | Penggunaan pada Web | 
| ----- | ----- | ----- | 
| **Rusty Crimson** | `#8F261C` | Aksen perhatian, tag slogan, dan elemen dekoratif | 
| **Warm Amber** | `#D47B24` | Ilustrasi tenda, api unggun, dan gradasi tombol hangat | 
| **Earthy Brown** | `#6E4523` | Teks judul bertema kayu/alam dan elemen jembatan | 
| **River Blue** | `#5BA4CF` | Elemen grafis sungai yang mengalir di tengah halaman | 

### C. Warna Netral (Neutral Colors)

| Nama Warna | Kode HEX | Penggunaan pada Web | 
| ----- | ----- | ----- | 
| **Soft Cream White** | `#F7F4ED` | Latar belakang (*background*) utama bagian konten agar nyaman di mata | 
| **Pure White** | `#FFFFFF` | Latar belakang *navbar* melayang dan kartu konten | 
| **Charcoal Black** | `#1E1E1E` | Teks paragraf utama agar memiliki kontras baca yang tinggi | 
| **Slate Gray** | `#6F767E` | Teks keterangan (*caption*) dan informasi sekunder | 

## 3. Tipografi (Font Family)

Kombinasi *font* dirancang agar terlihat ceria (*playful*) pada judul, namun tetap bersih dan sangat mudah dibaca pada paragraf panjang. Semua *font* tersedia gratis di **Google Fonts**.

| Kategori | Font Family | Ketebalan (Weight) | Fungsi | 
| ----- | ----- | ----- | ----- | 
| **Heading / Judul** | **Fredoka** *(Alternatif: Baloo 2)* | `600 (SemiBold)`, `700 (Bold)` | Judul setiap bagian (*section*), nama kegiatan, dan angka statistik | 
| **Body / Paragraf** | **Nunito** *(Alternatif: Plus Jakarta Sans)* | `400 (Regular)`, `600 (SemiBold)` | Deskripsi sejarah, penjelasan kegiatan, dan menu navigasi | 
| **Aksen / Slogan** | **Caveat** *(Alternatif: Pacifico)* | `700 (Bold)` | Teks slogan *"Bermain, belajar, berekspresi dan berpetualang."* | 

## 4. Rancangan Navigasi Website (8 Menu Utama)

Struktur navigasi dirancang dengan 8 menu utama agar website tetap rapi dan memiliki fungsi yang jelas untuk setiap kebutuhan pengunjung:

| No | Nama Menu | Keterangan / Fungsi | 
| ----- | ----- | ----- | 
| **01** | **Home** | Pintu masuk dunia Crocki | 
| **02** | **Explore Crocki** | Karakter, cerita, dan petualangan | 
| **03** | **Crocki Playground** | Permainan dan aktivitas edukatif | 
| **04** | **Crocki Creative** | Dunia seni dan kreativitas | 
| **05** | **Crocki Learning** | Artikel dan sumber belajar | 
| **06** | **Crocki Experience** | Kegiatan nyata dan dokumentasi | 
| **07** | **Crocki Community** | Sekolah, guru, dan orang tua | 
| **08** | **Crocki Store** | Produk dan perlengkapan edukasi | 

## 5. Struktur & Tata Letak Halaman (Desktop & Mobile Responsif)

### Section 1: Hero Section (Tampilan Awal)

* **Tampilan Desktop (`lg:` / layar lebar):**
  * **Navbar Melayang (Floating Pill):** Berada di bagian atas tengah, berwarna putih bersih dengan sudut membulat (`rounded-full`), menampilkan logo kecil dan **8 menu navigasi utama** dalam satu baris.
  * **Fokus Tengah:** Lencana `🏕️ Petualangan Edukasi Anak`, **Logo CROCKI INDONESIA**, slogan *"Bermain, belajar, berekspresi dan berpetualang."*, serta tombol `[ Mulai Petualangan → ]` dan `[ ▶ Tonton Video ]`.
  * **Latar Belakang & Karakter:** Pemandangan perkemahan gunung dengan tenda oranye, api unggun, dan sungai jernih dengan **jembatan darurat satu kayu gelondongan**. Karakter Jerapah, Singa, Kuda Nil di kiri; Buaya (Crocki) dan Zebra di kanan.

* **Penyesuaian Mobile (`< 768px` / layar HP):**
  * **Navbar Mobile:** Menggunakan *floating bar* ringkas berisi logo Crocki di kiri dan tombol **Hamburger Menu (`☰`)** di kanan. Saat diklik, muncul *drawer/dropdown* vertikal yang menampilkan ke-8 menu dengan ukuran tombol ramah sentuhan jari (*min-height* `44px`).
  * **Proporsi Hero & Karakter:** Menggunakan latar versi *mobile* (`hero-bg-mobile.webp`) atau pengaturan `object-cover object-center` agar logo utama dan teks tengah tidak bertabrakan dengan ilustrasi karakter hewan di bagian bawah layar. Tombol CTA ditumpuk vertikal (`flex-col w-full`) agar mudah ditekan ibu jari.

### Section 2: Aliran Sungai (Tentang Kami & 4 Kegiatan Utama)

* **Tampilan Desktop:** Sungai mengalir vertikal tepat di tengah halaman (`left-1/2`). Konten diletakkan secara bergantian (zig-zag) di sisi **kiri** dan **kanan** sungai.
* **Penyesuaian Mobile (Anti Sempit & Anti Nge-lag):**
  * Aliran sungai bergeser menjadi jalur vertikal tipis di sisi kiri layar (`left-4`), atau berada di belakang kartu konten dengan opasitas lembut.
  * Semua pos (Tentang Kami & 4 Kegiatan) tersusun rapi **1 kolom ke bawah (`grid-cols-1`)** dengan urutan konsisten: **Gambar dulu di atas, lalu Teks penjelasan di bawahnya**, sehingga teks tidak terpotong atau terlalu sempit di layar HP.

#### 🌊 Pos 0: Tentang CROCKI INDONESIA

* **Posisi Desktop:** Teks di **Kiri Sungai** | Gambar di **Kanan Sungai**
* **Konten Teks:**
  > **CROCKI INDONESIA** berdiri di Bandung, Jawa Barat pada **3 Oktober 2020**, didirikan oleh **Agung Nugroho, S.Sn.** dan **Banny Agam Mulyono, S.Sn.** Berawal dari masa awal pandemi Covid-19 untuk memicu kreativitas anak saat pembelajaran daring (*online*), Crocki Indonesia menghadirkan kertas lipat berkonsep dan bertema sesuai kurikulum sekolah yang dilengkapi dengan tutorial di YouTube.
* **Placeholder Gambar Dummy:**
  `![Dummy: Tentang Crocki Indonesia](https://placehold.co/600x400/F7F4ED/6E4523?text=GANTI:+tentang-crocki.webp)`

#### 🌊 Pos 1: CROCKI INDONESIA — Kertas Kreatif

* **Posisi Desktop:** Gambar di **Kiri Sungai** | Teks di **Kanan Sungai**
* **Konten Teks:**
  * **Judul:** 1. Kertas Kreatif
  * **Deskripsi:** Program unggulan berupa media kertas lipat berkonsep dan bertema sesuai kurikulum sekolah untuk melatih motorik halus serta daya imajinasi anak, lengkap dengan panduan video tutorial.
* **Placeholder Gambar Dummy:**
  `![Dummy: Kegiatan Kertas Kreatif](https://placehold.co/600x400/659E1D/FFFFFF?text=GANTI:+kegiatan-kertas-kreatif.webp)`

#### 🌊 Pos 2: CROCKI INDONESIA — Kreativitas

* **Posisi Desktop:** Teks di **Kiri Sungai** | Gambar di **Kanan Sungai**
* **Konten Teks:**
  * **Judul:** 2. Kreativitas
  * **Deskripsi:** Sesi eksplorasi seni dan kerajinan tangan interaktif yang mendorong anak-anak untuk berani berekspresi, berkarya, dan menciptakan ide-ide baru secara menyenangkan.
* **Placeholder Gambar Dummy:**
  `![Dummy: Kegiatan Kreativitas Anak](https://placehold.co/600x400/F2B629/1E1E1E?text=GANTI:+kegiatan-kreativitas.webp)`

#### 🌊 Pos 3: CROCKI INDONESIA — Ketangkasan

* **Posisi Desktop:** Gambar di **Kiri Sungai** | Teks di **Kanan Sungai**
* **Konten Teks:**
  * **Judul:** 3. Ketangkasan
  * **Deskripsi:** Aktivitas fisik dan permainan luar ruang (*outbound*/ketangkasan) yang seru untuk melatih keberanian, kerja sama tim, keseimbangan, dan semangat berpetualang anak.
* **Placeholder Gambar Dummy:**
  `![Dummy: Kegiatan Ketangkasan](https://placehold.co/600x400/D47B24/FFFFFF?text=GANTI:+kegiatan-ketangkasan.webp)`

#### 🌊 Pos 4: CROCKI INDONESIA — Mural

* **Posisi Desktop:** Teks di **Kiri Sungai** | Gambar di **Kanan Sungai**
* **Konten Teks:**
  * **Judul:** 4. Mural
  * **Deskripsi:** Kegiatan melukis bersama di media dinding/ruang besar untuk memperindah lingkungan sekolah sekaligus melatih kolaborasi visual dan ekspresi seni anak secara bebas.
* **Placeholder Gambar Dummy:**
  `![Dummy: Kegiatan Mural](https://placehold.co/600x400/8F261C/FFFFFF?text=GANTI:+kegiatan-mural.webp)`

### Section 3: Rekam Jejak ("Crocki Sudah Berkegiatan")

* **Grid Responsif:** `grid-cols-1` di layar HP, `md:grid-cols-2` di tablet, dan `lg:grid-cols-3` di desktop.
* **Judul Bagian:** Dipercaya & Telah Berkegiatan Bersama
* **Sub-judul:** Ribuan anak dan pendidik telah merasakan serunya belajar dan berkreasi bersama Crocki Indonesia.

#### ⭐ 5 Sorotan Kerja Sama Utama (Skala Terbesar)

1. **IGRA NASIONAL** *(Skala Nasional)*
2. **IGTKI PGRI PROVINSI JAWA TIMUR** *(Skala Provinsi)*
3. **HIMPAUDI PROVINSI JAWA BARAT** *(Skala Provinsi)*
4. **IGRA KABUPATEN BANDUNG** *(Mencakup 10 Kecamatan: Cileunyi, Rancaekek, Nagreg, Cicalengka, Bojongsoang, Ciparay, Cikancung, Majalaya, Baleendah, Kertasari)*
5. **LPPTKA BKPRMI KABUPATEN BANDUNG** *(Mencakup 5 Korwil: Majalaya, Ciparay, Cicalengka, Soreang, Pangalengan)*

#### ➕ Kartu Ringkasan Sisanya

> **+9 Instansi & Sekolah Lainnya**
> *(Termasuk IGTKI PGRI Kab. Bandung \[3 Kec.\], IGRA Kota Cimahi, IGRA Kota Sukabumi, HIMPAUDI Kota Bandung, HIMPAUDI Kab. Bandung \[4 Kec.\], SMP Ar Rafi' Drajat, SD Ar Rafi', MI Fizhyan Al Falah, dan SD Darul Ilmi Bandung)*

## 6. Rekomendasi Arsitektur & Tech Stack Profesional

Website dirancang tanpa *database* (statis) menggunakan kombinasi *framework* dan *library* ringan berstandar industri agar skor performa Google Lighthouse maksimal (98–100) dan animasi tetap berjalan halus 60fps di perangkat *mobile* spesifikasi menengah.

### A. Ringkasan Stack & Library

| Komponen | Teknologi / Library | Estimasi Ukuran | Fungsi Utama |
| :--- | :--- | :--- | :--- |
| **Core Framework** | **Astro** *(atau HTML5 + Vite)* | ~0 KB JS dasar | Menghasilkan HTML statis murni tanpa *runtime overhead*, struktur komponen tetap rapi dan modular |
| **Styling & Layout** | **Tailwind CSS (v3 / v4)** | ~10–15 KB (gzip) | Pengaturan *layout* responsif (*mobile-first*), *custom color palette*, dan tipografi |
| **Animasi Scroll** | **GSAP + ScrollTrigger** | ~28 KB | Menggerakkan ilustrasi aliran sungai SVG dan memunculkan kartu kegiatan dengan akselerasi GPU |
| **Ikon UI** | **Lucide Icons** | ~2–5 KB (tree-shaken) | Ikon bersih berujung membulat untuk 8 menu navigasi, tombol aksi, dan kontak |
| **Popup & Galeri** | **GLightbox** | ~11 KB | Lightbox modern ringan tanpa jQuery untuk galeri foto dokumentasi & pemutar video YouTube (*on-demand*) |
| **Optimasi Aset** | **Sharp / Squoosh CLI** | Otomatis saat *build* | Konversi aset gambar ke format `.webp` dengan kualitas terkompresi dan *responsive srcset* |

### B. Konfigurasi Tailwind CSS

```javascript
tailwind.config = {
  theme: {
    extend: {
      colors: {
        'jungle-green': '#659E1D',
        'forest-green': '#3B591B',
        'golden-yellow': '#F2B629',
        'safari-khaki': '#C09E6B',
        'rusty-crimson': '#8F261C',
        'warm-amber': '#D47B24',
        'earthy-brown': '#6E4523',
        'river-blue': '#5BA4CF',
        'cream-bg': '#F7F4ED',
        'text-dark': '#1E1E1E',
        'text-muted': '#6F767E',
      },
      fontFamily: {
        heading: ['Fredoka', 'sans-serif'],
        body: ['Nunito', 'sans-serif'],
        accent: ['Caveat', 'cursive'],
      }
    }
  }
}
```

### C. Implementasi Interaktif JavaScript

1. **Mobile Drawer Navigation:** Mengatur buka-tutup menu *hamburger* pada layar HP menggunakan properti CSS berbasis GPU (`transform` & `opacity`) agar transisi halus tanpa *frame drop*.
2. **GSAP ScrollTrigger River Flow:** Mengikat progres *scroll* halaman dengan animasi garis aliran sungai SVG dan kemunculan bertahap (*staggered reveal*) setiap pos kegiatan.
3. **On-Demand Media & Lightbox (GLightbox):** Memuat *iframe* video YouTube dan gambar resolusi penuh galeri kegiatan hanya saat pengguna mengklik tombol/foto, menjaga waktu muat awal halaman tetap di bawah 1,5 detik.

## 7. Daftar Aset Gambar `.webp` (Anti Nge-lag & Optimal di Mobile)

Semua aset gambar wajib dikonversi ke format **`.webp`** dengan kompresi kualitas **75%–80%** agar ukuran file sangat kecil namun tetap tajam. Gunakan struktur folder `assets/images/` dengan spesifikasi berikut:

| Nama File Aset (`.webp`) | Resolusi Rekomendasi | Batas Ukuran File | Keterangan & Atribut HTML | 
| ----- | ----- | ----- | ----- | 
| `logo-crocki.webp` | `500 x 250 px` | `< 40 KB` | Logo utama transparan (`fetchpriority="high"`) | 
| `hero-bg-desktop.webp` | `1920 x 1080 px` | `< 220 KB` | Latar perkemahan & 5 karakter untuk layar laptop/PC | 
| `hero-bg-mobile.webp` | `800 x 1200 px` | `< 110 KB` | Latar vertikal khusus HP agar karakter tetap proporsional | 
| `tentang-crocki.webp` | `800 x 533 px` | `< 80 KB` | Foto pendiri / awal berdiri (`loading="lazy"`) | 
| `kegiatan-kertas-kreatif.webp` | `800 x 533 px` | `< 80 KB` | Foto dokumentasi Kertas Kreatif (`loading="lazy"`) | 
| `kegiatan-kreativitas.webp` | `800 x 533 px` | `< 80 KB` | Foto dokumentasi Kreativitas (`loading="lazy"`) | 
| `kegiatan-ketangkasan.webp` | `800 x 533 px` | `< 80 KB` | Foto dokumentasi Ketangkasan (`loading="lazy"`) | 
| `kegiatan-mural.webp` | `800 x 533 px` | `< 80 KB` | Foto dokumentasi Mural (`loading="lazy"`) | 

### Tips Wajib Anti Nge-lag di Kode HTML:

* **Gunakan `loading="lazy"` dan `decoding="async"`** pada seluruh gambar kegiatan di bawah layar (*below the fold*) agar browser tidak mengunduh semua gambar sekaligus saat web pertama kali dibuka.
* **Sertakan atribut `width` dan `height`** pada setiap tag `<img>` untuk mencegah pergeseran tata letak (*Cumulative Layout Shift / CLS*) saat gambar selesai dimuat di HP.
* **Gunakan tag `<picture>`** pada Hero Section agar perangkat HP otomatis mengunduh `hero-bg-mobile.webp` (`< 110 KB`) alih-alih file desktop yang besar.