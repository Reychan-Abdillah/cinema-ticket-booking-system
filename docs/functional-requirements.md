# Functional Requirements

## 1. Authentication and Authorization

| ID     | Functional Requirement                                                                   |
| ------ | ---------------------------------------------------------------------------------------- |
| FR-001 | Sistem menyediakan fitur registrasi akun bagi Guest.                                     |
| FR-002 | Sistem memvalidasi nama, email, dan password saat registrasi.                            |
| FR-003 | Sistem memastikan email yang digunakan belum terdaftar.                                  |
| FR-004 | Sistem secara otomatis menetapkan role User pada akun yang dibuat melalui registrasi.    |
| FR-005 | Sistem menyediakan fitur login menggunakan email dan password.                           |
| FR-006 | Sistem menyediakan fitur logout bagi User dan Admin.                                     |
| FR-007 | Sistem membatasi akses fitur berdasarkan role pengguna.                                  |
| FR-008 | Sistem mengizinkan akses fitur pemesanan tiket hanya bagi User yang sudah login.         |
| FR-009 | Sistem menyediakan akses login Admin menggunakan akun yang telah disediakan oleh sistem. |

## 2. Film Browsing

| ID     | Functional Requirement                                                                                                      |
| ------ | --------------------------------------------------------------------------------------------------------------------------- |
| FR-010 | Sistem menampilkan daftar film yang memiliki jadwal tayang.                                                                 |
| FR-011 | Sistem menampilkan detail film berupa judul, poster, klasifikasi usia, genre, durasi, sinopsis, trailer, dan jadwal tayang. |
| FR-012 | Sistem menyediakan fitur pencarian film berdasarkan judul.                                                                  |
| FR-013 | Sistem menyediakan fitur filter film berdasarkan genre.                                                                     |
| FR-014 | Sistem memungkinkan Guest, User, dan Admin mengakses informasi film dan jadwal tayang.                                      |

## 3. Ticket Booking

| ID     | Functional Requirement                                                                                   |
| ------ | -------------------------------------------------------------------------------------------------------- |
| FR-015 | Sistem menyediakan fitur pemesanan tiket bagi User yang sudah login.                                     |
| FR-016 | Sistem menampilkan ketersediaan kursi berdasarkan jadwal tayang.                                         |
| FR-017 | Sistem memungkinkan User memilih satu atau lebih kursi dalam satu transaksi.                             |
| FR-018 | Sistem memvalidasi ketersediaan kursi sebelum membuat pemesanan.                                         |
| FR-019 | Sistem memastikan satu kursi tidak dapat dipesan oleh lebih dari satu User pada jadwal tayang yang sama. |
| FR-020 | Sistem menahan kursi selama 10 menit setelah pemesanan berhasil dibuat.                                  |
| FR-021 | Sistem mengubah status kursi menjadi terjual setelah pembayaran berhasil.                                |
| FR-022 | Sistem melepaskan kursi secara otomatis ketika masa penahanan berakhir tanpa pembayaran berhasil.        |
| FR-023 | Sistem menyediakan fitur pembatalan pemesanan sebelum pembayaran berhasil.                               |
| FR-024 | Sistem melepaskan kursi yang ditahan ketika pemesanan dibatalkan.                                        |
| FR-025 | Sistem mencegah perubahan pilihan kursi setelah pemesanan dibuat.                                        |
| FR-026 | Sistem memastikan satu transaksi hanya mencakup satu jadwal tayang.                                      |

## 4. Online Payment

| ID     | Functional Requirement                                                                                                                        |
| ------ | --------------------------------------------------------------------------------------------------------------------------------------------- |
| FR-027 | Sistem menyediakan metode pembayaran QRIS, Virtual Account (VA), dan E-Wallet.                                                                |
| FR-028 | Sistem mengintegrasikan payment gateway untuk memproses pembayaran.                                                                           |
| FR-029 | Sistem menyediakan proses pembayaran untuk pemesanan yang berstatus menunggu pembayaran.                                                      |
| FR-030 | Sistem menerima konfirmasi pembayaran secara otomatis dari payment gateway.                                                                   |
| FR-031 | Sistem memperbarui status pembayaran berdasarkan konfirmasi payment gateway.                                                                  |
| FR-032 | Sistem memungkinkan User mencoba kembali pembayaran yang gagal selama masa penahanan kursi masih berlaku.                                     |
| FR-033 | Sistem memvalidasi waktu pembayaran berdasarkan waktu transaksi yang dapat diverifikasi melalui payment gateway.                              |
| FR-034 | Sistem tetap menerima pembayaran yang dilakukan sebelum masa penahanan berakhir meskipun konfirmasi diterima setelah masa penahanan berakhir. |
| FR-035 | Sistem tidak mengonfirmasi pemesanan sebagai berhasil apabila pembayaran dilakukan setelah masa penahanan berakhir.                           |
| FR-036 | Sistem memproses refund secara otomatis apabila pembayaran diterima setelah masa penahanan berakhir.                                          |
| FR-037 | Sistem memperbarui status refund berdasarkan konfirmasi payment gateway.                                                                      |
| FR-038 | Sistem mencegah pembatalan pemesanan setelah pembayaran berhasil.                                                                             |

## 5. E-Ticket and E-Receipt

| ID     | Functional Requirement                                                                                                                           |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| FR-039 | Sistem menerbitkan E-Ticket secara otomatis setelah pembayaran berhasil dikonfirmasi.                                                            |
| FR-040 | Sistem menerbitkan E-Receipt secara otomatis setelah pembayaran berhasil dikonfirmasi.                                                           |
| FR-041 | Sistem menerbitkan satu E-Ticket untuk setiap kursi yang berhasil dibayar.                                                                       |
| FR-042 | Sistem menghasilkan kode tiket dan QR Code unik untuk setiap E-Ticket.                                                                           |
| FR-043 | Sistem menampilkan informasi film, tanggal dan jam tayang, studio, serta nomor kursi pada E-Ticket.                                              |
| FR-044 | Sistem menampilkan nomor transaksi, tanggal pembayaran, metode pembayaran, jumlah tiket, total pembayaran, dan status pembayaran pada E-Receipt. |
| FR-045 | Sistem menyediakan akses E-Ticket dan E-Receipt melalui halaman riwayat pemesanan.                                                               |
| FR-046 | Sistem membatasi akses E-Ticket dan E-Receipt hanya kepada pemilik transaksi.                                                                    |
| FR-047 | Sistem menyediakan identitas tiket berupa QR Code untuk proses validasi melalui perangkat atau sistem eksternal.                                 |
| FR-048 | Sistem mendukung perubahan status tiket menjadi telah digunakan setelah validasi berhasil.                                                       |
| FR-049 | Sistem mencegah penggunaan kembali tiket yang sudah digunakan.                                                                                   |

## 6. Cinema Data Management

### 6.1 Film Management

| ID     | Functional Requirement                                                          |
| ------ | ------------------------------------------------------------------------------- |
| FR-050 | Sistem menyediakan fitur penambahan data film beserta genre.                    |
| FR-051 | Sistem menyediakan fitur melihat daftar dan detail film.                        |
| FR-052 | Sistem menyediakan fitur perubahan informasi film, termasuk genre.              |
| FR-053 | Sistem menyediakan fitur penghapusan film dengan memvalidasi riwayat transaksi. |

### 6.2 Studio Management

| ID     | Functional Requirement                                                                              |
| ------ | --------------------------------------------------------------------------------------------------- |
| FR-054 | Sistem menyediakan fitur penambahan studio dengan jenis studio yang terdaftar.                      |
| FR-055 | Sistem menyediakan fitur melihat daftar dan detail studio.                                          |
| FR-056 | Sistem menyediakan fitur perubahan informasi studio, termasuk jenis studio.                         |
| FR-057 | Sistem menyediakan fitur penghapusan studio dengan memvalidasi jadwal tayang dan riwayat transaksi. |

### 6.3 Studio Type Management

| ID     | Functional Requirement                                                                   |
| ------ | ---------------------------------------------------------------------------------------- |
| FR-058 | Sistem menyediakan fitur penambahan jenis studio beserta harga tiket.                    |
| FR-059 | Sistem menyediakan fitur melihat daftar dan detail jenis studio.                         |
| FR-060 | Sistem menyediakan fitur perubahan informasi jenis studio, termasuk harga tiket.         |
| FR-061 | Sistem menerapkan harga baru pada jadwal yang dibuat setelah perubahan harga ditetapkan. |
| FR-062 | Sistem mempertahankan harga tiket pada jadwal yang sudah dibuat sebelumnya.              |

### 6.4 Seat Management

| ID     | Functional Requirement                                                           |
| ------ | -------------------------------------------------------------------------------- |
| FR-063 | Sistem menyediakan fitur pengelolaan kursi untuk setiap studio.                  |
| FR-064 | Sistem memvalidasi keunikan nomor kursi dalam satu studio.                       |
| FR-065 | Sistem menyediakan fitur penghapusan kursi dengan memvalidasi riwayat pemesanan. |

### 6.5 Schedule Management

| ID     | Functional Requirement                                                      |
| ------ | --------------------------------------------------------------------------- |
| FR-066 | Sistem menyediakan fitur pengelolaan jadwal tayang film.                    |
| FR-067 | Sistem menghubungkan setiap jadwal tayang dengan satu film dan satu studio. |
| FR-068 | Sistem memvalidasi tanggal dan jam tayang.                                  |
| FR-069 | Sistem memvalidasi benturan jadwal berdasarkan studio dan durasi film.      |
| FR-070 | Sistem menyediakan fitur perubahan jadwal yang sudah memiliki transaksi.    |
| FR-071 | Sistem mencegah perubahan studio pada jadwal yang sudah memiliki transaksi. |

## 7. Transaction and Sales Management

| ID     | Functional Requirement                                                        |
| ------ | ----------------------------------------------------------------------------- |
| FR-072 | Sistem menyediakan fitur bagi Admin untuk melihat data transaksi.             |
| FR-073 | Sistem menyediakan informasi status pembayaran pada transaksi.                |
| FR-074 | Sistem menyediakan laporan penjualan bagi Admin.                              |
| FR-075 | Sistem menyajikan laporan penjualan berdasarkan data transaksi yang tercatat. |
