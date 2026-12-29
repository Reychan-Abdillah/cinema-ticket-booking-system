# Data Dictionary — Cinema Ticket Booking System

Technical column-level reference, data types, constraints, and business rules for `db_penjualan_tiket_bioskop`.

## Database Overview

| Property                      | Value                            |
| :---------------------------- | :------------------------------- |
| **Database Name**             | `db_penjualan_tiket_bioskop`     |
| **DBMS & Version**            | MariaDB 10.4.32                  |
| **Storage Engine**            | InnoDB                           |
| **Character Set / Collation** | `utf8mb4` / `utf8mb4_unicode_ci` |

---

## Table Specifications

### 1. `members`

Stores registered customer accounts and system administrators.

| Column          | Type                    | Key / Constraints                         | Default             | Description                                                 |
| :-------------- | :---------------------- | :---------------------------------------- | :------------------ | :---------------------------------------------------------- |
| `id_member`     | `INT UNSIGNED`          | `PK`, `AUTO_INCREMENT`                    | —                   | Unique internal user identifier.                            |
| `nama_member`   | `VARCHAR(50)`           | `NOT NULL`                                | —                   | Full name of the member.                                    |
| `email`         | `VARCHAR(100)`          | `NOT NULL`, `UNIQUE` (`uq_members_email`) | —                   | Unique email address used for authentication.               |
| `telp_member`   | `VARCHAR(20)`           | `NOT NULL`, `UNIQUE` (`uq_members_telp`)  | —                   | Active phone number for contact and verification.           |
| `password_hash` | `VARCHAR(255)`          | `NOT NULL`                                | —                   | Cryptographically hashed password \*\*\*\*                  |
| `role`          | `ENUM('user', 'admin')` | `NOT NULL`                                | `'user'`            | System access role (`user` = customer, `admin` = operator). |
| `created_at`    | `TIMESTAMP`             | `NOT NULL`                                | `CURRENT_TIMESTAMP` | Timestamp when the account was created.                     |
| `updated_at`    | `TIMESTAMP`             | `NOT NULL`                                | `CURRENT_TIMESTAMP` | Automatically updated timestamp on row modification.        |

---

### 2. `films`

Stores master metadata for movies available in the cinema catalog.

| Column         | Type           | Key / Constraints                      | Default | Description                                                           |
| :------------- | :------------- | :------------------------------------- | :------ | :-------------------------------------------------------------------- |
| `kode_film`    | `INT UNSIGNED` | `PK`, `AUTO_INCREMENT`                 | —       | Unique internal movie identifier.                                     |
| `judul_film`   | `VARCHAR(100)` | `NOT NULL`                             | —       | Official title of the movie.                                          |
| `klasifikasi`  | `INT`          | `NOT NULL`                             | —       | Minimum viewer age rating (e.g., `0` for All Ages, `13`, `17`, `21`). |
| `durasi_menit` | `INT`          | `NOT NULL`, `CHECK (durasi_menit > 0)` | —       | Total movie runtime in minutes (`chk_films_durasi`).                  |
| `sinopsis`     | `TEXT`         | `NOT NULL`                             | —       | Plot summary displayed on the movie detail page.                      |
| `poster_url`   | `VARCHAR(255)` | `NOT NULL`                             | —       | Storage URL for the vertical movie poster image.                      |
| `trailer_url`  | `VARCHAR(255)` | `NOT NULL`                             | —       | Video URL for the promotional movie trailer.                          |

---

### 3. `genres`

Stores master lookup categories for movie genres.

| Column     | Type               | Key / Constraints      | Default | Description                                     |
| :--------- | :----------------- | :--------------------- | :------ | :---------------------------------------------- |
| `id_genre` | `TINYINT UNSIGNED` | `PK`, `AUTO_INCREMENT` | —       | Unique internal genre identifier.               |
| `genre`    | `VARCHAR(50)`      | `NOT NULL`, `UNIQUE`   | —       | Genre name (e.g., `Action`, `Drama`, `Sci-Fi`). |

---

### 4. `film_genres`

Junction table resolving the many-to-many relationship between `films` and `genres`.

| Column      | Type               | Key / Constraints               | Default | Description                                                         |
| :---------- | :----------------- | :------------------------------ | :------ | :------------------------------------------------------------------ |
| `kode_film` | `INT UNSIGNED`     | `PK`, `FK` -> `films.kode_film` | —       | Reference to the movie (`ON UPDATE CASCADE`, `ON DELETE CASCADE`).  |
| `id_genre`  | `TINYINT UNSIGNED` | `PK`, `FK` -> `genres.id_genre` | —       | Reference to the genre (`ON UPDATE CASCADE`, `ON DELETE RESTRICT`). |

---

### 5. `studio_types`

Stores master studio classes and their current base ticket prices.

| Column           | Type               | Key / Constraints                     | Default | Description                                                  |
| :--------------- | :----------------- | :------------------------------------ | :------ | :----------------------------------------------------------- |
| `id_tipe_studio` | `TINYINT UNSIGNED` | `PK`, `AUTO_INCREMENT`                | —       | Unique internal studio class identifier.                     |
| `tipe_studio`    | `VARCHAR(30)`      | `NOT NULL`, `UNIQUE`                  | —       | Class tier name (e.g., `REGULAR`, `PREMIERE`, `IMAX`).       |
| `harga_tiket`    | `DECIMAL(10, 2)`   | `NOT NULL`, `CHECK (harga_tiket > 0)` | —       | Current active base ticket price (`chk_studio_types_harga`). |

---

### 6. `studios`

Stores physical theater rooms and links each to its studio class.

| Column           | Type                | Key / Constraints                                 | Default | Description                                                        |
| :--------------- | :------------------ | :------------------------------------------------ | :------ | :----------------------------------------------------------------- |
| `id_studio`      | `SMALLINT UNSIGNED` | `PK`, `AUTO_INCREMENT`                            | —       | Unique internal studio identifier.                                 |
| `kode_studio`    | `VARCHAR(10)`       | `NOT NULL`, `UNIQUE`                              | —       | Operational studio code (e.g., `STD-01`).                          |
| `nama_studio`    | `VARCHAR(50)`       | `NOT NULL`, `UNIQUE`                              | —       | Public-facing theater name (e.g., `Studio 1`).                     |
| `id_tipe_studio` | `TINYINT UNSIGNED`  | `NOT NULL`, `FK` -> `studio_types.id_tipe_studio` | —       | Assigned studio class (`ON UPDATE CASCADE`, `ON DELETE RESTRICT`). |

---

### 7. `seats`

Stores individual seat inventories and 2D grid coordinates for rendering theater seating maps.

| Column           | Type                | Key / Constraints                                       | Default     | Description                                                                    |
| :--------------- | :------------------ | :------------------------------------------------------ | :---------- | :----------------------------------------------------------------------------- |
| `id_seat`        | `INT UNSIGNED`      | `PK`, `AUTO_INCREMENT`                                  | —           | Unique internal seat identifier.                                               |
| `id_studio`      | `SMALLINT UNSIGNED` | `NOT NULL`, `FK` -> `studios.id_studio`                 | —           | Parent studio (`ON UPDATE CASCADE`, `ON DELETE CASCADE`).                      |
| `no_kursi`       | `VARCHAR(10)`       | `NOT NULL`, `UNIQUE(id_studio, no_kursi)`               | —           | Printed ticket seat label (e.g., `A1`, `B12`; `uq_studio_no_kursi`).           |
| `baris_label`    | `VARCHAR(5)`        | `NOT NULL`                                              | —           | Row alphabet indicator displayed on the UI map (e.g., `A`, `AA`).              |
| `baris_grid`     | `TINYINT UNSIGNED`  | `NOT NULL`, `UNIQUE(id_studio, baris_grid, kolom_grid)` | —           | Y-axis grid coordinate for frontend seat map rendering (`uq_studio_grid_pos`). |
| `kolom_grid`     | `TINYINT UNSIGNED`  | `NOT NULL`, `UNIQUE(id_studio, baris_grid, kolom_grid)` | —           | X-axis grid coordinate accounting for aisles (`uq_studio_grid_pos`).           |
| `kategori_kursi` | `VARCHAR(20)`       | `NOT NULL`                                              | `'REGULAR'` | Seat sub-category within the studio (e.g., `REGULAR`, `SWEETBOX`).             |
| `is_active`      | `BOOLEAN`           | `NOT NULL`                                              | `TRUE`      | Availability status (`TRUE` = bookable, `FALSE` = under maintenance).          |

---

### 8. `schedules`

Stores movie screening timetables assigned to specific studios.

| Column       | Type                | Key / Constraints                                       | Default | Description                                                         |
| :----------- | :------------------ | :------------------------------------------------------ | :------ | :------------------------------------------------------------------ |
| `id_jadwal`  | `INT UNSIGNED`      | `PK`, `AUTO_INCREMENT`, `UNIQUE(id_jadwal, id_studio)`  | —       | Unique internal schedule identifier (`uq_schedules_jadwal_studio`). |
| `tgl_tayang` | `DATE`              | `NOT NULL`, `UNIQUE(id_studio, tgl_tayang, jam_tayang)` | —       | Screening date (`uq_schedules_id_studio`).                          |
| `jam_tayang` | `TIME`              | `NOT NULL`, `UNIQUE(id_studio, tgl_tayang, jam_tayang)` | —       | Screening start time (`uq_schedules_id_studio`).                    |
| `kode_film`  | `INT UNSIGNED`      | `NOT NULL`, `FK` -> `films.kode_film`                   | —       | Scheduled movie (`ON UPDATE CASCADE`, `ON DELETE RESTRICT`).        |
| `id_studio`  | `SMALLINT UNSIGNED` | `NOT NULL`, `FK` -> `studios.id_studio`                 | —       | Assigned theater room (`ON UPDATE CASCADE`, `ON DELETE RESTRICT`).  |

---

### 9. `transactions`

Stores booking order headers for a specific member and screening schedule.

| Column          | Type              | Key / Constraints                                         | Default             | Description                                                                |
| :-------------- | :---------------- | :-------------------------------------------------------- | :------------------ | :------------------------------------------------------------------------- |
| `id_transaksi`  | `BIGINT UNSIGNED` | `PK`, `AUTO_INCREMENT`, `UNIQUE(id_transaksi, id_jadwal)` | —                   | Unique internal transaction identifier (`uq_transaction_id_jadwal`).       |
| `no_transaksi`  | `VARCHAR(20)`     | `NOT NULL`, `UNIQUE`                                      | —                   | Public booking reference code (e.g., `TRX-20261229-0001`).                 |
| `tgl_transaksi` | `DATETIME`        | `NOT NULL`                                                | `CURRENT_TIMESTAMP` | Timestamp when the booking was recorded.                                   |
| `id_jadwal`     | `INT UNSIGNED`    | `NOT NULL`, `FK` -> `schedules.id_jadwal`                 | —                   | Target screening schedule (`ON UPDATE CASCADE`, `ON DELETE RESTRICT`).     |
| `id_member`     | `INT UNSIGNED`    | `NOT NULL`, `FK` -> `members.id_member`                   | —                   | Customer who placed the order (`ON UPDATE CASCADE`, `ON DELETE RESTRICT`). |
| `total_bayar`   | `DECIMAL(10, 2)`  | `CHECK (total_bayar >= 0)`                                | `NULL`              | Pre-aggregated total payment amount (`chk_transactions_total`).            |

---

### 10. `transaction_details`

Stores individual reserved seats per transaction and enforces cross-table integrity against double-booking.

| Column         | Type                | Key / Constraints                                     | Default | Description                                                                            |
| :------------- | :------------------ | :---------------------------------------------------- | :------ | :------------------------------------------------------------------------------------- |
| `id_transaksi` | `BIGINT UNSIGNED`   | `PK`, `FK` -> `transactions(id_transaksi, id_jadwal)` | —       | Parent transaction reference (`ON UPDATE CASCADE`, `ON DELETE CASCADE`).               |
| `id_jadwal`    | `INT UNSIGNED`      | `NOT NULL`, `FK`, `UNIQUE(id_jadwal, no_kursi)`       | —       | Propagated schedule ID preventing seat double-booking (`uq_transaction_details_seat`). |
| `id_studio`    | `SMALLINT UNSIGNED` | `NOT NULL`, `FK` -> `schedules` & `seats`             | —       | Propagated studio ID ensuring seat belongs to the scheduled studio.                    |
| `no_kursi`     | `VARCHAR(10)`       | `PK`, `FK` -> `seats(id_studio, no_kursi)`            | —       | Reserved seat label (`ON UPDATE CASCADE`, `ON DELETE RESTRICT`).                       |
| `harga_tiket`  | `DECIMAL(10, 2)`    | `NOT NULL`, `CHECK (harga_tiket >= 0)`                | —       | Historical ticket price snapshot at booking time (`chk_transaction_details_harga`).    |
