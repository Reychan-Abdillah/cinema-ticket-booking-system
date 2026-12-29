import db from "../config/db.js";
import withTransaction from "../utils/dbTransaction.utils.js";

export const getAllForAdmin = async () => {
    const [rows] = await db.query(
        `SELECT
            -- Transactions
            t.id_transaksi,
            t.no_transaksi,
            t.tgl_transaksi,
            t.id_jadwal,
            t.id_member,
            t.total_bayar,

            -- Members
            m.nama_member,
            m.telp_member,

            -- Schedules
            sc.tgl_tayang,
            sc.jam_tayang,

            -- Films
            f.kode_film,
            f.judul_film,
            f.klasifikasi,
            f.durasi_menit,
            f.sinopsis,
            f.poster_url,
            f.trailer_url,

            -- Studios
            s.id_studio,
            s.kode_studio,
            s.nama_studio,

            -- Studio Types
            st.id_tipe_studio,
            st.tipe_studio,
            st.harga_tiket AS harga_tiket_studio,

            -- Transaction Details
            td.no_kursi,
            td.harga_tiket,

            -- Seats
            se.id_seat,
            se.baris_label,
            se.baris_grid,
            se.kolom_grid,
            se.kategori_kursi,
            se.is_active

         FROM transactions AS t

         JOIN members AS m
            ON m.id_member = t.id_member

         JOIN schedules AS sc
            ON sc.id_jadwal = t.id_jadwal

         JOIN films AS f
            ON f.kode_film = sc.kode_film

         JOIN studios AS s
            ON s.id_studio = sc.id_studio

         JOIN studio_types AS st
            ON st.id_tipe_studio = s.id_tipe_studio

         JOIN transaction_details AS td
            ON td.id_transaksi = t.id_transaksi

         JOIN seats AS se
            ON se.id_studio = td.id_studio
            AND se.no_kursi = td.no_kursi

         ORDER BY t.id_transaksi DESC, td.no_kursi ASC`
    );

    const transactions = new Map();

    for (const row of rows) {
        if (!transactions.has(row.id_transaksi)) {
            transactions.set(row.id_transaksi, {
                id_transaksi: row.id_transaksi,
                no_transaksi: row.no_transaksi,
                tgl_transaksi: row.tgl_transaksi,
                id_jadwal: row.id_jadwal,
                id_member: row.id_member,
                total_bayar: row.total_bayar,

                member: {
                    nama_member: row.nama_member,
                    telp_member: row.telp_member
                },

                jadwal: {
                    tgl_tayang: row.tgl_tayang,
                    jam_tayang: row.jam_tayang,

                    film: {
                        kode_film: row.kode_film,
                        judul_film: row.judul_film,
                        klasifikasi: row.klasifikasi,
                        durasi_menit: row.durasi_menit,
                        sinopsis: row.sinopsis,
                        poster_url: row.poster_url,
                        trailer_url: row.trailer_url
                    },

                    studio: {
                        id_studio: row.id_studio,
                        kode_studio: row.kode_studio,
                        nama_studio: row.nama_studio,

                        tipe_studio: {
                            id_tipe_studio: row.id_tipe_studio,
                            tipe_studio: row.tipe_studio,
                            harga_tiket: row.harga_tiket_studio
                        }
                    }
                },

                kursi: []
            });
        }

        if (row.no_kursi !== null) {
            transactions.get(row.id_transaksi).kursi.push({
                no_kursi: row.no_kursi,
                harga_tiket: row.harga_tiket,
                id_seat: row.id_seat,
                baris_label: row.baris_label,
                baris_grid: row.baris_grid,
                kolom_grid: row.kolom_grid,
                kategori_kursi: row.kategori_kursi,
                is_active: row.is_active
            });
        }
    }

    return Array.from(transactions.values());
};



export const create = async (transaction) => {
    const { id_jadwal, id_member, kursi } = transaction;

    return withTransaction(db, async (Connection) => {
        const [schedulesRow] = await Connection.query(
            `SELECT
        sc.id_studio,
        st.harga_tiket
       FROM schedules AS sc
       JOIN studios AS s ON s.id_studio = sc.id_studio
       JOIN studio_types AS st ON st.id_tipe_studio = s.id_tipe_studio
       WHERE sc.id_jadwal = ?`,
            [id_jadwal]
        );
        if (!schedulesRow[0]) {
            return null
        }
        const id_studio = schedulesRow[0].id_studio;
        const harga_tiket = Number(schedulesRow[0].harga_tiket);
        const total_bayar = harga_tiket * kursi.length;

        const [row] = await Connection.query(
            `SELECT COALESCE(MAX(CAST(SUBSTRING(no_transaksi, 4) AS UNSIGNED)), 0) AS last_number
        FROM transactions FOR UPDATE`
        )
        const nextNum = Number(row[0].last_number) + 1
        const no_transaksi = `TX-${String(nextNum).padStart(2, '0')}`

        const [result] = await Connection.query(
            `INSERT INTO transactions
            (no_transaksi, id_jadwal, id_member, total_bayar)
            VALUES
            (?, ?, ?, ?)`,
            [no_transaksi, id_jadwal, id_member, total_bayar]
        );

        const id_transaksi = result.insertId;

        const detailValues = kursi.map((no_kursi) => [
            id_transaksi,
            id_jadwal,
            id_studio,
            no_kursi,
            harga_tiket,
        ]);

        await Connection.query(
            `INSERT INTO transaction_details
            (id_transaksi, id_jadwal, id_studio, no_kursi, harga_tiket)
            VALUES ?`,
            [detailValues]
        );

        return id_transaksi;
    });
};

export const findByIdMember = async (id_member) => {
    const [rows] = await db.query(
        `SELECT
            t.no_transaksi,
            t.tgl_transaksi,
            j.id_jadwal,
            s.nama_studio,
            t.total_bayar
        FROM transactions AS t
        JOIN schedules AS j ON j.id_jadwal = t.id_jadwal
        JOIN studios AS s ON s.id_studio = j.id_studio
        WHERE t.id_member = ?
        ORDER BY t.id_transaksi DESC`,
        [id_member]
    );

    return rows;
};

export const getById = async (id_transaksi) => {
    const [rows] = await db.query(
        `SELECT
            t.id_transaksi, t.no_transaksi, t.tgl_transaksi, t.id_jadwal,
            t.id_member, t.total_bayar,

            m.nama_member, m.telp_member,
            sc.tgl_tayang, sc.jam_tayang,
            f.kode_film, f.judul_film,
            s.id_studio, s.kode_studio, s.nama_studio,

            td.no_kursi, td.harga_tiket

        FROM transactions AS t
        JOIN members AS m
            ON m.id_member = t.id_member
        JOIN schedules AS sc
            ON sc.id_jadwal = t.id_jadwal
        JOIN films AS f
            ON f.kode_film = sc.kode_film
        JOIN studios AS s
            ON s.id_studio = sc.id_studio
        JOIN transaction_details AS td
            ON td.id_transaksi = t.id_transaksi

        WHERE t.id_transaksi = ?
        ORDER BY td.no_kursi ASC`,
        [id_transaksi]
    );

    if (rows.length === 0) {
        return null;
    }

    const transaction = {
        id_transaksi: rows[0].id_transaksi,
        no_transaksi: rows[0].no_transaksi,
        tgl_transaksi: rows[0].tgl_transaksi,
        id_jadwal: rows[0].id_jadwal,
        id_member: rows[0].id_member,
        total_bayar: rows[0].total_bayar,

        member: {
            nama_member: rows[0].nama_member,
            telp_member: rows[0].telp_member,
        },

        jadwal: {
            tgl_tayang: rows[0].tgl_tayang,
            jam_tayang: rows[0].jam_tayang,
            film: {
                kode_film: rows[0].kode_film,
                judul_film: rows[0].judul_film,
            },
            studio: {
                id_studio: rows[0].id_studio,
                kode_studio: rows[0].kode_studio,
                nama_studio: rows[0].nama_studio,
            },
        },

        kursi: rows.map((row) => ({
            no_kursi: row.no_kursi,
            harga_tiket: row.harga_tiket,
        })),
    };

    return transaction;
};
