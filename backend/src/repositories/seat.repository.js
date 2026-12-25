import db from "../config/db.js";
import withTransaction from "../utils/dbTransaction.utils.js";

export const findSeatsByStudioId = async (studioId) => {
    const [rows] = await db.query(
        `SELECT
            id_seat,
            id_studio,
            no_kursi,
            baris_label,
            baris_grid,
            kolom_grid,
            kategori_kursi,
            is_active
         FROM seats
         WHERE id_studio = ?
         ORDER BY baris_grid ASC, kolom_grid ASC`,
        [studioId]
    );
    return rows;
};

export const setSeats = async (seats, studioId) => {
    return withTransaction(db, async (connection) => {
        const [existingSeats] = await connection.query(
            `SELECT id_seat, no_kursi, baris_grid, kolom_grid FROM seats WHERE id_studio = ?`,
            [studioId]
        );

        const newSeatsCoords = new Set(
            seats.map((seat) => `${seat.baris_grid}-${seat.kolom_grid}`)
        );
        const removedSeats = existingSeats.filter((oldSeat) => {
            const coord = `${oldSeat.baris_grid}-${oldSeat.kolom_grid}`;
            return !newSeatsCoords.has(coord);
        });

        if (removedSeats.length > 0) {
            const removedNoKursi = removedSeats.map((s) => s.no_kursi);
            const [referencedRows] = await connection.query(
                `SELECT DISTINCT no_kursi
                 FROM transaction_details
                 WHERE id_studio = ? AND no_kursi IN (?)`,
                [studioId, removedNoKursi]
            );

            if (referencedRows.length > 0) {
                const blockedNoKursiSet = new Set(referencedRows.map((r) => r.no_kursi));
                const blockedSeatNumbers = removedSeats
                    .filter((s) => blockedNoKursiSet.has(s.no_kursi))
                    .map((s) => s.no_kursi);

                return {
                    success: false,
                    reason: "REFERENCED",
                    blockedSeats: blockedSeatNumbers,
                };
            }

            const removedIds = removedSeats.map((s) => s.id_seat);
            await connection.query(
                `DELETE FROM seats WHERE id_seat IN (?)`,
                [removedIds]
            );
        }
        if (seats.length > 0) {
            const values = seats.map((seat) => [
                studioId,
                seat.no_kursi,
                seat.baris_label,
                seat.baris_grid,
                seat.kolom_grid,
                seat.kategori_kursi ?? "REGULAR",
                seat.is_active ?? true,
            ]);

            await connection.query(
                `INSERT INTO seats (
                    id_studio,
                    no_kursi,
                    baris_label,
                    baris_grid,
                    kolom_grid,
                    kategori_kursi,
                    is_active
                )
                VALUES ?
                ON DUPLICATE KEY UPDATE
                    no_kursi = VALUES(no_kursi),
                    baris_label = VALUES(baris_label),
                    baris_grid = VALUES(baris_grid),
                    kolom_grid = VALUES(kolom_grid),
                    kategori_kursi = VALUES(kategori_kursi),
                    is_active = VALUES(is_active)`,
                [values]
            );
        }
        return { success: true };
    });
};
