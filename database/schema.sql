CREATE DATABASE IF NOT EXISTS db_penjualan_tiket_bioskop;
USE db_penjualan_tiket_bioskop;

CREATE TABLE members (
    id_member INT UNSIGNED NOT NULL AUTO_INCREMENT,
    nama_member VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL,
    telp_member VARCHAR(20) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('user', 'admin') NOT NULL DEFAULT 'user',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    PRIMARY KEY (id_member),
    UNIQUE KEY uq_members_email (email),
    UNIQUE KEY uq_members_telp (telp_member)
);

CREATE TABLE films (
    kode_film INT UNSIGNED NOT NULL AUTO_INCREMENT,
    judul_film VARCHAR(100) NOT NULL,
    klasifikasi INT NOT NULL,
    durasi_menit INT NOT NULL,
    sinopsis TEXT NOT NULL,
    poster_url VARCHAR(255) NOT NULL,
    trailer_url VARCHAR(255) NOT NULL,

    PRIMARY KEY (kode_film),

    CONSTRAINT chk_films_durasi
        CHECK (durasi_menit > 0)
);

CREATE TABLE genres (
    id_genre TINYINT UNSIGNED NOT NULL AUTO_INCREMENT,
    genre VARCHAR(50) UNIQUE NOT NULL,

    PRIMARY KEY (id_genre)

);

CREATE TABLE film_genres (
    kode_film INT UNSIGNED NOT NULL,
    id_genre TINYINT UNSIGNED NOT NULL,

    PRIMARY KEY (kode_film, id_genre),

    CONSTRAINT fk_film_genre_film
        FOREIGN KEY (kode_film)
        REFERENCES films (kode_film)
        ON UPDATE CASCADE
        ON DELETE CASCADE,

    CONSTRAINT fk_film_genre_genre
        FOREIGN KEY (id_genre)
        REFERENCES genres (id_genre)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
);

CREATE TABLE studio_types (
    id_tipe_studio TINYINT UNSIGNED NOT NULL AUTO_INCREMENT,
    tipe_studio VARCHAR(30) NOT NULL UNIQUE,
    harga_tiket DECIMAL(10, 2) NOT NULL,
    PRIMARY KEY (id_tipe_studio),

    CONSTRAINT chk_studio_types_harga
        CHECK (harga_tiket > 0)
);

CREATE TABLE studios (
    id_studio SMALLINT UNSIGNED NOT NULL AUTO_INCREMENT,
    kode_studio VARCHAR(10) NOT NULL UNIQUE,
    nama_studio VARCHAR(50) NOT NULL UNIQUE,
    id_tipe_studio TINYINT UNSIGNED NOT NULL,

    PRIMARY KEY (id_studio),

    CONSTRAINT fk_studios_studio_types
        FOREIGN KEY (id_tipe_studio)
        REFERENCES studio_types (id_tipe_studio)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
);

CREATE TABLE seats (
    id_seat INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    id_studio SMALLINT UNSIGNED NOT NULL,
    no_kursi VARCHAR(10) NOT NULL,
    baris_label VARCHAR(5) NOT NULL,
    baris_grid TINYINT UNSIGNED NOT NULL,
    kolom_grid TINYINT UNSIGNED NOT NULL,
    kategori_kursi VARCHAR(20) NOT NULL DEFAULT 'REGULAR',
    is_active BOOLEAN NOT NULL DEFAULT TRUE,

    UNIQUE KEY uq_studio_no_kursi (id_studio, no_kursi),
    UNIQUE KEY uq_studio_grid_pos (id_studio, baris_grid, kolom_grid),

    CONSTRAINT fk_seats_studio
        FOREIGN KEY (id_studio) REFERENCES studios(id_studio)
        ON DELETE CASCADE
        ON UPDATE CASCADE
);


CREATE TABLE schedules (
    id_jadwal INT UNSIGNED NOT NULL AUTO_INCREMENT,
    tgl_tayang DATE NOT NULL,
    jam_tayang TIME NOT NULL,
    kode_film INT UNSIGNED NOT NULL,
    id_studio SMALLINT UNSIGNED NOT NULL,

    PRIMARY KEY (id_jadwal),

    CONSTRAINT uq_schedules_id_studio
        UNIQUE (id_studio, tgl_tayang, jam_tayang),

    CONSTRAINT uq_schedules_jadwal_studio
        UNIQUE (id_jadwal, id_studio),

    CONSTRAINT fk_schedules_films
        FOREIGN KEY (kode_film)
        REFERENCES films (kode_film)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,

    CONSTRAINT fk_schedules_studios
        FOREIGN KEY (id_studio)
        REFERENCES studios (id_studio)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
);

CREATE TABLE transactions (
    id_transaksi BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    no_transaksi VARCHAR(20) NOT NULL UNIQUE,
    tgl_transaksi DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    id_jadwal INT UNSIGNED NOT NULL,
    id_member INT UNSIGNED NOT NULL,
    total_bayar DECIMAL(10, 2) DEFAULT NULL,

    PRIMARY KEY (id_transaksi),

    CONSTRAINT chk_transactions_total
        CHECK (total_bayar >= 0),

    CONSTRAINT uq_transaction_id_jadwal
        UNIQUE (id_transaksi, id_jadwal),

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

CREATE TABLE transaction_details (
    id_transaksi BIGINT UNSIGNED NOT NULL,
    id_jadwal INT UNSIGNED NOT NULL,
    id_studio SMALLINT UNSIGNED NOT NULL,
    no_kursi VARCHAR(10) NOT NULL,
    harga_tiket DECIMAL(10, 2) NOT NULL,

    CONSTRAINT pk_transaction_details
        PRIMARY KEY (id_transaksi, no_kursi),

    CONSTRAINT uq_transaction_details_seat
        UNIQUE (id_jadwal, no_kursi),

    CONSTRAINT chk_transaction_details_harga
        CHECK (harga_tiket >= 0),

    CONSTRAINT fk_transaction_details_transactions
        FOREIGN KEY (id_transaksi, id_jadwal)
        REFERENCES transactions (id_transaksi, id_jadwal)
        ON UPDATE CASCADE
        ON DELETE CASCADE,

    CONSTRAINT fk_transaction_details_schedules
        FOREIGN KEY (id_jadwal, id_studio)
        REFERENCES schedules (id_jadwal, id_studio)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,

    CONSTRAINT fk_transaction_details_seats
        FOREIGN KEY (id_studio, no_kursi)
        REFERENCES seats (id_studio, no_kursi)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
);
