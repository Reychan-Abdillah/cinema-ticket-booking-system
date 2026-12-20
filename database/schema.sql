
CREATE DATABASE IF NOT EXISTS db_penjualan_tiket_bioskop;
USE db_penjualan_tiket_bioskop;

-- =========================================
-- 1. MEMBERS
-- =========================================

CREATE TABLE members (
    id_member VARCHAR(10) NOT NULL,
    nama_member VARCHAR(50) NOT NULL,
    PRIMARY KEY (id_member)
);

CREATE TABLE member_phones (
    id_member VARCHAR(10) NOT NULL,
    telp_member VARCHAR(20) NOT NULL,

    CONSTRAINT pk_member_phones
        PRIMARY KEY (id_member, telp_member),

    CONSTRAINT fk_member_phones_member
        FOREIGN KEY (id_member)
        REFERENCES members (id_member)
        ON DELETE CASCADE
        ON UPDATE CASCADE
);

-- =========================================
-- 2. FILMS
-- =========================================

CREATE TABLE films (
    kode_film INT NOT NULL AUTO_INCREMENT,
    judul_film VARCHAR(100) NOT NULL,
    klasifikasi INT NOT NULL,
    durasi_menit  SMALLINT UNSIGNED NOT NULL,
    sinopsis TEXT NOT NULL,
    poster_url VARCHAR(255) NOT NULL,
    trailer_url VARCHAR(255) NOT NULL,

    PRIMARY KEY (kode_film),

    CONSTRAINT chk_films_durasi
        CHECK (durasi_menit > 0)
);

CREATE TABLE film_genres (
    kode_film VARCHAR(10) NOT NULL,
    genre VARCHAR(50) NOT NULL,

    PRIMARY KEY (kode_film, genre),

    CONSTRAINT fk_film_genres_film
        FOREIGN KEY (kode_film)
        REFERENCES films (kode_film)
        ON DELETE CASCADE
        ON UPDATE CASCADE
);

-- =========================================
-- 3. STUDIO TYPES
-- =========================================

CREATE TABLE studio_types (
    tipe_studio VARCHAR(10) NOT NULL,
    harga_tiket DECIMAL(10, 2) NOT NULL,

    PRIMARY KEY (tipe_studio),

    CONSTRAINT chk_studio_types_harga
        CHECK (harga_tiket > 0)
);

-- =========================================
-- 4. STUDIOS
-- =========================================

CREATE TABLE studios (
    kode_studio VARCHAR(10) NOT NULL,
    nama_studio VARCHAR(50) NOT NULL UNIQUE,
    tipe_studio VARCHAR(10) NOT NULL,

    PRIMARY KEY (kode_studio),

    CONSTRAINT fk_studios_studio_types
        FOREIGN KEY (tipe_studio)
        REFERENCES studio_types (tipe_studio)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
);

-- =========================================
-- 5. SEATS
-- =========================================

CREATE TABLE seats (
    kode_studio VARCHAR(10) NOT NULL,
    no_kursi VARCHAR(5) NOT NULL,

    PRIMARY KEY (kode_studio, no_kursi),

    CONSTRAINT fk_seats_studios
        FOREIGN KEY (kode_studio)
        REFERENCES studios (kode_studio)
        ON UPDATE CASCADE
        ON DELETE CASCADE
);

-- =========================================
-- 6. SCHEDULES
-- =========================================

CREATE TABLE schedules (
    id_jadwal VARCHAR(10) NOT NULL,
    tgl_tayang DATE NOT NULL,
    jam_tayang TIME NOT NULL,
    kode_film VARCHAR(10) NOT NULL,
    kode_studio VARCHAR(10) NOT NULL,
    harga_tiket DECIMAL(10, 2) NOT NULL,

    PRIMARY KEY (id_jadwal),

    CONSTRAINT uq_schedules_id_studio
        UNIQUE (id_jadwal, kode_studio),

    CONSTRAINT chk_schedules_harga
        CHECK (harga_tiket > 0),

    CONSTRAINT fk_schedules_films
        FOREIGN KEY (kode_film)
        REFERENCES films (kode_film)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,

    CONSTRAINT fk_schedules_studios
        FOREIGN KEY (kode_studio)
        REFERENCES studios (kode_studio)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
);

-- =========================================
-- 7. TRANSACTIONS
-- =========================================

CREATE TABLE transactions (
    no_transaksi VARCHAR(10) NOT NULL,
    tgl_beli DATE NOT NULL,
    id_member VARCHAR(10) NOT NULL,
    id_jadwal VARCHAR(10) NOT NULL,
    total_bayar DECIMAL(10, 2) NOT NULL,

    PRIMARY KEY (no_transaksi),

    CONSTRAINT uq_transactions_id_jadwal
        UNIQUE (no_transaksi, id_jadwal),

    CONSTRAINT chk_transactions_total
        CHECK (total_bayar >= 0),

    CONSTRAINT fk_transactions_members
        FOREIGN KEY (id_member)
        REFERENCES members (id_member)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,

    CONSTRAINT fk_transactions_schedules
        FOREIGN KEY (id_jadwal)
        REFERENCES schedules (id_jadwal)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
);

-- =========================================
-- 8. TRANSACTION DETAILS
-- =========================================

CREATE TABLE transaction_details (
    no_transaksi VARCHAR(10) NOT NULL,
    id_jadwal VARCHAR(10) NOT NULL,
    kode_studio VARCHAR(10) NOT NULL,
    no_kursi VARCHAR(5) NOT NULL,

    CONSTRAINT pk_transaction_details
        PRIMARY KEY (no_transaksi, no_kursi),

    CONSTRAINT uq_transaction_details_seat
        UNIQUE (id_jadwal, kode_studio, no_kursi),

    CONSTRAINT fk_transaction_details_transactions
        FOREIGN KEY (no_transaksi, id_jadwal)
        REFERENCES transactions (no_transaksi, id_jadwal)
        ON UPDATE CASCADE
        ON DELETE CASCADE,

    CONSTRAINT fk_transaction_details_schedules
        FOREIGN KEY (id_jadwal, kode_studio)
        REFERENCES schedules (id_jadwal, kode_studio)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,

    CONSTRAINT fk_transaction_details_seats
        FOREIGN KEY (kode_studio, no_kursi)
        REFERENCES seats (kode_studio, no_kursi)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
);
