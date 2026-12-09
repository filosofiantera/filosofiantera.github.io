# Blog tulisan: panduan pasang dan menulis

Web ini jalan gratis di **GitHub Pages**. Alamatnya nanti: `https://USERNAME.github.io`
(USERNAME = nama akun GitHub kamu). File ini tidak ikut tampil di web.

## 1. Pasang (sekali saja, sekitar 10 menit)

1. **Bikin akun GitHub** di https://github.com/signup.
   Nama akun (username) jadi alamat webmu, jadi pilih yang rapi, misalnya `rakapratama`
   untuk `rakapratama.github.io`. Pakai huruf kecil, angka, atau tanda minus.
2. **Bikin repository baru**: klik **+** di kanan atas, lalu **New repository**.
   - Repository name: `USERNAME.github.io` (ganti USERNAME dengan username kamu, persis sama).
   - Pilih **Public**, lalu klik **Create repository**.
3. **Upload file web**: di halaman repository yang masih kosong, klik **uploading an existing file**.
   Buka folder ini di File Explorer, pilih semua isinya (Ctrl+A), lalu seret ke halaman GitHub.
   Pastikan folder `_layouts`, `_includes`, dan `assets` ikut. Klik **Commit changes**.
4. Tunggu 1-2 menit, lalu buka `https://USERNAME.github.io`.
   Kalau belum muncul, buka **Settings**, lalu **Pages**: Source harus **Deploy from a branch**,
   branch **main**, folder **/ (root)**.

## 2. Pasang nama dan profilmu

Di GitHub, buka file `_config.yml`, klik ikon pensil, lalu isi bagian IDENTITAS:
`title` (nama besar di kepala web), `author`, `tagline`, `description`.
Klik **Commit changes**. Web berubah dalam 1-2 menit.

Bio, email, Instagram, X, dan cerita tentang dirimu diisi lewat panel admin (bagian 3):
**Halaman dan profil**, lalu **Profil** atau **Halaman Tentang**.

## 3. Meja Tulis (cara paling mudah, tanpa GitHub)

Buka `https://filosofiantera.github.io/meja/` (simpan sebagai bookmark, atau di HP: menu browser, **Tambahkan ke layar utama**). Halaman ini terbuka dengan akun Google pemilik web, jadi tidak perlu masuk GitHub. Orang lain yang membukanya ditolak oleh Google.

Di Meja Tulis kamu bisa menulis, mengubah, dan menghapus tulisan, menyimpan draf, membuat buku dan bab, menyisipkan gambar, dan melihat pratinjau. Setelah **Terbitkan**, Meja Tulis memberi tahu saat tulisannya sudah tayang (biasanya 1-2 menit). Yang sedang diketik tersimpan di perangkat sampai dikirim, jadi tidak hilang kalau sinyal putus.

Pertama kali dibuka, Meja Tulis minta satu kunci GitHub (sekali saja; langkahnya ada di layar). Kalau suatu hari kuncinya ditolak atau kedaluwarsa, buka **Pengaturan** di Meja Tulis lalu **Ganti kunci**.

Format menulis: baris baru tetap baris baru (aman untuk puisi), baris kosong memisahkan paragraf atau bait, tombol **B**/**I** untuk tebal/miring, **Subjudul**, **Kutipan**, dan **Jeda** (tiga bintang pemisah adegan).

Kode Meja Tulis (Google Apps Script) ada di PC ini: `C:Userssayonsitesmeja-tulis`.

## 3b. Panel admin (untuk Instagram, profil, dan halaman Tentang)

Buka `https://filosofiantera.github.io/admin/` dan simpan sebagai bookmark. Di sana kamu bisa menambah, mengubah, dan menghapus tulisan, buku, bab, unggahan Instagram, halaman Tentang, dan profil lewat form biasa. Setiap kali kamu klik **Save**, web berubah sendiri dalam 1-2 menit.

**Siapa yang bisa masuk:** hanya akun GitHub yang punya akses tulis ke repository web ini. Pengunjung lain hanya melihat halaman masuk dan tidak bisa menyimpan apa pun.

**Masuk pertama kali (sekali per browser):**

1. Di halaman admin, klik **Sign In Using Access Token**, lalu klik tautan **GitHub user settings page**.
2. Di GitHub: bagian *Repository access* pilih **Only select repositories**, lalu pilih repository web ini. Izin *Contents* sudah terisi **Read and write**. Atur *Expiration* sesuai keinginan.
3. Klik **Generate token**, salin tokennya, tempel di halaman admin, lalu klik **Sign In**.

Token tersimpan di browser itu saja. Jangan bagikan token ke siapa pun. Kalau token kedaluwarsa atau kamu pindah browser, buat token baru dengan cara yang sama.

**Menambah admin lain:** di GitHub, buka repository web ini, **Settings**, **Collaborators**, lalu undang akun GitHub orangnya. Setelah undangannya diterima, ia membuat tokennya sendiri dengan langkah di atas. Untuk mencabut akses, hapus orangnya dari daftar Collaborators.

**Tips menulis di panel admin:**
- Enter membuat paragraf baru. Shift+Enter membuat baris baru dalam satu bait (penting untuk puisi).
- Matikan **Tampilkan di web** untuk menyimpan tulisan atau bab sebagai draf yang belum tampil.
- Bab baru: pilih bukunya, isi judul, lalu nomor urut (Prakata 0, bab pertama 1, dan seterusnya).

## 4. Menulis lewat GitHub (cara lama, tetap bisa)

**Cara cepat:** buka `https://USERNAME.github.io/tulis/` (simpan sebagai bookmark).
Isi judul, rubrik, dan tanggal, lalu klik **Buka editor di GitHub**. Tulis isinya di bawah
garis `---` yang kedua, lalu klik **Commit changes**.

**Cara manual:** buka folder `_posts` di GitHub, klik **Add file**, lalu **Create new file**.
Nama file harus berpola `TAHUN-BULAN-TANGGAL-judul-singkat.md`, misalnya
`2026-12-10-kereta-pagi.md`. Isinya:

```
---
title: "Kereta pagi"
kategori: "Esai"
ringkasan: "Satu-dua kalimat yang tampil di bawah judul (boleh dihapus)."
---

Isi tulisan di sini.
```

Contoh lengkap semua format ada di `_drafts/contoh-format-tulisan.md` (folder `_drafts` tidak tampil di web).

**Format:** baris kosong memisahkan paragraf; baris baru tetap jadi baris baru (aman untuk puisi);
`**tebal**`, `*miring*`, `## Subjudul`, `> kutipan`, dan `***` di baris sendiri untuk jeda adegan.
Rubrik `Puisi` otomatis tidak memakai huruf awal besar.

**Menu Edukasi** (`/edukasi/`) menampilkan semua tulisan dengan rubrik `Edukasi`. Untuk mengisinya, cukup pilih rubrik Edukasi saat menulis di Meja Tulis. Nama rubriknya diatur di `_config.yml` (`rubrik_edukasi`).

Daftar rubrik (Esai, Cerpen, Puisi, dan yang kamu tambahkan) ada di `_data/rubrik.yml`. Paling mudah mengubahnya lewat Meja Tulis: **Pengaturan**, bagian **Rubrik** (tambah, hapus, atau naikkan urutan). Urutannya dipakai di beranda dan arsip; rubrik baru muncul di web setelah ada tulisan yang memakainya.

**Ubah atau hapus tulisan:** buka file-nya di folder `_posts`, klik ikon pensil untuk mengubah,
atau menu titik tiga lalu **Delete file** untuk menghapus.

## 5. Menulis buku

Menu **Buku** berisi naskah panjang yang dibaca bab demi bab. Setiap buku punya sampul, sinopsis, dan daftar isi yang tersusun sendiri.

**Cara termudah:** buka `alamatwebmu/tulis/`, pilih tab:

- **Buku baru**: isi judul, ringkasan satu kalimat, status, dan sinopsis. Tersimpan di folder `_buku`.
- **Bab baru**: pilih bukunya, jenis (Bab, Prakata, atau Epilog), dan judul bab. Nomor urut terisi otomatis. Tersimpan di folder `_bab/nama-buku/`.

**Susunan sebuah buku:**

1. Buku: judul, ringkasan, sinopsis.
2. Prakata (opsional): nomor `0`, tampil paling atas.
3. Bab-bab: nomor `1`, `2`, `3`, dan seterusnya, tampil sebagai Bab I, II, III.
4. Epilog (opsional): nomor setelah bab terakhir.
5. Tamat: ubah `status` di file buku menjadi `"Selesai"`.

**Format file bab** (contoh `_bab/rumah-di-ujung-hujan/01-atap-yang-bocor.md`):

```
---
title: "Atap yang bocor"
buku: "rumah-di-ujung-hujan"
bab: 1
---

Isi bab di sini.
```

`buku` harus sama dengan nama file bukunya (tanpa `.md`). Untuk Prakata atau Epilog, tambahkan baris `label: "Prakata"` atau `label: "Epilog"`. Bab yang belum siap dibaca: tambahkan `published: false`.

## 6. Instagram

Menu **Instagram** menampilkan unggahan akun Instagram-mu di dalam web. Setiap unggahan punya halaman sendiri: sampul, caption lengkap sebagai tulisan, tagar, dan tombol putar video. Video diambil dari Instagram saat tombolnya ditekan. Kalau musiknya dari pustaka musik Instagram, Instagram mungkin meminta pembaca menonton di aplikasinya.

**Menambah unggahan baru:** buka `alamatwebmu/tulis/#ig`, tempel link unggahan (di Instagram: Bagikan, lalu Salin tautan), isi tanggal, tempel caption. Tagar dipisahkan otomatis. Tersimpan di folder `_ig`, satu file per unggahan.

Unggahan baru memakai sampul kain otomatis. Kalau mau pakai sampul asli, unggah gambarnya ke folder `assets/ig/` dengan nama `KODE.jpg` (kode = bagian link setelah `/reel/`), lalu tambahkan baris `image: "/assets/ig/KODE.jpg"` di bagian atas file unggahan.

Nama, bio, dan foto profil di halaman Instagram diatur di panel admin: **Halaman dan profil**, lalu **Profil**.

## 7. Supaya mudah ditemukan di Google

Web ini sudah menyiapkan semua yang dibaca Google: judul dan deskripsi tiap halaman, peta situs (`/sitemap.xml`), `robots.txt`, data terstruktur, logo, dan gambar pratinjau saat tautan dibagikan. Deskripsi utama web ada di `_config.yml` (`description`); ringkasan tiap tulisan diisi di panel admin.

**Daftarkan ke Google Search Console (sekali saja):**

1. Buka https://search.google.com/search-console dan masuk dengan akun Google.
2. Pilih jenis properti **Awalan URL**, isi `https://filosofiantera.github.io/`, lalu **Lanjutkan**.
3. Pilih cara verifikasi **Tag HTML** dan salin kode di dalam `content="..."`.
4. Tempel kode itu di `_config.yml`, di bawah baris `social`:
   ```yaml
   webmaster_verifications:
     google: "KODE_DARI_GOOGLE"
   ```
   Tunggu 1-2 menit sampai web diperbarui, lalu klik **Verifikasi** di Search Console.
5. Di menu **Peta situs**, isi `sitemap.xml` lalu klik **Kirim**.

Google biasanya mulai menampilkan web baru dalam beberapa hari sampai beberapa minggu. Yang paling membantu setelah itu: pasang alamat web di bio Instagram, menulis secara rutin, dan mengisi ringkasan setiap tulisan.

## 8. Nanti kalau mau domain sendiri (berbayar)

Beli domain (misalnya `.com` atau `.my.id`), lalu di **Settings**, **Pages**, isi **Custom domain**
dan ikuti petunjuk DNS dari GitHub. Web ini tidak perlu diubah.
