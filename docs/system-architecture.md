# System Architecture

## 1. Architecture Overview

Aplikasi pemesanan tiket bioskop menggunakan **Client-Server Architecture**. Sistem terdiri dari frontend sebagai antarmuka pengguna, backend sebagai pemroses logika bisnis, dan database sebagai penyimpanan data.

Backend dibangun sebagai satu aplikasi menggunakan Express.js yang menyediakan REST API untuk komunikasi dengan frontend.

## 2. Technology Stack

| Component         | Technology       | Description                                          |
| ----------------- | ---------------- | ---------------------------------------------------- |
| Frontend          | React            | Membangun antarmuka aplikasi.                        |
| Build Tool        | Vite             | Menjalankan dan membangun aplikasi frontend.         |
| CSS Framework     | Tailwind CSS     | Mengatur tampilan dan styling aplikasi.              |
| Backend Runtime   | Node.js          | Menjalankan aplikasi backend.                        |
| Backend Framework | Express.js       | Menangani HTTP request dan menyediakan REST API.     |
| Database          | MySQL/MariaDB    | Menyimpan data aplikasi.                             |
| Payment Gateway   | To Be Determined | Layanan eksternal untuk memproses pembayaran online. |

## 3. System Components

### 3.1 Frontend

Frontend merupakan bagian aplikasi yang berinteraksi langsung dengan pengguna.

Teknologi:

- React
- Vite
- Tailwind CSS

Tanggung jawab:

- Menampilkan informasi film dan jadwal tayang.
- Menyediakan halaman registrasi dan login.
- Menyediakan antarmuka pemesanan tiket dan pemilihan kursi.
- Menampilkan informasi pembayaran.
- Menampilkan E-Ticket dan E-Receipt.
- Menyediakan antarmuka pengelolaan data untuk Admin.

### 3.2 Backend

Backend merupakan bagian yang menangani pemrosesan permintaan dan logika bisnis aplikasi.

Teknologi:

- Node.js
- Express.js

Tanggung jawab:

- Authentication dan Authorization.
- Pengelolaan data film, genre, studio, jenis studio, kursi, dan jadwal.
- Pemrosesan pemesanan tiket.
- Pengelolaan status pembayaran.
- Penerbitan E-Ticket dan E-Receipt.
- Pengelolaan transaksi dan laporan penjualan.

Backend menyediakan REST API yang digunakan frontend untuk mengakses fungsi aplikasi.

### 3.3 Database

Database digunakan untuk menyimpan dan mengelola data aplikasi secara terstruktur.

Teknologi:

- MySQL/MariaDB

Data yang dikelola meliputi:

- Data pengguna.
- Data film dan genre.
- Data studio dan jenis studio.
- Data kursi.
- Data jadwal tayang.
- Data pemesanan dan transaksi.
- Data pembayaran.
- Data E-Ticket dan E-Receipt.

### 3.4 External Service

Payment Gateway merupakan layanan eksternal yang direncanakan untuk memproses pembayaran online.

Tanggung jawab:

- Memproses pembayaran melalui metode yang tersedia.
- Mengirimkan konfirmasi status pembayaran.
- Memberikan informasi status refund.

Provider dan mekanisme integrasi akan ditentukan pada tahap pengembangan pembayaran.

## 4. System Communication

Komunikasi antar-komponen berlangsung sebagai berikut:

1. Pengguna berinteraksi dengan aplikasi melalui frontend.
2. Frontend mengirimkan HTTP request ke backend melalui REST API.
3. Backend memproses request berdasarkan logika bisnis.
4. Backend berkomunikasi dengan database untuk mengambil atau menyimpan data.
5. Backend mengirimkan HTTP response kepada frontend.
6. Untuk pembayaran online, backend berkomunikasi dengan payment gateway.
7. Payment gateway mengirimkan konfirmasi pembayaran kepada backend.

## 5. Architecture Diagram

```text
+---------------------------+
|          Users            |
|     Guest / User / Admin  |
+-------------+-------------+
              |
              v
+---------------------------+
|         Frontend          |
| React + Vite + Tailwind   |
+-------------+-------------+
              |
          HTTP / REST API
              |
              v
+---------------------------+
|          Backend          |
|       Node.js + Express   |
|                           |
| Routes                    |
| Controllers               |
| Services                  |
| Repositories               |
+------+--------------------+
       |
       +----------------------+
       |                      |
       v                      v
+--------------+    +--------------------+
|   Database   |    |  Payment Gateway   |
| MySQL/MariaDB|    |   External Service |
+--------------+    +--------------------+
```

## 6. Backend Architecture

Backend menggunakan pendekatan Layered Architecture untuk memisahkan tanggung jawab setiap bagian.

| Layer        | Responsibility                           |
| ------------ | ---------------------------------------- |
| Routes       | Mendefinisikan endpoint API.             |
| Controllers  | Menangani HTTP request dan response.     |
| Services     | Menjalankan logika bisnis aplikasi.      |
| Repositories | Menangani komunikasi dan query database. |

Pemisahan layer bertujuan menjaga kode tetap terstruktur, mudah dipelihara, dan lebih mudah dikembangkan.

## 7. Architecture Decisions

1. Frontend dan backend dikembangkan secara terpisah.
2. Frontend berkomunikasi dengan backend melalui REST API.
3. Backend menggunakan satu aplikasi Express.js.
4. Database menggunakan MySQL/MariaDB.
5. Payment Gateway menggunakan layanan eksternal yang akan ditentukan kemudian.
6. Backend menerapkan pemisahan tanggung jawab menggunakan Routes, Controllers, Services, dan Repositories.

## 8. Future Considerations

Beberapa keputusan teknis belum ditentukan dan akan disesuaikan selama pengembangan:

- Provider Payment Gateway.
- Mekanisme autentikasi dan pengelolaan session/token.
- Deployment dan hosting aplikasi.
- Mekanisme integrasi dan keamanan komunikasi dengan Payment Gateway.
