# Website Disporapar Kalimantan Barat (multi-page)

Situs statis: setiap halaman adalah file HTML sendiri, memakai CSS dan JavaScript bersama.
Cocok untuk GitHub Pages (tanpa build, tanpa server).

## Struktur
```
index.html                  Beranda (hero, kalender event, Event Mendatang, destinasi populer)
tentang.html                Tentang
wilayah.html                Daftar kota dan kabupaten
wilayah-detail.html?w=      Destinasi per wilayah        (contoh: ?w=sintang)
jelajahi.html[?k=]          Telusuri semua destinasi     (contoh: ?k=hotel)
destinasi.html?id=          Detail destinasi             (contoh: ?id=danau-sentarum)
event.html?id=              Detail event
kontak.html                 Kontak
login.html / daftar.html    Akun pengguna / admin
bookmark.html               Bookmark pengguna
rencana.html                Rencana perjalanan pengguna (desain Equator Heritage Tourism; isi dari database lokal)
assets/css/itinerari.css    Gaya halaman Rencana (token dari DESIGN.md)
assets/js/itinerari.js      Logika halaman Rencana (hari, jadwal, peta, anggaran, rekomendasi)
admin.html                  Dashboard admin
admin-destinasi.html        Kelola destinasi
admin-destinasi-form.html   Tambah / edit destinasi      (edit: ?id=)
admin-event.html            Kelola event
admin-event-form.html       Tambah / edit event          (edit: ?id=)
admin-pesan.html            Pesan masuk dari formulir Kontak (Baru / Belum Dibaca / Telah Dibaca; khusus Master)
404.html                    Halaman tidak ditemukan
assets/css/style.css        Gaya bersama
assets/js/app.js            Logika bersama (render, akun, bookmark, rencana, kalender, admin)
assets/js/a11y.js            Menu aksesibilitas (tidak dimuat di halaman admin)
assets/css/a11y.css         Gaya menu aksesibilitas dan semua mode tampilan
assets/img/                 Logo, favicon, dan ikon aksesibilitas
images/                     Foto (lihat PANDUAN-GAMBAR.md)
```

## Memasang di GitHub Pages
1. Hapus `index.html` lama di repo (versi satu halaman).
2. Unggah **seluruh isi** folder ini ke root repo (semua file `.html`, folder `assets` dan `images`).
3. Settings → Pages → Deploy from a branch → `main` / root. Tunggu 1–2 menit.

Tautan lama berbentuk `index.html#d-danau-sentarum` otomatis dialihkan ke `destinasi.html?id=danau-sentarum`.

## Menjalankan di komputer
Jangan buka lewat `file://`; jalankan server sederhana di folder ini:
`python3 -m http.server 8000` lalu buka `http://localhost:8000`.

## Catatan
- Akun, bookmark, rencana, event, dan perubahan destinasi tersimpan di browser (localStorage), belum dibagikan antar pengunjung.
- Sesi admin berlaku selama tab dibuka (sessionStorage). Login admin saat ini hanya demo.
- Untuk data bersama dan login yang aman diperlukan backend (mis. Supabase atau Firebase).

- Event: gambar bisa ditautkan di form admin (tautan atau path) atau otomatis dari `images/event/<id-event>.jpg`.
- Halaman Beranda adalah `index.html` (GitHub Pages memakainya sebagai halaman utama).

## Menu aksesibilitas
Tombol di tepi kiri layar (atau tekan Alt + A) membuka panel: ukuran teks, jarak huruf/kata/baris, perataan teks, font mudah dibaca, sorot tautan dan judul, kontras (tinggi/gelap/terang), filter warna (balik warna, hitam putih, saturasi), hentikan animasi, sembunyikan gambar, kursor besar, panduan dan masker baca, sorot fokus keyboard, dan baca teks dengan suara. Ada juga tautan "Lewati ke konten utama" untuk pengguna keyboard. Pengaturan disimpan di browser dan berlaku di semua halaman publik; halaman admin tidak memuatnya.

## Halaman Rencana
Isi diambil dari localStorage: destinasi (`dst2`, termasuk harga, jam buka, koordinat), akun/rencana/bookmark pengguna (`usr`). Setiap rencana menyimpan hari (`dy`), jam dan durasi tiap tujuan (`dm`), dan batas anggaran (`lim`). Tujuan yang ditambahkan dari halaman destinasi (+ Rencana) otomatis masuk ke Hari 1. Jarak dihitung garis lurus; peta memakai Leaflet + OpenStreetMap.

## Akun admin: Master dan Admin Daerah
- Akun staf disimpan di localStorage (`stf`); password di-hash SHA-256 dengan salt per akun. Login lewat tab **Admin** di halaman Login.
- Akun awal (dibuat otomatis saat pertama login admin): **admin / admin123** dengan peran Master. Segera ganti password-nya di **Admin → Akun**.
- **Master** mengakses semuanya: seluruh destinasi, event, dashboard, dan **Pusat Akun** (`admin-akun.html`, `admin-akun-form.html`) untuk menambah, mengubah, mereset password, dan menghapus akun.
- **Admin Daerah** terikat satu kabupaten/kota. Hanya melihat, menambah, mengubah, dan menghapus destinasi serta event di daerahnya. Wilayah di form dikunci ke daerahnya, dan dashboard hanya menghitung data daerahnya.
- Event punya kolom daerah (`rg`). Event lama tanpa daerah dianggap milik daerah destinasi terkait (jika ada), selain itu dianggap umum dan hanya bisa diubah Master.
- Catatan keamanan: situs ini statis tanpa server, jadi pembatasan akses hanya berlaku di antarmuka dan bisa dilewati oleh orang yang membuka DevTools. Untuk keamanan sungguhan, pindahkan autentikasi dan otorisasi ke backend.

## Video galeri destinasi
- Admin: kolom **Video galeri** di form destinasi, satu tautan per baris (`Judul | Tautan` atau tautan saja). Mendukung YouTube, Vimeo, dan file `.mp4/.webm/.ogg`.
- File video yang diunggah ke `images/destinasi/<id>/` ikut tampil otomatis.
- Di halaman detail destinasi, bagian Galeri menampilkan thumbnail video. Klik membuka lightbox: tombol tutup, Esc, panah kiri/kanan untuk berpindah, fokus terkunci di dalam dialog, dan video berhenti saat ditutup.

## Transisi halaman
Saat link diklik, konten (`#app`) fade out 1 detik, halaman dimuat, lalu fade in 1 detik saat konten siap. Header dan footer tidak ikut berubah. Tanpa library; mati otomatis pada mode "hentikan animasi" dan `prefers-reduced-motion`.

## Paginasi
Maksimal 8 kartu per halaman (Yang Sedang Hits, Telusuri, Wilayah, Bookmark, Event Mendatang). Nomor halaman dan filter disimpan di URL (`?p=2`) sehingga tombol Back kembali ke halaman yang sama.

## Bahasa
Bahasa sumber: Indonesia. Terjemahan memakai Google Translate (widget dimuat hanya saat bahasa selain Indonesia dipilih; pilihan disimpan lewat cookie `googtrans`). Pilihan: Indonesia, Inggris, Melayu (Malaysia/Brunei), Thai, Vietnam, Filipino, Khmer, Lao, Myanmar, Mandarin (Singapura). Bendera: paket flag-icons (MIT, dimuat dari jsDelivr).


## Pesan dari halaman Kontak
Pesan disimpan di `localStorage` (kunci `msg`) pada browser yang dipakai, sama seperti data destinasi, event, dan akun. Artinya pesan dari pengunjung hanya muncul di admin pada browser/perangkat yang sama. Untuk menerima pesan dari perangkat pengunjung mana pun diperlukan layanan server (mis. Firebase, Supabase, atau Formspree).

## Laporan bulanan Dashboard (PDF)
Setiap akun admin punya patokan waktu sendiri (disimpan di `localStorage`, kunci `rpt_<username>`). Saat Admin membuka website dan sudah lewat satu bulan dari patokan, laporan PDF dibuat otomatis dan diunduh, lalu disimpan di arsip (maks. 12) pada Dashboard. Patokan pertama dibuat saat admin pertama kali membuka website setelah login. Tombol "Buat laporan sekarang" membuat laporan manual tanpa mengubah jadwal bulanan. Setiap laporan menyimpan cuplikan angka (kunci `rph_<username>`) sehingga laporan berikutnya bisa dibandingkan dengan bulan lalu dan tahun lalu (kolom tahun lalu baru terisi setelah ada riwayat setahun; selama belum ada tampil "–"). Logo Akcaya dan Disporapar tertanam di PDF (konstanta `LGO` di `assets/js/app.js`). PDF dibuat langsung di browser tanpa pustaka luar. Karena situs ini statis, laporan hanya dibuat saat ada admin yang membuka website (tidak ada server yang berjalan sendiri).

## Validasi form
Aturan isian ada di tabel `FVR` pada `assets/js/app.js` (telepon & harga: angka saja; email, tautan Instagram/Facebook/YouTube, koordinat, jam event, tanggal, nama, username, panjang maksimum).
