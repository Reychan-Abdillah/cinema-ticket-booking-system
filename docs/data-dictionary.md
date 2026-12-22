# Data Dictionary — Sistem Informasi Penjualan Tiket Bioskop

**Nama Database:** `db_penjualan_tiket_bioskop`

**DBMS:** MySQL (InnoDB)

---

## 1. Tabel `members`

Menyimpan data master pelanggan/anggota yang terdaftar untuk melakukan transaksi pembelian tiket.

| Nama Kolom    | Tipe Data      | Nullable | Key | Default / Extra  | Constraint / Keterangan            |
| ------------- | -------------- | -------- | --- | ---------------- | ---------------------------------- |
| `id_member`   | `INT UNSIGNED` | NO       | PK  | `AUTO_INCREMENT` | Primary key, identitas unik member |
| `nama_member` | `VARCHAR(50)`  | NO       | -   | -                | Nama lengkap member                |
| `telp_member` | `VARCHAR(20)`  | NO       | -   | -                | Nomor telepon aktif member         |

---

## 2. Tabel `films`

Menyimpan data master film yang tersedia atau pernah tayang di bioskop.

| Nama Kolom     | Tipe Data      | Nullable | Key | Default / Extra  | Constraint / Keterangan                             |
| -------------- | -------------- | -------- | --- | ---------------- | --------------------------------------------------- |
| `kode_film`    | `INT`          | NO       | PK  | `AUTO_INCREMENT` | Primary key, identitas unik film                    |
| `judul_film`   | `VARCHAR(100)` | NO       | -   | -                | Judul film                                          |
| `klasifikasi`  | `INT`          | NO       | -   | -                | Klasifikasi/batas usia penonton (misal: 13, 17, 21) |
| `durasi_menit` | `INT`          | NO       | -   | -                | `CHECK (durasi_menit > 0)` (`chk_films_durasi`)     |
| `sinopsis`     | `TEXT`         | NO       | -   | -                | Ringkasan cerita film                               |
| `poster_url`   | `VARCHAR(255)` | NO       | -   | -                | Tautan/lokasi file gambar poster film               |
| `trailer_url`  | `VARCHAR(255)` | NO       | -   | -                | Tautan video trailer film                           |

---

## 3. Tabel `film_genres`

Menyimpan relasi multi-nilai (_one-to-many_) genre untuk setiap film (normalisasi 1NF).

| Nama Kolom  | Tipe Data     | Nullable | Key    | Default / Extra | Constraint / Keterangan                                                  |
| ----------- | ------------- | -------- | ------ | --------------- | ------------------------------------------------------------------------ |
| `kode_film` | `INT`         | NO       | PK, FK | -               | Merujuk ke `films(kode_film)` (`ON DELETE CASCADE`, `ON UPDATE CASCADE`) |
| `genre`     | `VARCHAR(50)` | NO       | PK     | -               | Nama genre film (kombinasi `kode_film, genre` bersifat unik)             |

---

## 4. Tabel `studio_types`

Menyimpan kategori/tipe studio beserta harga dasar tiket untuk masing-masing tipe.

| Nama Kolom       | Tipe Data          | Nullable | Key | Default / Extra  | Constraint / Keterangan                                |
| ---------------- | ------------------ | -------- | --- | ---------------- | ------------------------------------------------------ |
| `id_tipe_studio` | `TINYINT UNSIGNED` | NO       | PK  | `AUTO_INCREMENT` | Primary key, identitas unik tipe studio                |
| `tipe_studio`    | `VARCHAR(30)`      | NO       | UQ  | -                | `UNIQUE`; nama tipe studio (misal: Regular, VIP, IMAX) |
| `harga_tiket`    | `DECIMAL(10,2)`    | NO       | -   | -                | `CHECK (harga_tiket > 0)` (`chk_studio_types_harga`)   |

---

## 5. Tabel `studios`

Menyimpan data master studio fisik yang ada di dalam bioskop.

| Nama Kolom       | Tipe Data           | Nullable | Key | Default / Extra  | Constraint / Keterangan                                                               |
| ---------------- | ------------------- | -------- | --- | ---------------- | ------------------------------------------------------------------------------------- |
| `id_studio`      | `SMALLINT UNSIGNED` | NO       | PK  | `AUTO_INCREMENT` | Primary key, identitas unik studio                                                    |
| `kode_studio`    | `VARCHAR(10)`       | NO       | UQ  | -                | `UNIQUE`; kode singkat studio                                                         |
| `nama_studio`    | `VARCHAR(50)`       | NO       | UQ  | -                | `UNIQUE`; nama studio                                                                 |
| `id_tipe_studio` | `TINYINT UNSIGNED`  | NO       | FK  | -                | Merujuk ke `studio_types(id_tipe_studio)` (`ON DELETE RESTRICT`, `ON UPDATE CASCADE`) |

---

## 6. Tabel `seats`

Menyimpan daftar denah kursi fisik yang dimiliki oleh masing-masing studio.

| Nama Kolom  | Tipe Data           | Nullable | Key    | Default / Extra | Constraint / Keterangan                                                    |
| ----------- | ------------------- | -------- | ------ | --------------- | -------------------------------------------------------------------------- |
| `id_studio` | `SMALLINT UNSIGNED` | NO       | PK, FK | -               | Merujuk ke `studios(id_studio)` (`ON DELETE CASCADE`, `ON UPDATE CASCADE`) |
| `no_kursi`  | `VARCHAR(5)`        | NO       | PK     | -               | Nomor kursi (misal: `A1`, `B10`); unik per studio                          |

---

## 7. Tabel `schedules`

Menyimpan jadwal penayangan film pada studio, tanggal, dan jam tertentu.

| Nama Kolom   | Tipe Data           | Nullable | Key    | Default / Extra  | Constraint / Keterangan                                                         |
| ------------ | ------------------- | -------- | ------ | ---------------- | ------------------------------------------------------------------------------- |
| `id_jadwal`  | `INT UNSIGNED`      | NO       | PK     | `AUTO_INCREMENT` | Primary key, identitas unik jadwal tayang                                       |
| `tgl_tayang` | `DATE`              | NO       | UQ     | -                | Bagian dari `UNIQUE uq_schedules_id_studio (id_studio, tgl_tayang, jam_tayang)` |
| `jam_tayang` | `TIME`              | NO       | UQ     | -                | Bagian dari `UNIQUE uq_schedules_id_studio (id_studio, tgl_tayang, jam_tayang)` |
| `kode_film`  | `INT`               | NO       | FK     | -                | Merujuk ke `films(kode_film)` (`ON DELETE RESTRICT`, `ON UPDATE CASCADE`)       |
| `id_studio`  | `SMALLINT UNSIGNED` | NO       | FK, UQ | -                | Merujuk ke `studios(id_studio)` (`ON DELETE RESTRICT`, `ON UPDATE CASCADE`)     |

**Unique Index Tambahan:**

- `uq_schedules_id_studio (id_studio, tgl_tayang, jam_tayang)` — Mencegah jadwal ganda pada studio, tanggal, dan jam yang sama.
- `uq_schedules_jadwal_studio (id_jadwal, id_studio)` — Menjadi target referensi _composite foreign key_ dari `transaction_details`.

---

## 8. Tabel `transactions`

Menyimpan data _header_ transaksi pembelian tiket oleh member untuk satu jadwal tayang.

| Nama Kolom      | Tipe Data         | Nullable | Key | Default / Extra     | Constraint / Keterangan                                                         |
| --------------- | ----------------- | -------- | --- | ------------------- | ------------------------------------------------------------------------------- |
| `id_transaksi`  | `BIGINT UNSIGNED` | NO       | PK  | `AUTO_INCREMENT`    | Primary key, identitas unik transaksi                                           |
| `no_transaksi`  | `VARCHAR(20)`     | NO       | UQ  | -                   | `UNIQUE`; nomor bukti/kode transaksi                                            |
| `tgl_transaksi` | `DATETIME`        | NO       | -   | `CURRENT_TIMESTAMP` | Tanggal dan waktu transaksi dibuat                                              |
| `id_jadwal`     | `INT UNSIGNED`    | NO       | FK  | -                   | Merujuk ke `schedules(id_jadwal)` (`ON DELETE RESTRICT`, `ON UPDATE CASCADE`)   |
| `id_member`     | `INT UNSIGNED`    | NO       | FK  | -                   | Merujuk ke `members(id_member)` (`ON DELETE RESTRICT`, `ON UPDATE CASCADE`)     |
| `total_bayar`   | `DECIMAL(10,2)`   | NO       | -   | -                   | `CHECK (total_bayar >= 0)` (`chk_transactions_total`); total nominal pembayaran |

**Unique Index Tambahan:**

- `uq_transaction_id_jadwal (id_transaksi, id_jadwal)` — Menjadi target referensi _composite foreign key_ dari `transaction_details` untuk menjaga kesesuaian jadwal antara _header_ dan _detail_.

---

## 9. Tabel `transaction_details`

Menyimpan rincian kursi yang dipesan dalam setiap transaksi sekaligus mengunci agar satu kursi tidak terjual dua kali pada jadwal yang sama.

| Nama Kolom     | Tipe Data           | Nullable | Key        | Default / Extra | Constraint / Keterangan                                                                                           |
| -------------- | ------------------- | -------- | ---------- | --------------- | ----------------------------------------------------------------------------------------------------------------- |
| `id_transaksi` | `BIGINT UNSIGNED`   | NO       | PK, FK     | -               | Bagian dari FK `(id_transaksi, id_jadwal)` ke `transactions(id_transaksi, id_jadwal)`                             |
| `id_jadwal`    | `INT UNSIGNED`      | NO       | FK, UQ     | -               | Bagian dari FK ke `transactions` dan `schedules`; bagian dari `UNIQUE (id_jadwal, no_kursi)`                      |
| `id_studio`    | `SMALLINT UNSIGNED` | NO       | FK         | -               | Bagian dari FK `(id_jadwal, id_studio)` ke `schedules` dan `(id_studio, no_kursi)` ke `seats`                     |
| `no_kursi`     | `VARCHAR(5)`        | NO       | PK, FK, UQ | -               | Bagian dari PK `(id_transaksi, no_kursi)`, FK ke `seats(id_studio, no_kursi)`, dan `UNIQUE (id_jadwal, no_kursi)` |

**Aturan Integritas Penting (`transaction_details`):**

- `pk_transaction_details (id_transaksi, no_kursi)` — Mencegah nomor kursi yang sama masuk dua kali dalam satu transaksi.
- `uq_transaction_details_seat (id_jadwal, no_kursi)` — Mencegah _double booking_ (satu kursi tidak dapat dipesan lebih dari satu kali pada jadwal tayang yang sama).
- `fk_transaction_details_transactions` — `ON DELETE CASCADE`, `ON UPDATE CASCADE`.
- `fk_transaction_details_schedules` — `ON DELETE RESTRICT`, `ON UPDATE CASCADE`.
- `fk_transaction_details_seats` — `ON DELETE RESTRICT`, `ON UPDATE CASCADE`.
