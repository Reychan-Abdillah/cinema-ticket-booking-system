# Data Dictionary

<!--  -->

## Database Penjualan Tiket Bioskop

**Nama Database:** `db_penjualan_tiket_bioskop`

Dokumen ini menjelaskan struktur database, atribut setiap tabel, tipe data, constraint, serta fungsi masing-masing atribut.

---

## 1. Tabel `members`

Menyimpan informasi anggota atau pengguna yang terdaftar dalam sistem.

| Nama Kolom  | Tipe Data   | Constraint   | Deskripsi              |
| ----------- | ----------- | ------------ | ---------------------- |
| id_member   | VARCHAR(10) | PK, NOT NULL | Identitas unik member. |
| nama_member | VARCHAR(50) | NOT NULL     | Nama lengkap member.   |

## 2. Tabel `member_phones`

Menyimpan nomor telepon milik setiap member. Satu member dapat memiliki lebih dari satu nomor telepon.

| Nama Kolom  | Tipe Data   | Constraint       | Deskripsi                                     |
| ----------- | ----------- | ---------------- | --------------------------------------------- |
| id_member   | VARCHAR(10) | PK, FK, NOT NULL | Identitas member yang memiliki nomor telepon. |
| telp_member | VARCHAR(20) | PK, NOT NULL     | Nomor telepon member.                         |

**Relasi:**

- `id_member` mereferensikan `members.id_member`.
- Penghapusan member akan menghapus nomor telepon terkait (ON DELETE CASCADE).

## 3. Tabel `films`

Menyimpan informasi film yang tersedia dalam sistem bioskop.

| Nama Kolom   | Tipe Data    | Constraint                   | Deskripsi                       |
| ------------ | ------------ | ---------------------------- | ------------------------------- |
| kode_film    | INT          | PK, NOT NULL, AUTO_INCREMENT | Identitas unik film.            |
| judul_film   | VARCHAR(100) | NOT NULL                     | Judul film.                     |
| klasifikasi  | INT          | NOT NULL                     | Klasifikasi usia penonton film. |
| durasi_menit | INT          | NOT NULL, CHECK > 0          | Durasi film dalam menit.        |
| sinopsis     | TEXT         | NOT NULL                     | Ringkasan cerita film.          |
| poster_url   | VARCHAR(255) | NOT NULL                     | URL gambar poster film.         |
| trailer_url  | VARCHAR(255) | NOT NULL                     | URL trailer film.               |

## 4. Tabel `film_genres`

Menyimpan genre film. Satu film dapat memiliki beberapa genre.

| Nama Kolom | Tipe Data   | Constraint       | Deskripsi                           |
| ---------- | ----------- | ---------------- | ----------------------------------- |
| kode_film  | VARCHAR(10) | PK, FK, NOT NULL | Identitas film yang memiliki genre. |
| genre      | VARCHAR(50) | PK, NOT NULL     | Nama genre film.                    |

**Relasi:**

- `kode_film` mereferensikan `films.kode_film`.
- Penghapusan film akan menghapus genre terkait (ON DELETE CASCADE).

## 5. Tabel `studio_types`

Menyimpan jenis studio beserta harga tiket yang berlaku untuk jenis studio tersebut.

| Nama Kolom  | Tipe Data     | Constraint          | Deskripsi                            |
| ----------- | ------------- | ------------------- | ------------------------------------ |
| tipe_studio | VARCHAR(10)   | PK, NOT NULL        | Identitas atau nama tipe studio.     |
| harga_tiket | DECIMAL(10,2) | NOT NULL, CHECK > 0 | Harga tiket berdasarkan tipe studio. |

## 6. Tabel `studios`

Menyimpan informasi studio bioskop.

| Nama Kolom  | Tipe Data   | Constraint       | Deskripsi                          |
| ----------- | ----------- | ---------------- | ---------------------------------- |
| kode_studio | VARCHAR(10) | PK, NOT NULL     | Identitas unik studio.             |
| nama_studio | VARCHAR(50) | UNIQUE, NOT NULL | Nama studio yang tidak boleh sama. |
| tipe_studio | VARCHAR(10) | FK, NOT NULL     | Jenis studio yang digunakan.       |

**Relasi:**

- `tipe_studio` mereferensikan `studio_types.tipe_studio`.
- Tipe studio yang masih digunakan tidak dapat dihapus (ON DELETE RESTRICT).

## 7. Tabel `seats`

Menyimpan daftar kursi yang tersedia pada setiap studio.

| Nama Kolom  | Tipe Data   | Constraint       | Deskripsi                           |
| ----------- | ----------- | ---------------- | ----------------------------------- |
| kode_studio | VARCHAR(10) | PK, FK, NOT NULL | Identitas studio pemilik kursi.     |
| no_kursi    | VARCHAR(5)  | PK, NOT NULL     | Nomor atau kode kursi dalam studio. |

**Relasi:**

- `kode_studio` mereferensikan `studios.kode_studio`.
- Penghapusan studio akan menghapus kursi terkait (ON DELETE CASCADE).

**Catatan:** Kombinasi `kode_studio` dan `no_kursi` menjadi identitas unik kursi. Nomor kursi yang sama boleh digunakan di studio berbeda.

## 8. Tabel `schedules`

Menyimpan jadwal penayangan film pada studio tertentu.

| Nama Kolom  | Tipe Data     | Constraint          | Deskripsi                                          |
| ----------- | ------------- | ------------------- | -------------------------------------------------- |
| id_jadwal   | VARCHAR(10)   | PK, NOT NULL        | Identitas unik jadwal tayang.                      |
| tgl_tayang  | DATE          | NOT NULL            | Tanggal penayangan film.                           |
| jam_tayang  | TIME          | NOT NULL            | Waktu mulai penayangan film.                       |
| kode_film   | VARCHAR(10)   | FK, NOT NULL        | Film yang ditayangkan.                             |
| kode_studio | VARCHAR(10)   | FK, NOT NULL        | Studio yang digunakan.                             |
| harga_tiket | DECIMAL(10,2) | NOT NULL, CHECK > 0 | Harga tiket yang ditetapkan untuk jadwal tersebut. |

**Unique Constraint:**

- `(id_jadwal, kode_studio)` memastikan kombinasi tersebut unik dan dapat direferensikan oleh tabel detail transaksi.

**Relasi:**

- `kode_film` mereferensikan `films.kode_film`.
- `kode_studio` mereferensikan `studios.kode_studio`.

## 9. Tabel `transactions`

Menyimpan informasi transaksi pemesanan tiket oleh member.

| Nama Kolom   | Tipe Data     | Constraint           | Deskripsi                        |
| ------------ | ------------- | -------------------- | -------------------------------- |
| no_transaksi | VARCHAR(10)   | PK, NOT NULL         | Nomor unik transaksi.            |
| tgl_beli     | DATE          | NOT NULL             | Tanggal pembelian tiket.         |
| id_member    | VARCHAR(10)   | FK, NOT NULL         | Member yang melakukan transaksi. |
| id_jadwal    | VARCHAR(10)   | FK, NOT NULL         | Jadwal tayang yang dipesan.      |
| total_bayar  | DECIMAL(10,2) | NOT NULL, CHECK >= 0 | Total pembayaran transaksi.      |

**Unique Constraint:**

- `(no_transaksi, id_jadwal)` digunakan sebagai referensi gabungan oleh tabel `transaction_details`.

**Relasi:**

- `id_member` mereferensikan `members.id_member`.
- `id_jadwal` mereferensikan `schedules.id_jadwal`.

## 10. Tabel `transaction_details`

Menyimpan rincian kursi yang dipesan dalam setiap transaksi.

| Nama Kolom   | Tipe Data   | Constraint       | Deskripsi                                |
| ------------ | ----------- | ---------------- | ---------------------------------------- |
| no_transaksi | VARCHAR(10) | PK, FK, NOT NULL | Nomor transaksi pemesanan.               |
| id_jadwal    | VARCHAR(10) | FK, NOT NULL     | Jadwal tayang yang terkait dengan kursi. |
| kode_studio  | VARCHAR(10) | FK, NOT NULL     | Studio tempat kursi berada.              |
| no_kursi     | VARCHAR(5)  | PK, FK, NOT NULL | Nomor kursi yang dipesan.                |

**Primary Key:**

- `(no_transaksi, no_kursi)` mencegah nomor kursi yang sama dicatat dua kali dalam satu transaksi.

**Unique Constraint:**

- `(id_jadwal, kode_studio, no_kursi)` mencegah kursi yang sama dipesan oleh dua transaksi berbeda pada jadwal yang sama.

**Relasi:**

- `(no_transaksi, id_jadwal)` mereferensikan `transactions(no_transaksi, id_jadwal)`.
- `(id_jadwal, kode_studio)` mereferensikan `schedules(id_jadwal, kode_studio)`.
- `(kode_studio, no_kursi)` mereferensikan `seats(kode_studio, no_kursi)`.

---

## Ringkasan Tabel

| No. | Nama Tabel          | Fungsi                                   |
| --- | ------------------- | ---------------------------------------- |
| 1   | members             | Menyimpan data member.                   |
| 2   | member_phones       | Menyimpan nomor telepon member.          |
| 3   | films               | Menyimpan informasi film.                |
| 4   | film_genres         | Menyimpan genre film.                    |
| 5   | studio_types        | Menyimpan jenis studio dan harga tiket.  |
| 6   | studios             | Menyimpan data studio.                   |
| 7   | seats               | Menyimpan daftar kursi setiap studio.    |
| 8   | schedules           | Menyimpan jadwal penayangan film.        |
| 9   | transactions        | Menyimpan data transaksi pemesanan.      |
| 10  | transaction_details | Menyimpan rincian kursi dalam transaksi. |

---

**Catatan:** Data Dictionary ini mendokumentasikan struktur tabel berdasarkan SQL yang digunakan. Dokumentasi ini tidak mencakup tabel pembayaran, akun Admin, e-ticket, dan fitur lain yang belum dimasukkan ke dalam schema database.
