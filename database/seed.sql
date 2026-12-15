INSERT INTO
    members (id_member, nama_member)
VALUES
    ('MB01', 'Reni'),
    ('MB02', 'Yoga'),
    ('MB03', 'Andi'),
    ('MB04', 'Sinta'),
    ('MB05', 'Dimas');

INSERT INTO
    member_phones (id_member, telp_member)
VALUES
    ('MB01', '0812-7000-100'),
    ('MB01', '0853-7000-200'),
    ('MB02', '0813-8000-300'),
    ('MB03', '0812-9000-400'),
    ('MB04', '0852-6000-500'),
    ('MB05', '0811-5000-600');

INSERT INTO
    cashiers (id_kasir, nama_kasir)
VALUES
    ('KS01', 'Tono'),
    ('KS02', 'Mira'),
    ('KS03', 'Budi'),
    ('KS04', 'Nina'),
    ('KS05', 'Raka');

INSERT INTO
    films (kode_film, judul_film, durasi_menit)
VALUES
    ('FL01', 'Jejak di Pantai', 110),
    ('FL02', 'Kode Rahasia', 125),
    ('FL03', '3726 MDPL', 94),
    ('FL04', 'Kimi no Na wa', 106),
    ('FL05', 'Jangan Buang Ibu', 119),
    ('FL06', 'Spider-Man: No Way Home', 148);

INSERT INTO
    film_genres (kode_film, genre)
VALUES
    ('FL01', 'Drama'),
    ('FL01', 'Keluarga'),
    ('FL02', 'Aksi'),
    ('FL02', 'Misteri'),
    ('FL03', 'Drama'),
    ('FL03', 'Romansa'),
    ('FL04', 'Animasi'),
    ('FL04', 'Romansa'),
    ('FL04', 'Fantasi'),
    ('FL05', 'Drama'),
    ('FL05', 'Keluarga'),
    ('FL06', 'Aksi'),
    ('FL06', 'Petualangan'),
    ('FL06', 'Fiksi Ilmiah');

INSERT INTO
    studio_types (tipe_studio, harga_tiket)
VALUES
    ('Regular', 35000),
    ('Premium', 60000),
    ('Deluxe', 75000),
    ('IMAX', 85000),
    ('Premiere', 100000);

INSERT INTO
    studios (kode_studio, nama_studio, tipe_studio)
VALUES
    ('ST01', 'Studio 1', 'Regular'),
    ('ST02', 'Studio 2', 'Premium'),
    ('ST03', 'Studio 3', 'Deluxe'),
    ('ST04', 'Studio 4', 'IMAX'),
    ('ST05', 'Studio 5', 'Premiere');

INSERT INTO schedules (id_jadwal, tgl_tayang, jam_tayang, kode_film, kode_studio)
VALUES
    ('JD01', '2026-11-07', '13:00:00', 'FL01', 'ST01'),
    ('JD02', '2026-11-07', '19:00:00', 'FL02', 'ST02'),
    ('JD03', '2026-11-08', '16:00:00', 'FL01', 'ST02'),
    ('JD04', '2026-11-08', '19:00:00', 'FL03', 'ST03'),
    ('JD05', '2026-11-09', '13:00:00', 'FL04', 'ST04'),
    ('JD06', '2026-11-09', '16:00:00', 'FL05', 'ST05'),
    ('JD07', '2026-11-10', '13:00:00', 'FL06', 'ST01'),
    ('JD08', '2026-11-10', '19:00:00', 'FL03', 'ST02');

INSERT INTO transactions (no_transaksi, tgl_beli, id_member, id_kasir, id_jadwal, total_bayar)
VALUES
    ('TX001', '2026-11-06', 'MB01', 'KS01', 'JD01', 105000),
    ('TX002', '2026-11-07', 'MB02', 'KS02', 'JD02', 120000),
    ('TX003', '2026-11-08', 'MB01', 'KS01', 'JD03', 120000),
    ('TX004', '2026-11-08', 'MB03', 'KS03', 'JD04', 150000),
    ('TX005', '2026-11-09', 'MB04', 'KS04', 'JD05', 170000),
    ('TX006', '2026-11-09', 'MB05', 'KS05', 'JD06', 100000),
    ('TX007', '2026-11-10', 'MB02', 'KS02', 'JD07', 70000),
    ('TX008', '2026-11-10', 'MB03', 'KS03', 'JD08', 180000);


INSERT INTO
    transaction_details (no_transaksi, no_kursi)
VALUES
    ('TX001', 'A1'),
    ('TX001', 'A2'),
    ('TX001', 'A3'),
    ('TX002', 'C5'),
    ('TX002', 'C6'),
    ('TX003', 'A1'),
    ('TX003', 'A2'),
    ('TX004', 'B1'),
    ('TX004', 'B2'),
    ('TX005', 'D1'),
    ('TX005', 'D2'),
    ('TX006', 'E1'),
    ('TX007', 'F1'),
    ('TX007', 'F2'),
    ('TX008', 'G1'),
    ('TX008', 'G2'),
    ('TX008', 'G3');
