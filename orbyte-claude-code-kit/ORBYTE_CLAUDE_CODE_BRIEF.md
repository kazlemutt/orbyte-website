# ORBYTE - WEBSITE PROJECT BRIEF FOR CLAUDE CODE

> **Baca seluruh dokumen ini sebelum mengubah atau membuat file apa pun.** Dokumen ini adalah sumber arahan utama untuk membangun website resmi Orbyte. Ikuti identitas brand, desain, struktur layanan, dan alur pemesanan di bawah ini. Jangan mengganti konsep utama tanpa alasan teknis yang kuat.
>
> **Tujuan akhir:** menghasilkan website bisnis Orbyte yang benar-benar dapat dijalankan, terlihat profesional, terang, modern, responsif, dan memiliki alur pengajuan pesanan yang jelas. Jangan berhenti hanya pada wireframe atau tampilan statis yang tombol-tombolnya tidak bekerja.

---

## 1. Ringkasan proyek

### 1.1 Identitas

- **Nama brand:** Orbyte
- **Bidang usaha:** Web Developer & Web Consulting.
- **Deskripsi singkat:** Orbyte membantu individu, personal brand, dan bisnis membangun website yang sesuai kebutuhan. Layanannya mencakup pembuatan website melalui paket standar, pembuatan website custom, maintenance website, dan konsultasi web.
- **Bahasa utama website:** Bahasa Indonesia yang jelas, natural, modern, dan mudah dipahami calon pelanggan.
- **Karakter brand:** modern, tech-oriented, rapi, solutif, terpercaya, dan tidak berlebihan.

**Batasan positioning:** Orbyte saat ini diposisikan sebagai **Web Developer & Consultant**. Jangan mengubahnya menjadi AI agency, digital marketing agency, software house serba bisa, atau layanan lain yang tidak disebutkan. Jangan mempromosikan layanan AI consulting.

### 1.2 Tujuan website

Website ini berfungsi sebagai website resmi dan etalase layanan Orbyte. Pengunjung harus dapat:

1. Memahami Orbyte dan layanan yang ditawarkan dalam beberapa detik.
2. Melihat perbedaan empat jenis layanan.
3. Memahami proses pemesanan sebelum menghubungi Orbyte.
4. Mengisi formulir pengajuan yang sesuai dengan jenis layanan.
5. Mengirim ringkasan kebutuhan ke WhatsApp Orbyte untuk proses konfirmasi.
6. Melihat informasi kontak, FAQ, dan informasi penting lainnya.

Website ini bukan dashboard SaaS atau aplikasi internal. Fokus utamanya adalah **company/service website + lead generation + order request**.

### 1.3 Target pengunjung

Individu, pemilik usaha kecil/UMKM, personal brand, kreator, dan pihak yang membutuhkan website atau bantuan konsultasi web. Gunakan bahasa yang profesional tetapi tidak kaku.

---

## 2. Aset brand dan logo - WAJIB DIPATUHI

### 2.1 File logo resmi

Aset logo dari dokumen `Filosofi logo.pdf` sudah disiapkan dalam bentuk PNG transparan:

- `public/brand/orbyte-logo.png` - logo lengkap (simbol + tulisan `orbyte_`).
- `public/brand/orbyte-mark.png` - simbol saja, untuk favicon atau ikon kecil.

File tersebut disertakan bersama brief ini. Salin keduanya ke direktori `public/brand/` pada project sebelum digunakan.

### 2.2 Aturan penggunaan logo

**Gunakan file logo yang disediakan secara langsung. Jangan menggambar ulang logo.**

Hal-hal yang dilarang:

- Jangan mengetik ulang tulisan `orbyte_` menggunakan font biasa untuk menggantikan logo.
- Jangan membuat ulang simbol Orbyte dengan CSS, SVG buatan sendiri, icon library, atau image generator.
- Jangan mengubah bentuk simbol, proporsi, warna, gradasi, jarak simbol dan tulisan, atau karakter tipografinya.
- Jangan memotong bagian underscore/garis kecil di ujung tulisan.
- Jangan memberi efek 3D, outline tambahan, glow kuat, atau filter warna yang mengubah identitas logo.
- Jangan meregangkan logo. Gunakan `width: auto` dan `height: auto` dengan `object-fit: contain`.

Gunakan `orbyte-logo.png` pada navbar dan footer. Gunakan `orbyte-mark.png` untuk favicon/app icon bila diperlukan. Ukuran logo boleh berubah secara proporsional sesuai ruang, tetapi jangan mengedit artwork-nya.

Jika aset tidak ditemukan di project, cari file yang disertakan bersama brief ini. Jangan mengganti logo dengan logo sementara; beri tahu pengguna bahwa aset perlu disalin terlebih dahulu.

### 2.3 Filosofi logo

PDF referensi yang tersedia memperlihatkan artwork logo. Jangan mengarang narasi filosofi, makna simbol, atau klaim brand story yang tidak tertulis pada materi sumber. Website boleh memiliki bagian "Tentang Orbyte", tetapi isinya harus berfokus pada layanan, pendekatan kerja, dan nilai profesional tanpa mengklaim makna logo yang tidak terverifikasi.

---

## 3. Arah desain dan visual

### 3.1 Konsep utama

Gunakan arah **Bright Modern Tech Studio**: website studio teknologi yang terang, bersih, modern, dan punya karakter. Tampilannya harus terasa seperti bisnis web development profesional, bukan template landing page AI yang generik.

Website harus dominan terang. Jangan menjadikan dark mode atau latar hitam sebagai tampilan utama. Pengguna secara khusus menginginkan tampilan yang agak terang/light theme.

### 3.2 Palet warna yang disarankan

Jadikan warna logo sebagai referensi identitas. Warna UI boleh diselaraskan, tetapi jangan mengubah warna logo itu sendiri.

| Peran | Warna acuan | Penggunaan |
|---|---|---|
| Main background | `#FAFBFF` | Latar utama yang terang |
| Surface/card | `#FFFFFF` | Kartu, navbar, panel, formulir |
| Primary blue | `#315CF5` | CTA utama, link, elemen aktif |
| Indigo/violet | `#7561F4` | Aksen sekunder secukupnya |
| Cyan accent | `#43C5E8` | Aksen kecil, indikator, detail visual |
| Main text | `#111827` | Judul dan teks penting |
| Secondary text | `#64748B` | Deskripsi dan teks pendukung |
| Border | `#E6EAF2` | Garis pembatas dan outline |
| Soft blue surface | `#F0F4FF` | Latar section atau elemen highlight |

Palet di atas adalah token UI, bukan instruksi untuk membuat ulang logo. Pastikan kontras teks tetap mudah dibaca.

### 3.3 Karakter tampilan

- Banyak ruang kosong/whitespace agar tampilan terasa lega.
- Tipografi modern dengan hierarki yang tegas.
- Heading besar tetapi tidak berlebihan.
- Kartu layanan bersih, rapi, dan mudah dipindai.
- Border tipis, radius sedang/besar yang konsisten, dan shadow sangat halus.
- Gunakan aksen biru/ungu/cyan dengan terkontrol.
- Gradasi boleh dipakai sebagai aksen kecil atau dekorasi yang sangat halus, bukan memenuhi seluruh background.
- Gunakan elemen visual bertema web development: browser mockup, jendela website, grid, garis koneksi, potongan UI, atau panel kode dekoratif yang sederhana.
- Pastikan visual pendukung tidak bersaing dengan logo dan judul utama.
- Hindari tampilan terlalu ramai, neon berlebihan, glassmorphism berat, efek 3D berlebihan, dan animasi yang mengganggu.

### 3.4 Larangan desain

- Jangan menggunakan dark theme sebagai tema utama.
- Jangan membuat website terlihat seperti template dashboard admin.
- Jangan memakai ilustrasi robot, otak AI, chip AI, atau visual AI generik.
- Jangan memenuhi halaman dengan gradient besar.
- Jangan menggunakan banyak warna aksen yang tidak berasal dari identitas Orbyte.
- Jangan menambahkan foto stok yang tidak relevan atau gambar acak dari internet.
- Jangan menggunakan logo palsu, testimoni fiktif, statistik palsu, maupun daftar klien yang tidak pernah diberikan.

### 3.5 Tipografi

Gunakan font sans-serif modern dan mudah dibaca, misalnya Inter atau font sans-serif sejenis. Gunakan maksimal dua keluarga font. Buat skala tipografi konsisten untuk heading, body, label, dan caption.

### 3.6 Animasi

Gunakan animasi mikro yang halus untuk hover, menu, reveal section, atau perpindahan state. Animasi harus cepat, tidak menghambat interaksi, dan menghormati `prefers-reduced-motion`. Hindari parallax berat atau animasi yang terus bergerak tanpa alasan.

---

## 4. Struktur halaman dan navigasi

Buat website sebagai landing page multi-section yang terarah, dengan halaman pemesanan tersendiri.

### 4.1 Navbar

Isi navbar:

- Logo Orbyte di sisi kiri.
- Navigasi: **Beranda**, **Layanan**, **Proses**, **Tentang**, **FAQ**.
- CTA utama: **Mulai Proyek** yang mengarah ke `/pesan`.

Perilaku:

- Navbar tetap mudah diakses saat scroll (sticky boleh digunakan dengan background solid/transparan yang tetap terbaca).
- Pada mobile, gunakan menu hamburger yang benar-benar dapat dibuka dan ditutup.
- Pastikan tautan anchor menuju section yang tepat dan tidak tertutup navbar sticky.
- Jangan membuat navbar terlalu tinggi atau penuh elemen.

### 4.2 Hero section

Hero harus langsung menjawab apa yang dikerjakan Orbyte dan mengarahkan pengunjung ke layanan/pemesanan.

Arah copy yang dapat dikembangkan:

- Eyebrow: `WEB DEVELOPMENT & CONSULTING`
- Headline: **Website yang tepat, dibangun dengan arah yang jelas.**
- Deskripsi: `Orbyte membantu membangun website yang rapi, fungsional, dan sesuai kebutuhan - dari perencanaan hingga perawatan.`
- CTA utama: **Mulai Proyek**
- CTA sekunder: **Jelajahi Layanan**

Copy boleh diperhalus selama makna, positioning, dan bahasa tetap sesuai brand. Jangan membuat klaim seperti "nomor satu", "terbaik di Indonesia", atau janji hasil bisnis yang tidak dapat dibuktikan.

Visual hero sebaiknya menggunakan komposisi UI/browser preview buatan sendiri dengan CSS atau komponen UI. Tunjukkan kesan web studio yang modern. Jangan memakai mockup yang terlalu ramai.

### 4.3 Section layanan

Tampilkan empat layanan utama sebagai empat kartu yang punya nama, penjelasan singkat, siapa yang cocok menggunakan layanan tersebut, dan tombol pengajuan.

#### A. Paket Website Standar

Untuk pelanggan yang membutuhkan website dengan kebutuhan yang relatif jelas dan dapat dimulai dari paket standar.

- Tampilkan rentang harga indikatif **Rp100.000-Rp200.000**.
- Tegaskan bahwa harga akhir tetap dikonfirmasi berdasarkan detail kebutuhan/paket yang dipilih.
- Beri ruang untuk keterangan fitur paket yang dapat diubah melalui data konfigurasi.
- Jangan mengarang nama paket bertingkat, fitur yang dijamin, batas halaman, atau detail teknis yang belum ditentukan. Jika belum ada detail paket yang valid, tampilkan satu pilihan **Paket Website Standar** dan keterangan umum.
- Sampaikan bahwa penyesuaian/custom dapat dibicarakan sesuai ruang lingkup pekerjaan. Jangan menerjemahkan "custom sepuasnya" menjadi janji fitur tanpa batas atau revisi tanpa batas.

Tombol: **Pilih Paket** -> `/pesan?jenis=website-standar`.

#### B. Custom Website

Untuk kebutuhan website yang lebih khusus atau memiliki fitur/struktur yang tidak cocok dengan paket standar.

- Tekankan fleksibilitas desain dan fitur sesuai kebutuhan proyek.
- Jangan tampilkan harga tetap jika belum dikonfirmasi.
- Gunakan keterangan **Harga melalui penawaran** atau **Konsultasikan kebutuhan terlebih dahulu**.

Tombol: **Diskusikan Proyek** -> `/pesan?jenis=custom-website`.

#### C. Maintenance

Untuk pelanggan yang sudah memiliki website dan membutuhkan perawatan atau pembaruan.

- Jelaskan bahwa cakupan perawatan disesuaikan dengan kondisi dan kebutuhan website.
- Perlihatkan pilihan periode layanan yang bersumber dari konfigurasi.
- Jangan mencantumkan harga maintenance yang belum diberikan.

Tombol: **Ajukan Maintenance** -> `/pesan?jenis=maintenance`.

#### D. Web Consulting

Untuk pelanggan yang membutuhkan arahan, evaluasi, atau diskusi mengenai website dan kebutuhan digital web mereka.

- Fokus pada konsultasi website, evaluasi kebutuhan, struktur, fitur, dan arah pengembangan web.
- Jangan mengubah layanan ini menjadi konsultasi AI atau digital marketing.
- Jangan menampilkan biaya tetap jika belum ada nominal yang disepakati.

Tombol: **Ajukan Konsultasi** -> `/pesan?jenis=web-consulting`.

### 4.4 Section proses kerja

Tampilkan proses kerja yang singkat dan mudah dipahami. Contoh alur umum:

1. **Ceritakan kebutuhan** - pelanggan mengisi pengajuan.
2. **Pembahasan dan konfirmasi** - Orbyte meninjau detail dan mengonfirmasi ruang lingkup serta biaya.
3. **Kesepakatan dan pembayaran awal** - untuk pekerjaan custom, DP dilakukan setelah penawaran disepakati.
4. **Pengerjaan** - pekerjaan dimulai sesuai kesepakatan.
5. **Penyelesaian** - hasil diserahkan sesuai cakupan dan kesepakatan.

Jangan memberi kesan bahwa jadwal, biaya, atau pesanan otomatis disetujui hanya karena formulir telah dikirim.

### 4.5 Section tentang Orbyte

Buat bagian tentang Orbyte yang ringkas dan kredibel. Bahas pendekatan kerja: memahami kebutuhan, menyusun solusi yang sesuai, membuat website yang fungsional, serta membantu perawatan/konsultasi.

Jangan membuat sejarah perusahaan, tahun berdiri, jumlah tim, jumlah proyek, klien, sertifikasi, atau pengalaman bertahun-tahun jika data tersebut tidak tersedia.

### 4.6 Section portfolio / contoh visual

Boleh tambahkan section showcase untuk memberi gambaran kualitas website. Namun:

- Jangan mengklaim desain demo sebagai proyek klien nyata.
- Jika membuat preview menggunakan contoh, beri label jelas seperti **Demo konsep** atau **Eksplorasi desain**.
- Jangan menciptakan nama klien atau testimoni palsu.
- Bila belum tersedia aset portfolio asli, gunakan satu atau dua mockup UI generik yang dibuat dengan CSS, bukan stok foto acak.
- Section ini boleh dihilangkan jika membuat halaman terasa penuh.

### 4.7 FAQ

Buat FAQ yang membantu calon pelanggan memahami proses. Pertanyaan yang disarankan:

- Apa perbedaan Paket Website Standar dan Custom Website?
- Bagaimana cara memesan layanan Orbyte?
- Apakah harga yang ditampilkan sudah final?
- Apakah kebutuhan website bisa disesuaikan?
- Bagaimana proses pembayaran untuk website custom?
- Apa saja yang termasuk maintenance?
- Apakah konsultasi harus membuat website baru?
- Kapan jadwal konsultasi dianggap terkonfirmasi?

Jawaban wajib konsisten dengan alur di bagian 5. Jangan mengarang ketentuan pembayaran, garansi, revisi, durasi pengerjaan, atau fitur yang belum ditentukan. Gunakan kalimat bahwa detailnya akan dikonfirmasi berdasarkan kebutuhan jika memang belum ada informasi.

### 4.8 Footer

Footer berisi:

- Logo Orbyte.
- Deskripsi ringkas: Web Developer & Consultant.
- Navigasi utama.
- Link layanan.
- Kontak WhatsApp dan/atau email jika sudah dikonfigurasi.
- Copyright dengan tahun yang diambil secara dinamis.

Jangan tampilkan akun media sosial, alamat kantor, email, atau nomor telepon palsu. Jika belum tersedia, jangan membuat link yang mengarah ke `#` atau halaman kosong.

---

## 5. Sistem pemesanan - BAGIAN PALING PENTING

Buat halaman pemesanan khusus pada route **`/pesan`**. Semua tombol pemesanan dari kartu layanan harus membuka halaman ini dan otomatis memilih jenis layanan melalui query parameter.

Empat jenis pesanan dan alurnya harus ditampilkan dengan benar, sesuai tabel berikut.

| Jenis pesanan | Cara membeli |
|---|---|
| Paket Website Standar | **Pilih paket -> ajukan pesanan -> konfirmasi harga** |
| Custom Website | **Konsultasi -> penawaran harga -> DP** |
| Maintenance | **Pilih periode -> konfirmasi -> pembayaran** |
| Web Consulting | **Ajukan jadwal -> konfirmasi biaya** |

Jangan menyatukan semua jenis pesanan menjadi satu formulir generik tanpa penyesuaian. Pengunjung harus memilih jenis layanan dan melihat form yang relevan.

### 5.1 Alur halaman `/pesan`

Buat pengalaman pemesanan yang mudah diikuti:

1. **Pilih jenis layanan** jika pengunjung datang tanpa pilihan jenis layanan.
2. **Isi detail pengajuan** sesuai layanan yang dipilih.
3. **Tinjau ringkasan** sebelum mengirim.
4. **Lanjut ke WhatsApp Orbyte** dengan pesan yang sudah disusun otomatis.
5. Beri penjelasan bahwa pengajuan baru dianggap diterima setelah pelanggan benar-benar mengirim pesan WhatsApp dan Orbyte memberikan konfirmasi.

Jika pengunjung datang dari tombol layanan dengan query `?jenis=...`, jenis layanan harus langsung terpilih. Pengunjung tetap boleh mengganti jenis layanan.

### 5.2 Form Paket Website Standar

Alur wajib: **Pilih paket -> ajukan pesanan -> konfirmasi harga**.

Field yang disarankan:

- Pilihan paket standar (berasal dari konfigurasi paket).
- Nama pemesan.
- Nomor WhatsApp aktif.
- Nama bisnis/proyek (opsional jika belum ada).
- Tujuan website.
- Jenis/tema website atau gambaran kebutuhan.
- Fitur yang diinginkan (boleh berupa pilihan dan/atau textarea).
- Referensi website (opsional).
- Catatan tambahan (opsional).

Validasi minimal: paket, nama, WhatsApp, dan gambaran kebutuhan tidak boleh kosong.

Tampilkan harga indikatif **Rp100.000-Rp200.000**, bukan tagihan final. Setelah pelanggan memilih paket dan mengirim pengajuan, Orbyte akan meninjau kebutuhan dan mengonfirmasi harga final sebelum pesanan disepakati.

Jangan langsung meminta pembayaran pada tahap ini.

### 5.3 Form Custom Website

Alur wajib: **Konsultasi -> penawaran harga -> DP**.

Field yang disarankan:

- Nama pemesan.
- Nomor WhatsApp.
- Nama bisnis/proyek.
- Tujuan website.
- Gambaran website yang ingin dibuat.
- Fitur khusus yang dibutuhkan.
- Referensi website/desain (opsional).
- Perkiraan budget (opsional, jangan wajib).
- Target waktu (opsional dan bukan janji deadline).
- Catatan tambahan.

Setelah pengajuan, detail kebutuhan dibahas terlebih dahulu. Orbyte kemudian memberikan penawaran harga. **DP hanya dilakukan setelah harga dan ruang lingkup pekerjaan disepakati.**

Jangan menentukan persentase DP sendiri. Jangan membuat tombol pembayaran DP atau nominal DP otomatis jika belum ada aturan pembayaran yang diberikan.

### 5.4 Form Maintenance

Alur wajib: **Pilih periode -> konfirmasi -> pembayaran**.

Field yang disarankan:

- Nama pemesan.
- Nomor WhatsApp.
- URL website yang akan dirawat.
- Platform website (opsional, misalnya WordPress, custom, atau belum tahu).
- Periode maintenance.
- Kondisi atau kendala website saat ini.
- Jenis bantuan yang dibutuhkan.
- Catatan tambahan.

Buat pilihan periode melalui konfigurasi terpusat, misalnya `1 bulan`, `3 bulan`, `6 bulan`, dan `12 bulan`. Daftar ini harus mudah diedit/dihapus sesuai periode yang benar-benar disediakan Orbyte. Jangan mengunci harga berdasarkan periode sebelum daftar harga resmi tersedia.

Setelah pilihan periode dikirim, Orbyte memeriksa cakupan pekerjaan, mengonfirmasi biaya, lalu pelanggan melakukan pembayaran setelah mendapatkan konfirmasi. Jangan membuat pembayaran otomatis di halaman.

### 5.5 Form Web Consulting

Alur wajib: **Ajukan jadwal -> konfirmasi biaya**.

Field yang disarankan:

- Nama pemesan.
- Nomor WhatsApp.
- Topik konsultasi.
- Penjelasan pertanyaan atau masalah yang ingin dibahas.
- Tanggal yang diinginkan.
- Pilihan jam atau rentang waktu yang diinginkan.
- Metode konsultasi jika opsi ini memang digunakan dan sudah dikonfigurasi.
- Catatan tambahan.

Tanggal/jam yang dipilih adalah **permintaan jadwal**, bukan booking yang otomatis terkonfirmasi. Orbyte tetap perlu mengecek ketersediaan dan mengonfirmasi biaya sebelum jadwal dianggap pasti.

Jangan membuat integrasi kalender atau sistem booking palsu. Jangan menampilkan slot yang seolah-olah real-time jika tidak ada integrasi jadwal.

### 5.6 Ringkasan pesanan

Sebelum pengunjung diarahkan ke WhatsApp, tampilkan ringkasan yang mudah dibaca:

- Jenis layanan.
- Paket/periode/jadwal bila relevan.
- Nama dan nomor kontak.
- Detail kebutuhan.
- Estimasi harga hanya jika ada sumber harga yang valid.
- Catatan bahwa harga/jadwal final menunggu konfirmasi Orbyte.

Pengunjung harus dapat kembali dan mengedit form sebelum mengirim.

### 5.7 Integrasi WhatsApp

Gunakan WhatsApp sebagai jalur komunikasi/pengajuan awal yang sederhana. Nomor WhatsApp Orbyte belum ditentukan di brief ini, jadi **jangan mengarang nomor**.

Buat konfigurasi terpusat, misalnya:

```env
NEXT_PUBLIC_ORBYTE_WHATSAPP_NUMBER=
NEXT_PUBLIC_ORBYTE_CONTACT_EMAIL=
```

- Nomor WhatsApp menggunakan format internasional angka saja tanpa `+`, spasi, tanda kurung, atau tanda hubung. Contoh format Indonesia: `62...` (jangan isi dengan nomor contoh palsu).
- Susun pesan WhatsApp secara otomatis sesuai jenis layanan.
- Encode pesan menggunakan `encodeURIComponent`.
- Arahkan ke `https://wa.me/<nomor>?text=<pesan-yang-sudah-di-encode>`.
- Buka WhatsApp hanya setelah pengguna menekan tombol kirim/lanjut secara langsung.
- Jangan mengklaim pesan sudah terkirim. WhatsApp hanya dibuka dengan draft pesan; pengguna tetap harus menekan tombol Send di WhatsApp.
- Setelah handoff, beri penjelasan singkat seperti **Pesan sudah disiapkan. Periksa kembali lalu kirim melalui WhatsApp.**
- Jangan menyimpan data formulir secara permanen tanpa kebutuhan dan persetujuan.

Jika nomor WhatsApp belum dikonfigurasi:

- Jangan arahkan pengunjung ke nomor acak atau link WhatsApp palsu.
- Tampilkan pemberitahuan yang jelas bahwa kontak WhatsApp belum dikonfigurasi.
- Sediakan fallback untuk menyalin ringkasan pesanan ke clipboard.
- Pastikan tombol fallback bekerja dan tampilkan toast setelah teks berhasil disalin.

Email bersifat opsional dan hanya ditampilkan jika alamat email resmi sudah diisi. Jangan membuat kontak palsu.

### 5.8 Pembayaran

Website ini **tidak memerlukan payment gateway pada tahap awal**. Jangan membuat checkout palsu, QR pembayaran palsu, invoice palsu, atau status "sudah dibayar" tanpa integrasi yang benar.

Peran website hanya menjelaskan alur dan menyiapkan pengajuan. Konfirmasi biaya dan instruksi pembayaran diberikan oleh Orbyte setelah detail kebutuhan dibahas.

---

## 6. Interaksi dan komponen UI

Pastikan setiap komponen interaktif benar-benar berfungsi.

### 6.1 Komponen yang dibutuhkan

- Navbar desktop dan mobile.
- Hero section dengan CTA.
- Service card untuk empat layanan.
- Section proses kerja.
- About section.
- Showcase/mockup section bila relevan.
- FAQ accordion.
- Footer.
- Order type selector.
- Form berbeda untuk masing-masing jenis pesanan.
- Ringkasan pesanan sebelum handoff.
- Toast notification.
- Dialog/alert untuk kondisi penting bila diperlukan.

### 6.2 State dan feedback

Tampilkan feedback untuk:

- Field wajib yang belum diisi.
- Format nomor WhatsApp yang tidak valid.
- URL website/referensi yang formatnya tidak valid jika diisi.
- Perpindahan tahap form.
- Ringkasan siap dikirim.
- WhatsApp berhasil dibuka (pesan masih berupa draft, belum terkirim).
- Nomor WhatsApp belum dikonfigurasi.
- Ringkasan berhasil disalin.
- Kesalahan yang terjadi.

Jangan tampilkan notifikasi sukses sebelum aksi benar-benar berhasil. Gunakan bahasa yang ramah dan jelas.

### 6.3 Aksesibilitas

- Semua input mempunyai label yang jelas.
- Semua tombol bisa digunakan dengan keyboard.
- Focus state terlihat.
- Warna teks memiliki kontras memadai.
- Jangan hanya menggunakan warna untuk menjelaskan error/success.
- Accordion dan menu mobile harus memiliki atribut aksesibilitas yang sesuai.
- Gambar logo memiliki alt text yang tepat, misalnya `Logo Orbyte`.

---

## 7. Teknologi dan aturan implementasi

Gunakan stack berikut kecuali project yang sudah ada memiliki setup setara dan alasan kuat untuk mempertahankannya.

| Area | Teknologi |
|---|---|
| Framework | Next.js 14+ dengan App Router |
| UI | React 18+ |
| Bahasa | TypeScript dengan strict mode |
| Styling | Tailwind CSS |
| UI primitives | shadcn/ui bila membantu konsistensi komponen |
| Icons | Lucide React |
| Form | React Hook Form + Zod + `@hookform/resolvers` |
| Notification | Sonner atau toast system setara |
| State | React state/hooks; Zustand tidak diperlukan kecuali memang ada kebutuhan nyata |
| Backend/database | Tidak wajib untuk MVP ini |

### 7.1 Keputusan arsitektur

Website Orbyte adalah website layanan dan pengajuan pesanan, bukan aplikasi dengan akun pengguna. Karena itu:

- Tidak perlu sign up, login, dashboard pelanggan, atau route protection.
- Tidak perlu tabel `users` atau `tasks` dari template contoh.
- Tidak perlu memasang Supabase/Prisma hanya untuk membuat form pengajuan yang diarahkan ke WhatsApp.
- Tidak perlu menyimpan pengajuan ke database pada MVP awal.
- Jangan membuat backend tiruan yang berpura-pura menyimpan pesanan.

Jika suatu saat dibutuhkan penyimpanan order, admin dashboard, atau pembayaran online, arsitekturnya dapat dikembangkan setelah ada keputusan dan kredensial yang benar.

### 7.2 Prinsip Next.js

- Gunakan App Router.
- Utamakan Server Components untuk bagian yang tidak membutuhkan interaksi.
- Gunakan Client Components hanya untuk form, menu, accordion, dan state interaktif.
- Hindari menjadikan seluruh halaman sebagai Client Component tanpa alasan.
- Gunakan `next/image` untuk aset yang sesuai, atau `<img>` hanya bila ada alasan teknis jelas.
- Gunakan `next/font` atau fallback font yang stabil.
- Simpan metadata SEO pada level layout/page.

### 7.3 Validasi form

Gunakan Zod untuk schema dan React Hook Form untuk pengelolaan form. Buat schema terpisah atau schema terkomposisi untuk empat jenis pesanan agar validasinya sesuai kebutuhan masing-masing.

Validasi harus ramah pengguna: pesan error dalam Bahasa Indonesia, berada dekat input terkait, dan tidak menghapus isian ketika ada kesalahan.

### 7.4 Struktur direktori yang disarankan

Sesuaikan dengan kondisi repo yang sudah ada. Struktur awal yang disarankan:

```text
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   └── pesan/
│       └── page.tsx
├── components/
│   ├── layout/
│   │   ├── navbar.tsx
│   │   └── footer.tsx
│   ├── sections/
│   │   ├── hero-section.tsx
│   │   ├── services-section.tsx
│   │   ├── process-section.tsx
│   │   ├── about-section.tsx
│   │   ├── showcase-section.tsx
│   │   └── faq-section.tsx
│   ├── order/
│   │   ├── order-type-selector.tsx
│   │   ├── standard-website-form.tsx
│   │   ├── custom-website-form.tsx
│   │   ├── maintenance-form.tsx
│   │   ├── consulting-form.tsx
│   │   ├── order-summary.tsx
│   │   └── whatsapp-handoff.tsx
│   └── ui/
├── config/
│   ├── site.ts
│   ├── services.ts
│   └── order-options.ts
├── lib/
│   ├── whatsapp.ts
│   ├── utils.ts
│   └── validation/
│       ├── standard-order.ts
│       ├── custom-order.ts
│       ├── maintenance-order.ts
│       └── consulting-order.ts
└── types/
    └── order.ts

public/
└── brand/
    ├── orbyte-logo.png
    └── orbyte-mark.png
```

Jangan membuat struktur berlebihan. Pisahkan komponen berdasarkan tanggung jawab, bukan hanya untuk memecah file secara paksa.

### 7.5 Kualitas kode

1. Gunakan TypeScript strict dan definisikan tipe yang jelas.
2. Hindari `any`.
3. Buat komponen terfokus dan dapat digunakan ulang.
4. Pisahkan data layanan, harga indikatif, daftar periode, kontak, dan copy yang mudah diubah dari komponen UI.
5. Hindari duplikasi logic penyusunan pesan WhatsApp.
6. Tangani error pada clipboard, validasi, dan navigasi WhatsApp.
7. Jangan menaruh nomor WhatsApp langsung di banyak komponen.
8. Jangan membuat tombol/link yang tidak memiliki aksi.
9. Jangan memakai `href="#"` sebagai placeholder.
10. Jangan meninggalkan console error, warning penting, atau dependency yang tidak digunakan.

---

## 8. Responsivitas

Wajib mobile-first dan diuji setidaknya pada ukuran berikut:

- **Mobile:** 375px.
- **Tablet:** 768px.
- **Desktop:** 1440px.

Pastikan:

- Tidak ada horizontal overflow.
- Navbar mobile bekerja.
- Hero tetap enak dibaca di layar kecil.
- Kartu layanan berubah menjadi layout satu kolom atau grid yang sesuai.
- Form mudah diisi dengan layar sentuh.
- Tombol CTA cukup besar dan mudah ditekan.
- Ringkasan pesanan tetap nyaman dibaca.
- Footer tidak bertumpuk atau keluar layar.
- Logo tidak terdistorsi dan ukurannya sesuai pada semua ukuran layar.

Jangan hanya mengecilkan tampilan desktop untuk mobile; susun ulang spacing dan layout sesuai lebar layar.

---

## 9. SEO dan metadata

Siapkan metadata dasar yang relevan:

- **Title:** `Orbyte - Web Developer & Consultant` atau versi copy yang lebih baik dengan makna sama.
- **Description:** jelaskan layanan pembuatan website, custom website, maintenance, dan konsultasi web.
- Open Graph title, description, dan image jika aset OG tersedia.
- Favicon memakai `orbyte-mark.png`.
- Gunakan heading semantik dengan satu H1 utama.
- Gunakan alt text pada gambar yang informatif.
- Pastikan setiap route penting memiliki metadata yang sesuai.

Jangan mengisi rating, review, lokasi kantor, jam operasional, atau social profile fiktif ke metadata/structured data.

---

## 10. Konfigurasi yang harus mudah diubah

Buat satu sumber konfigurasi agar pengguna dapat mengganti detail tanpa mencari ke banyak file.

Setidaknya sediakan konfigurasi untuk:

- Nomor WhatsApp Orbyte.
- Email kontak (opsional).
- Data layanan.
- Harga indikatif paket website standar.
- Detail paket standar jika nanti sudah ditentukan.
- Opsi periode maintenance.
- Copy hero dan deskripsi layanan bila perlu.

Jangan menyebarkan nilai yang sama ke banyak file.

Contoh `.env.example`:

```env
NEXT_PUBLIC_ORBYTE_WHATSAPP_NUMBER=
NEXT_PUBLIC_ORBYTE_CONTACT_EMAIL=
```

Jangan pernah menulis nomor kontak contoh seolah-olah itu nomor resmi Orbyte. Jika pengguna belum menyediakan kontak, biarkan kosong dan jalankan fallback yang sudah ditentukan.

---

## 11. Batasan konten dan klaim

Hal-hal berikut tidak boleh dibuat-buat:

- Nama klien atau partner.
- Testimoni pelanggan.
- Jumlah proyek selesai.
- Rating atau statistik performa.
- Alamat kantor.
- Nomor WhatsApp/email.
- Harga layanan selain harga indikatif yang sudah disebutkan.
- Lama pengerjaan yang dijamin.
- Persentase DP.
- Garansi, jumlah revisi, atau kebijakan refund.
- Fitur paket yang belum disepakati.

Informasi yang belum ada harus dibuat dapat diedit dan ditandai sebagai hal yang perlu dikonfirmasi, bukan diisi dengan klaim fiktif.

---

## 12. Tahapan pengerjaan

Kerjakan proyek secara bertahap, tetapi tujuan akhirnya tetap website yang lengkap dan dapat diuji.

### Phase 1 - Audit dan fondasi project

1. Periksa isi repository terlebih dahulu.
2. Identifikasi framework, package manager, dan struktur yang sudah ada.
3. Jangan menghapus atau menimpa file project yang ada tanpa alasan.
4. Siapkan konfigurasi dasar, font, design tokens, folder, dan aset logo.
5. Pastikan project dapat dijalankan sebelum melanjutkan.

### Phase 2 - Landing page dan design system

1. Buat navbar, hero, layanan, proses, tentang, showcase opsional, FAQ, dan footer.
2. Terapkan konsep Bright Modern Tech Studio.
3. Gunakan aset logo asli.
4. Pastikan semua anchor, menu, dan CTA bekerja.

### Phase 3 - Sistem pemesanan

1. Buat halaman `/pesan`.
2. Buat pemilihan jenis layanan.
3. Buat form yang berbeda untuk empat jenis pesanan.
4. Tambahkan validasi.
5. Buat ringkasan sebelum pengiriman.
6. Implementasikan WhatsApp handoff dan fallback clipboard.
7. Periksa agar tidak ada alur yang mengklaim pembayaran atau pengiriman berhasil padahal belum.

### Phase 4 - Quality assurance

1. Jalankan lint/type check/build sesuai script yang tersedia.
2. Perbaiki error dan warning yang relevan.
3. Uji semua jalur CTA dan query parameter.
4. Uji form valid/invalid.
5. Uji fallback jika nomor WhatsApp kosong.
6. Uji penyusunan pesan untuk empat jenis layanan.

### Phase 5 - Polish dan responsivitas

1. Periksa tampilan 375px, 768px, dan 1440px.
2. Perhalus spacing, tipografi, warna, dan state interaktif.
3. Periksa aksesibilitas dasar dan reduced motion.
4. Pastikan logo tetap proporsional.
5. Bersihkan komponen, import, dan dependency yang tidak digunakan.

**Jangan berhenti setelah Phase 1 atau hanya membuat tampilan statis.** Lanjutkan seluruh phase sampai MVP selesai. Berhenti untuk meminta keputusan hanya jika benar-benar ada hal yang tidak bisa diputuskan dengan aman, seperti perubahan data kontak resmi, integrasi pembayaran, atau tindakan yang berisiko merusak file yang sudah ada. Untuk detail visual kecil, ambil keputusan desain yang paling konsisten dengan brief ini.

---

## 13. Checklist penerimaan akhir

Website dianggap selesai jika seluruh poin penting berikut terpenuhi.

### Brand dan desain

- [ ] Logo asli Orbyte digunakan, bukan dibuat ulang.
- [ ] Tampilan utama terang dan sesuai konsep Bright Modern Tech Studio.
- [ ] Warna, tipografi, radius, border, dan spacing konsisten.
- [ ] Tidak ada visual/claim generik yang tidak relevan.

### Konten

- [ ] Orbyte dijelaskan sebagai Web Developer & Consultant.
- [ ] Empat layanan utama tampil dengan jelas.
- [ ] Alur pembelian tiap layanan sama dengan spesifikasi.
- [ ] Harga indikatif standar ditampilkan sebagai estimasi, bukan harga final.
- [ ] Tidak ada testimoni, klien, statistik, atau kontak fiktif.

### Pemesanan

- [ ] Semua CTA layanan membuka jenis pesanan yang benar.
- [ ] Form Paket Website Standar tersedia.
- [ ] Form Custom Website tersedia.
- [ ] Form Maintenance tersedia.
- [ ] Form Web Consulting tersedia.
- [ ] Validasi form berfungsi.
- [ ] Ringkasan pesanan dapat ditinjau sebelum dikirim.
- [ ] Pesan WhatsApp disusun sesuai jenis pesanan.
- [ ] Pengguna tetap harus mengirim pesan sendiri dari WhatsApp.
- [ ] Fallback clipboard berfungsi saat nomor WhatsApp belum diatur.
- [ ] Tidak ada checkout atau status pembayaran palsu.

### Teknis

- [ ] Project dapat dijalankan dengan instruksi yang jelas.
- [ ] TypeScript tidak memiliki error.
- [ ] Build berhasil.
- [ ] Tidak ada tombol mati atau link `#` yang tidak berguna.
- [ ] Tidak ada error console utama.
- [ ] Layout diuji pada 375px, 768px, dan 1440px.
- [ ] Metadata dan favicon sudah diatur.

---

## 14. Instruksi terakhir untuk coding agent

Bertindaklah sebagai senior frontend engineer sekaligus UI/UX designer. Bangun website Orbyte berdasarkan brief ini dengan keputusan desain yang matang.

Prioritas tertinggi:

1. **Logo Orbyte harus menggunakan aset asli persis seperti file yang disediakan.**
2. **Website harus terang, modern, rapi, dan terasa seperti tech studio profesional.**
3. **Empat layanan serta alur pemesanannya harus benar dan mudah dipahami.**
4. **Form pemesanan harus berfungsi dan menghasilkan pesan WhatsApp yang sesuai.**
5. **Jangan mengarang informasi bisnis, harga, kontak, atau klaim.**
6. **Kode harus rapi, responsif, dapat dijalankan, dan mudah dikembangkan.**

Sebelum menyatakan selesai, jalankan pemeriksaan teknis yang tersedia dan laporkan secara singkat:

- Apa saja halaman/fitur yang berhasil dibuat.
- File konfigurasi yang perlu diisi pengguna (terutama nomor WhatsApp).
- Perintah untuk menjalankan project.
- Hasil lint, type check, dan build.
- Hal yang masih membutuhkan data/keputusan dari pengguna.

**Mulai dengan memeriksa repository dan aset yang disediakan, lalu implementasikan website sampai checklist penerimaan terpenuhi.**
