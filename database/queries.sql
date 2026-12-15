WITH member_phone_list AS (
    SELECT
    id_member,
    GROUP_CONCAT(telp_member SEPARATOR "; ") AS daftar_telepon
    FROM member_phones
    GROUP BY id_member
),

film_genre_list AS (
    SELECT
    kode_film,
    GROUP_CONCAT(genre ORDER BY genre SEPARATOR "; ") AS daftar_genre
    FROM film_genres
    GROUP BY kode_film
),

transaction_seat_list AS (
    SELECT
    no_transaksi,
    GROUP_CONCAT( no_kursi ORDER BY no_kursi SEPARATOR "; ") as list_kursi
    FROM transaction_details
    GROUP BY no_transaksi
)

    SELECT
        t.no_transaksi,
        t.tgl_beli,
        m.id_member,
        m.nama_member,
        mp.daftar_telepon AS telp_member,
        c.id_kasir,
        c.nama_kasir,
        j.id_jadwal,
        j.tgl_tayang,
        j.jam_tayang,
        f.kode_film,
        f.judul_film,
        fg.daftar_genre AS genre,
        f.durasi_menit,
        s.kode_studio,
        s.nama_studio,
        st.tipe_studio,
        st.harga_tiket,
        td.list_kursi AS no_kursi,
        t.total_bayar
    FROM transactions AS t
    JOIN members AS m ON m.id_member = t.id_member
    LEFT JOIN member_phone_list AS mp ON mp.id_member = m.id_member
    JOIN cashiers AS c ON c.id_kasir = t.id_kasir
    JOIN schedules AS j ON j.id_jadwal = t.id_jadwal
    JOIN films AS f ON f.kode_film = j.kode_film
    JOIN studios AS s ON s.kode_studio = j.kode_studio
    JOIN film_genre_list AS fg ON fg.kode_film = f.kode_film
    JOIN studio_types AS st ON st.tipe_studio = s.tipe_studio
    JOIN transaction_seat_list AS td ON td.no_transaksi = t.no_transaksi
    ORDER BY t.no_transaksi ASC;

    SELECT
        j.id_jadwal,
        f.judul_film,
        st.tipe_studio,
        st.harga_tiket,
        COUNT(td.no_kursi) AS tiket_terjual,
        st.harga_tiket * COUNT(td.no_kursi) AS total_pendapatan
    FROM transactions AS t
    JOIN transaction_details AS td ON td.no_transaksi = t.no_transaksi
    JOIN schedules AS j ON j.id_jadwal = t.id_jadwal
    JOIN films AS f ON f.kode_film = j.kode_film
    JOIN studios AS s ON s.kode_studio = j.kode_studio
    JOIN studio_types AS st ON st.tipe_studio = s.tipe_studio
    GROUP BY j.id_jadwal;



WITH total_transaction AS (
    SELECT
        t.id_kasir,
        COUNT(t.no_transaksi) AS jumlah_transaksi
    FROM transactions AS t
    GROUP BY t.id_kasir
),
total_ticket AS (
    SELECT
        t.id_kasir,
        COUNT(td.no_kursi) AS jumlah_ticket_terjual
    FROM transactions AS t
    LEFT JOIN transaction_details AS td
        ON td.no_transaksi = t.no_transaksi
    GROUP BY t.id_kasir
),
total_pendapatan AS (
    SELECT
        id_kasir,
    SUM(total_bayar) AS pendapatan
    FROM transactions AS t
    GROUP BY t.id_kasir
)

    SELECT
        ttx.id_kasir,
        c.nama_kasir,
        ttx.jumlah_transaksi,
        tc.jumlah_ticket_terjual,
        tp.pendapatan AS total_pendapatan,
        tc.jumlah_ticket_terjual / ttx.jumlah_transaksi AS rata_rata_tiket,
        tp.pendapatan / ttx.jumlah_transaksi AS rata_rata_nilai_transaksi
    FROM total_transaction AS ttx
    LEFT JOIN cashiers AS c ON c.id_kasir = ttx.id_kasir
    JOIN total_ticket AS tc ON tc.id_kasir = ttx.id_kasir
    JOIN total_pendapatan AS tp ON tp.id_kasir = ttx.id_kasir;
