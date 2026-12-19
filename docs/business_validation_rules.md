## 2. Validasi Aturan Bisnis (Business Rules Validation)

### 2.1 Validasi Autentikasi dan Otorisasi

| No. | Skenario Validasi                                                                           | Hasil yang Diharapkan                                          |
| --- | ------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| 1   | Guest melakukan registrasi dengan nama, email, dan password yang valid.                     | Sistem membuat akun baru dengan role User.                     |
| 2   | Guest melakukan registrasi menggunakan email yang sudah terdaftar.                          | Sistem menolak registrasi.                                     |
| 3   | Guest melakukan registrasi tanpa mengisi nama, email, atau password.                        | Sistem menolak registrasi.                                     |
| 4   | User melakukan login menggunakan email dan password yang benar.                             | Sistem mengizinkan User masuk ke aplikasi.                     |
| 5   | User melakukan login menggunakan email atau password yang salah.                            | Sistem menolak login.                                          |
| 6   | Guest mencoba melakukan pemesanan tiket tanpa login.                                        | Sistem menolak akses pemesanan tiket.                          |
| 7   | Guest mencoba mengakses fitur pengelolaan aplikasi.                                         | Sistem menolak akses.                                          |
| 8   | Admin melakukan login menggunakan akun yang disediakan sistem dengan kredensial yang benar. | Sistem mengizinkan Admin masuk ke aplikasi.                    |
| 9   | Admin mencoba membuat akun baru melalui aplikasi.                                           | Sistem menolak karena Admin tidak memiliki hak pembuatan akun. |
| 10  | User mencoba mengakses fitur khusus Admin.                                                  | Sistem menolak akses.                                          |
| 11  | User atau Admin melakukan logout.                                                           | Sistem mengakhiri sesi akun yang sedang digunakan.             |

### 2.2 Validasi Penelusuran Film

| No. | Skenario Validasi                            | Hasil yang Diharapkan                                                                                                                           |
| --- | -------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Guest, User, atau Admin membuka daftar film. | Sistem menampilkan film yang memiliki jadwal tayang.                                                                                            |
| 2   | Pengguna membuka detail film.                | Sistem menampilkan informasi film yang tersedia, termasuk judul, poster, klasifikasi usia, genre, durasi, sinopsis, trailer, dan jadwal tayang. |
| 3   | Pengguna mencari film berdasarkan judul.     | Sistem menampilkan film yang sesuai dengan kata kunci pencarian.                                                                                |
| 4   | Pengguna memfilter film berdasarkan genre.   | Sistem menampilkan film sesuai genre yang dipilih.                                                                                              |
| 5   | Film tidak memiliki jadwal tayang.           | Sistem tidak menampilkan film tersebut dalam daftar film yang tersedia.                                                                         |

### 2.3 Validasi Pemesanan Tiket

| No. | Skenario Validasi                                                                | Hasil yang Diharapkan                                                    |
| --- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| 1   | Guest mencoba melakukan pemesanan tiket.                                         | Sistem menolak permintaan pemesanan.                                     |
| 2   | User memilih kursi yang masih tersedia pada jadwal tayang tertentu.              | Sistem mengizinkan kursi dipilih.                                        |
| 3   | User memilih kursi yang sudah ditahan oleh User lain pada jadwal yang sama.      | Sistem menolak pemilihan kursi.                                          |
| 4   | User memilih kursi yang sudah terjual pada jadwal yang sama.                     | Sistem menolak pemilihan kursi.                                          |
| 5   | Dua User mencoba memesan kursi yang sama pada jadwal yang sama secara bersamaan. | Sistem hanya mengizinkan satu pemesanan berhasil.                        |
| 6   | User memilih lebih dari satu kursi dalam satu transaksi.                         | Sistem mengizinkan pemesanan beberapa kursi dalam satu transaksi.        |
| 7   | User berhasil membuat pemesanan.                                                 | Sistem menahan kursi yang dipilih selama 10 menit.                       |
| 8   | Pembayaran gagal ketika masa penahanan kursi masih berlaku.                      | Sistem tetap menahan kursi dan mengizinkan percobaan pembayaran kembali. |
| 9   | Pembayaran berhasil sebelum masa penahanan kursi berakhir.                       | Sistem menetapkan kursi sebagai terjual.                                 |
| 10  | Masa penahanan kursi berakhir tanpa pembayaran berhasil.                         | Sistem melepaskan kursi dan mengembalikannya menjadi tersedia.           |
| 11  | User membatalkan pemesanan sebelum pembayaran berhasil.                          | Sistem membatalkan pemesanan dan langsung melepaskan kursi yang ditahan. |
| 12  | User mencoba mengubah pilihan kursi setelah pemesanan dibuat.                    | Sistem menolak perubahan pilihan kursi.                                  |
| 13  | User membatalkan pemesanan dan ingin mengganti pilihan kursi.                    | Sistem mengharuskan User membuat pemesanan baru.                         |
| 14  | User mencoba memasukkan kursi dari jadwal tayang berbeda dalam satu transaksi.   | Sistem menolak pemesanan.                                                |

### 2.4 Validasi Pembayaran Online

| No. | Skenario Validasi                                                                                                       | Hasil yang Diharapkan                                                                                                  |
| --- | ----------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| 1   | User mencoba membayar pemesanan yang tidak berstatus menunggu pembayaran.                                               | Sistem menolak permintaan pembayaran.                                                                                  |
| 2   | User memilih metode pembayaran QRIS, Virtual Account (VA), atau E-Wallet.                                               | Sistem memproses pembayaran menggunakan metode yang dipilih melalui payment gateway.                                   |
| 3   | Payment gateway mengonfirmasi pembayaran berhasil sebelum masa penahanan kursi berakhir.                                | Sistem memperbarui status pembayaran menjadi berhasil.                                                                 |
| 4   | Payment gateway mengonfirmasi pembayaran gagal ketika masa penahanan kursi masih berlaku.                               | Sistem memperbarui status pembayaran menjadi gagal dan mengizinkan percobaan pembayaran kembali.                       |
| 5   | Pembayaran dilakukan sebelum masa penahanan kursi berakhir, tetapi konfirmasi diterima setelah masa penahanan berakhir. | Sistem tetap menerima pembayaran berdasarkan waktu transaksi yang dapat diverifikasi melalui payment gateway.          |
| 6   | Pembayaran dilakukan setelah masa penahanan kursi berakhir.                                                             | Sistem tidak mengonfirmasi pemesanan sebagai berhasil dan memproses refund otomatis apabila pembayaran telah diterima. |
| 7   | Payment gateway mengonfirmasi refund berhasil.                                                                          | Sistem memperbarui status refund sesuai konfirmasi payment gateway.                                                    |
| 8   | User mencoba membatalkan pemesanan setelah pembayaran berhasil.                                                         | Sistem menolak permintaan pembatalan.                                                                                  |
| 9   | User meminta refund atas pembayaran yang telah berhasil.                                                                | Sistem menolak permintaan refund.                                                                                      |

### 2.5 Validasi Penerbitan E-Ticket dan E-Receipt

| No. | Skenario Validasi                                                              | Hasil yang Diharapkan                                                                                                             |
| --- | ------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Pembayaran berhasil dikonfirmasi oleh payment gateway.                         | Sistem menerbitkan E-Ticket dan E-Receipt secara otomatis.                                                                        |
| 2   | Satu transaksi memiliki beberapa kursi yang berhasil dibayar.                  | Sistem menerbitkan satu E-Ticket untuk setiap kursi.                                                                              |
| 3   | Sistem menerbitkan E-Ticket.                                                   | Sistem memberikan kode tiket dan QR Code yang unik.                                                                               |
| 4   | Sistem menerbitkan E-Receipt.                                                  | Sistem menampilkan nomor transaksi, tanggal pembayaran, metode pembayaran, jumlah tiket, total pembayaran, dan status pembayaran. |
| 5   | User membuka riwayat pemesanan.                                                | Sistem menampilkan E-Ticket dan E-Receipt milik User tersebut.                                                                    |
| 6   | User mencoba mengakses E-Ticket atau E-Receipt milik akun lain.                | Sistem menolak akses.                                                                                                             |
| 7   | QR Code milik E-Ticket yang valid dan belum digunakan dipindai untuk validasi. | Sistem menerima tiket dan mengubah statusnya menjadi telah digunakan.                                                             |
| 8   | QR Code tidak valid atau tiket sudah pernah digunakan.                         | Sistem menolak validasi tiket.                                                                                                    |
| 9   | Tiket yang sudah digunakan dicoba untuk digunakan kembali.                     | Sistem menolak penggunaan tiket tersebut.                                                                                         |

### 2.6 Validasi Pengelolaan Data Bioskop

#### 2.6.1 Pengelolaan Film

| No. | Skenario Validasi                                           | Hasil yang Diharapkan                        |
| --- | ----------------------------------------------------------- | -------------------------------------------- |
| 1   | Admin menambahkan film beserta genre yang terdaftar.        | Sistem menyimpan data film.                  |
| 2   | Admin melihat daftar dan detail film.                       | Sistem menampilkan data film yang tersimpan. |
| 3   | Admin mengubah informasi film atau genre film.              | Sistem menyimpan perubahan data film.        |
| 4   | Admin menghapus film yang belum memiliki riwayat transaksi. | Sistem mengizinkan penghapusan film.         |
| 5   | Admin menghapus film yang sudah memiliki riwayat transaksi. | Sistem menolak penghapusan film.             |

#### 2.6.2 Pengelolaan Studio

| No. | Skenario Validasi                                                                  | Hasil yang Diharapkan                   |
| --- | ---------------------------------------------------------------------------------- | --------------------------------------- |
| 1   | Admin menambahkan studio dengan jenis studio yang sudah terdaftar.                 | Sistem menyimpan data studio.           |
| 2   | Admin menambahkan studio menggunakan jenis studio yang tidak terdaftar.            | Sistem menolak penambahan studio.       |
| 3   | Admin mengubah informasi studio atau jenis studio yang digunakan.                  | Sistem menyimpan perubahan data studio. |
| 4   | Admin menghapus studio yang belum memiliki jadwal tayang maupun riwayat transaksi. | Sistem mengizinkan penghapusan studio.  |
| 5   | Admin menghapus studio yang sudah memiliki jadwal tayang atau riwayat transaksi.   | Sistem menolak penghapusan studio.      |

#### 2.6.3 Pengelolaan Jenis Studio

| No. | Skenario Validasi                                                   | Hasil yang Diharapkan                                                     |
| --- | ------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| 1   | Admin menambahkan jenis studio beserta harga tiketnya.              | Sistem menyimpan jenis studio dan harga tiket.                            |
| 2   | Admin melihat daftar dan detail jenis studio.                       | Sistem menampilkan informasi jenis studio beserta harga tiketnya.         |
| 3   | Admin mengubah informasi atau harga tiket jenis studio.             | Sistem menyimpan perubahan jenis studio.                                  |
| 4   | Harga tiket jenis studio diperbarui.                                | Sistem menggunakan harga baru untuk jadwal yang dibuat setelah perubahan. |
| 5   | Jadwal yang sudah dibuat menggunakan harga tiket sebelum perubahan. | Sistem tetap mempertahankan harga tiket pada jadwal tersebut.             |

#### 2.6.4 Pengelolaan Kursi

| No. | Skenario Validasi                                                         | Hasil yang Diharapkan                            |
| --- | ------------------------------------------------------------------------- | ------------------------------------------------ |
| 1   | Admin menambahkan kursi pada studio tertentu.                             | Sistem menyimpan kursi pada studio yang dipilih. |
| 2   | Admin menambahkan nomor kursi yang sudah terdaftar pada studio yang sama. | Sistem menolak penambahan nomor kursi duplikat.  |
| 3   | Admin menambahkan nomor kursi yang sama pada studio berbeda.              | Sistem mengizinkan penambahan kursi.             |
| 4   | Admin menghapus kursi yang belum memiliki riwayat pemesanan.              | Sistem mengizinkan penghapusan kursi.            |
| 5   | Admin menghapus kursi yang sudah memiliki riwayat pemesanan.              | Sistem menolak penghapusan kursi.                |

#### 2.6.5 Pengelolaan Jadwal Tayang

| No. | Skenario Validasi                                                                                                              | Hasil yang Diharapkan                                     |
| --- | ------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------- |
| 1   | Admin membuat jadwal dengan film dan studio yang valid.                                                                        | Sistem menyimpan jadwal tayang.                           |
| 2   | Admin membuat jadwal tanpa film atau studio yang valid.                                                                        | Sistem menolak pembuatan jadwal.                          |
| 3   | Admin membuat jadwal dengan waktu yang berbenturan dengan jadwal lain pada studio yang sama.                                   | Sistem menolak pembuatan jadwal.                          |
| 4   | Admin membuat jadwal yang waktu mulainya tidak berbenturan, tetapi periode penayangannya bertumpang tindih karena durasi film. | Sistem menolak pembuatan jadwal.                          |
| 5   | Admin mengubah jadwal yang sudah memiliki transaksi.                                                                           | Sistem mengizinkan perubahan jadwal sesuai aturan bisnis. |
| 6   | Admin mengubah studio pada jadwal yang sudah memiliki transaksi.                                                               | Sistem menolak perubahan studio.                          |

### 2.7 Validasi Transaksi dan Laporan Penjualan

| No. | Skenario Validasi                           | Hasil yang Diharapkan                                                           |
| --- | ------------------------------------------- | ------------------------------------------------------------------------------- |
| 1   | Admin membuka daftar transaksi.             | Sistem menampilkan data transaksi yang tersimpan.                               |
| 2   | Admin memantau status pembayaran transaksi. | Sistem menampilkan status pembayaran berdasarkan data pembayaran yang tercatat. |
| 3   | Admin membuka laporan penjualan.            | Sistem menampilkan laporan penjualan berdasarkan data transaksi yang tercatat.  |
