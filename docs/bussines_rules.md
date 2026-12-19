# Business Rules

## 1. Business Discovery

### 1.1 Application Scope

#### Application Purpose

Aplikasi ini bertujuan untuk menyediakan platform pemesanan tiket bioskop secara online, yang memungkinkan pengguna melihat informasi film, jadwal tayang, memilih kursi, melakukan pemesanan, dan pembayaran secara online serta membantu Admin mengelola data dan transaksi bioskop.

#### In-Scope

- Authentication and Authorization
- User Management
- Film Management
- Studio Management
- Seat Management
- Schedule Management
- Ticket Booking
- Payment Management
- Transaction Management
- Digital Receipt (E-Receipt)
- E-Ticket Management
- Sales Reporting

#### Out-of-Scope

- Cinema Employee Payroll Management
- Cinema Inventory Management
- Cinema Accounting and Financial Reporting
- Cinema Loyalty and Reward Program
- Multi-Branch Cinema Management

#### User Roles & Permissions

| Role  | Permissions                                                                                                                                    |
| ----- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Admin | View films and schedules, Manage films, genres, studios, studio types, seats, schedules, and member data. View transactions and sales reports. |
| User  | View films and schedules, book tickets, make online payments, and view booking history.                                                        |
| Guest | View films and schedules without booking tickets.                                                                                              |

### 1.2 Business Process

#### 1.2.1 User Registration and Login

**Registration Rules**

1. Guest dapat membuat akun melalui halaman registrasi.
2. Registrasi wajib menggunakan nama, email, dan password.
3. Email harus unik dan belum terdaftar pada akun lain.
4. Password wajib diisi untuk membuat akun.
5. Setiap akun yang dibuat melalui registrasi akan memiliki role User.

**Login Rules**

1. User harus login menggunakan email dan password yang terdaftar.
2. User hanya dapat mengakses fitur pemesanan tiket setelah berhasil login.
3. Guest tidak dapat melakukan pemesanan tiket sebelum memiliki akun dan login.
4. Admin harus login untuk mengakses fitur pengelolaan aplikasi.

**Logout Rules**

1. User dan Admin dapat logout dari akun masing-masing.

#### 1.2.2 Film Browsing

**Film Browsing Rules**

1. Guest, User, dan Admin dapat melihat informasi film yang tersedia pada aplikasi.
2. Informasi film yang ditampilkan meliputi judul, poster, klasifikasi usia, genre, durasi, sinopsis, trailer, dan jadwal tayang.
3. Sistem hanya menampilkan film yang memiliki jadwal tayang.
4. Guest, User, dan Admin dapat mencari film berdasarkan judul.
5. Guest, User, dan Admin dapat memfilter film berdasarkan genre.

#### 1.2.3 Ticket Booking

**Ticket Booking Rules**

1. Hanya User yang sudah login dapat melakukan pemesanan tiket.
2. User dapat memesan lebih dari satu kursi dalam satu transaksi.
3. User dapat memilih kursi selama kursi tersebut masih tersedia untuk jadwal tayang yang dipilih.
4. Setelah pemesanan berhasil dibuat, kursi akan ditahan sementara selama 10 menit.
5. Selama masa penahanan, kursi tidak dapat dipesan oleh User lain untuk jadwal tayang yang sama.
6. Jika pembayaran berhasil sebelum masa penahanan berakhir, kursi ditetapkan sebagai terjual.
7. Jika pembayaran gagal, User masih dapat mencoba kembali selama masa penahanan kursi masih berlaku.
   Jika masa penahanan berakhir tanpa pembayaran berhasil, kursi kembali tersedia.
8. User dapat membatalkan pemesanan sebelum pembayaran berhasil.
9. Jika pemesanan dibatalkan, kursi yang ditahan langsung dikembalikan menjadi tersedia.
10. User tidak dapat mengubah pilihan kursi setelah pemesanan dibuat. Jika ingin mengganti kursi, User harus membatalkan pemesanan terlebih dahulu dan membuat pemesanan baru.
11. Satu transaksi hanya berlaku untuk satu jadwal tayang.

#### 1.2.4 Online Payment

**Online Payment Rules**

1. User hanya dapat melakukan pembayaran untuk pemesanan yang berstatus menunggu pembayaran.
2. Sistem menyediakan metode pembayaran QRIS, Virtual Account (VA), dan E-Wallet.
3. Sistem menggunakan payment gateway untuk memproses pembayaran.
4. User harus menyelesaikan pembayaran dalam masa penahanan kursi, yaitu 10 menit sejak pemesanan dibuat.
5. Sistem menerima konfirmasi pembayaran secara otomatis melalui payment gateway.
6. Sistem memperbarui status pembayaran berdasarkan konfirmasi dari payment gateway.
7. Jika pembayaran gagal, User masih dapat mencoba kembali selama masa penahanan kursi berlaku.
8. Jika pembayaran gagal, User dapat mencoba kembali selama masa penahanan kursi masih berlaku.
9. Sistem menggunakan waktu transaksi pembayaran yang tercatat dan dapat diverifikasi melalui payment gateway untuk menentukan apakah pembayaran dilakukan sebelum atau setelah masa penahanan kursi berakhir.
10. Jika pembayaran dilakukan sebelum masa penahanan kursi berakhir, pembayaran tetap dianggap valid meskipun konfirmasi dari payment gateway diterima setelah masa penahanan berakhir.
11. Jika pembayaran dilakukan setelah masa penahanan kursi berakhir, sistem tidak akan mengonfirmasi pemesanan sebagai berhasil dan akan memproses refund secara otomatis apabila pembayaran telah diterima.
12. Sistem memperbarui status refund berdasarkan konfirmasi dari payment gateway.
13. User tidak dapat membatalkan pemesanan setelah pembayaran berhasil.
14. Pembayaran yang telah berhasil tidak dapat dikembalikan atas permintaan User.

#### 1.2.5 E-Ticket and E-Receipt Issuance

**E-Ticket and E-Receipt Rules**

1. Sistem menerbitkan E-Ticket secara otomatis setelah pembayaran berhasil dikonfirmasi oleh payment gateway.
2. Sistem menerbitkan E-Receipt secara otomatis setelah pembayaran berhasil dikonfirmasi oleh payment gateway.
3. Setiap kursi yang berhasil dibayar memiliki E-Ticket tersendiri.
4. E-Ticket memuat kode tiket unik, QR Code, judul film, tanggal dan jam tayang, studio, serta nomor kursi.
5. E-Receipt memuat nomor transaksi, tanggal pembayaran, metode pembayaran, jumlah tiket, total pembayaran, dan status pembayaran.
6. User dapat melihat E-Ticket dan E-Receipt melalui halaman riwayat pemesanan.
7. User hanya dapat mengakses E-Ticket dan E-Receipt milik akun mereka sendiri.
8. User hanya dapat melihat E-Ticket dan E-Receipt melalui aplikasi tanpa mengunduhnya dalam format PDF.
9. Setiap E-Ticket memiliki QR Code unik sebagai identitas tiket.
10. QR Code digunakan untuk memvalidasi keaslian dan status E-Ticket melalui perangkat atau sistem eksternal.
11. Sistem hanya menerima tiket yang berstatus valid dan belum pernah digunakan.
12. Setelah tiket berhasil divalidasi, status tiket berubah menjadi telah digunakan.
13. Tiket yang sudah digunakan tidak dapat digunakan kembali.

#### 1.2.6 Cinema Data Management

**Film Management Rules**

1. Admin dapat menambahkan data film beserta genre-nya.
2. Admin dapat melihat daftar dan detail film.
3. Admin dapat mengubah informasi film, termasuk genre film.
4. Admin hanya dapat menghapus film yang belum memiliki riwayat transaksi.
5. Admin tidak dapat menghapus film yang sudah memiliki riwayat transaksi.

**Studio Management Rules**

1. Admin dapat menambahkan data studio baru dengan menentukan jenis studio yang sudah terdaftar pada sistem.
2. Admin dapat melihat daftar dan detail studio.
3. Admin dapat mengubah informasi studio, termasuk jenis studio yang digunakan.
4. Setiap studio harus menggunakan satu jenis studio yang terdaftar pada sistem.
5. Admin hanya dapat menghapus studio yang belum memiliki jadwal tayang maupun riwayat transaksi.
6. Admin tidak dapat menghapus studio yang sudah memiliki jadwal tayang atau riwayat transaksi.

**Studio Type Management Rules**

1. Admin dapat menambahkan jenis studio baru beserta harga tiketnya.
2. Admin dapat melihat daftar dan detail jenis studio beserta harga tiketnya.
3. Admin dapat mengubah informasi jenis studio, termasuk harga tiket.
4. Setiap jenis studio memiliki harga tiket yang menjadi acuan bagi studio yang menggunakan jenis tersebut.
5. Perubahan harga tiket berlaku untuk jadwal tayang yang dibuat setelah perubahan harga ditetapkan.
6. Harga tiket pada jadwal tayang yang sudah dibuat tidak berubah ketika harga jenis studio diperbarui.

**Seat Management Rules**

1. Admin mengelola kursi setiap studio.
2. Nomor kursi harus unik dalam satu studio.
3. Setiap kursi harus terdaftar pada satu studio.
4. Kursi yang sudah memiliki riwayat pemesanan tidak dapat dihapus.

**Schedule Management Rules**

1. Admin mengatur jadwal tayang film.
2. Setiap jadwal menggunakan satu film dan satu studio.
3. Jadwal harus memiliki tanggal dan jam tayang.
4. Jadwal tidak boleh berbenturan dengan jadwal lain di studio yang sama.
5. jadwal perlu mempertimbangkan durasi film, bukan hanya jam mulai.
6. Admin dapat mengubah jadwal yang sudah memiliki transaksi
7. Admin tidak dapat melakukan perubahan studio pada jadwal yang sudah memiliki transaksi

**Transaction and Sales Management Rules**

1. Admin melihat transaksi.
2. Admin memantau status pembayaran.
3. Admin melihat laporan penjualan.
