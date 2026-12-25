-- USE db_penjualan_tiket_bioskop;

-- -- =========================================
-- -- 1. SEED MEMBERS & MEMBER PHONES
-- -- =========================================
-- INSERT INTO members (id_member, nama_member) VALUES
-- ('MBR001', 'Andi Pratama'),
-- ('MBR002', 'Siti Rahmawati'),
-- ('MBR003', 'Budi Santoso');

-- INSERT INTO member_phones (id_member, telp_member) VALUES
-- ('MBR001', '081234567890'),
-- ('MBR001', '085711223344'),
-- ('MBR002', '081398765432'),
-- ('MBR003', '082155667788');

-- -- =========================================
-- -- 2. SEED FILMS & FILM GENRES
-- -- (kode_film otomatis terisi 1, 2, 3)
-- -- =========================================
-- INSERT INTO films (judul_film, klasifikasi, durasi_menit, sinopsis, poster_url, trailer_url) VALUES
-- ('Dune: Part Two', 13, 166, 'Paul Atreides bersatu dengan Chani dan bangsa Fremen untuk membalas dendam kepada para konspirator yang menghancurkan keluarganya.', 'https://example.com', 'https://example.com'),
-- ('Agak Laen', 13, 119, 'Empat sekawan penjaga rumah hantu pasar malam harus menyembunyikan jasad seorang pengunjung yang meninggal karena serangan jantung.', 'https://example.com', 'https://example.com'),
-- ('Oppenheimer', 17, 180, 'Kisah ilmuwan fisikawan teoretis J. Robert Oppenheimer dan perannya dalam pengembangan bom atom pertama di Proyek Manhattan.', 'https://example.com', 'https://example.com');

-- INSERT INTO film_genres (kode_film, genre) VALUES
-- (1, 'Sci-Fi'),
-- (1, 'Adventure'),
-- (2, 'Comedy'),
-- (2, 'Horror'),
-- (3, 'Biography'),
-- (3, 'Drama');

-- -- =========================================
-- -- 3. SEED STUDIO TYPES, STUDIOS & SEATS
-- -- =========================================
-- INSERT INTO studio_types (tipe_studio, harga_tiket) VALUES
-- ('REGULER', 45000.00),
-- ('PREMIERE', 85000.00),
-- ('IMAX', 70000.00);

-- INSERT INTO studios (kode_studio, nama_studio, tipe_studio) VALUES
-- ('STD01', 'Studio 1', 'REGULER'),
-- ('STD02', 'Studio 2', 'PREMIERE'),
-- ('STD03', 'Studio 3 IMAX', 'IMAX');

-- INSERT INTO seats (kode_studio, no_kursi) VALUES
-- ('STD01', 'A1'), ('STD01', 'A2'), ('STD01', 'A3'), ('STD01', 'B1'), ('STD01', 'B2'),
-- ('STD02', 'A1'), ('STD02', 'A2'), ('STD02', 'B1'), ('STD02', 'B2'),
-- ('STD03', 'C1'), ('STD03', 'C2'), ('STD03', 'C3'), ('STD03', 'D1'), ('STD03', 'D2');

-- -- =========================================
-- -- 4. SEED SCHEDULES
-- -- =========================================
-- INSERT INTO schedules (id_jadwal, tgl_tayang, jam_tayang, kode_film, kode_studio) VALUES
-- ('JDW001', '2026-12-22', '14:30:00', 1, 'STD03'), -- Dune: Part Two di IMAX (70.000/tiket)
-- ('JDW002', '2026-12-22', '19:00:00', 2, 'STD01'), -- Agak Laen di REGULER (45.000/tiket)
-- ('JDW003', '2026-12-23', '20:15:00', 3, 'STD02'); -- Oppenheimer di PREMIERE (85.000/tiket)

-- -- =========================================
-- -- 5. SEED TRANSACTIONS & TRANSACTION DETAILS
-- -- (total_bayar = jumlah kursi x harga_tiket tipe studio)
-- -- =========================================
-- INSERT INTO transactions (no_transaksi, tgl_beli, id_member, id_jadwal, total_bayar) VALUES
-- ('TRX001', '2026-12-21', 'MBR001', 'JDW001', 140000.00), -- 2 tiket IMAX @70.000
-- ('TRX002', '2026-12-21', 'MBR002', 'JDW002', 135000.00), -- 3 tiket REGULER @45.000
-- ('TRX003', '2026-12-21', 'MBR003', 'JDW003', 170000.00); -- 2 tiket PREMIERE @85.000

-- INSERT INTO transaction_details (no_transaksi, id_jadwal, kode_studio, no_kursi) VALUES
-- ('TRX001', 'JDW001', 'STD03', 'C1'),
-- ('TRX001', 'JDW001', 'STD03', 'C2'),
-- ('TRX002', 'JDW002', 'STD01', 'A1'),
-- ('TRX002', 'JDW002', 'STD01', 'A2'),
-- ('TRX002', 'JDW002', 'STD01', 'A3'),
-- ('TRX003', 'JDW003', 'STD02', 'A1'),
-- ('TRX003', 'JDW003', 'STD02', 'A2');
