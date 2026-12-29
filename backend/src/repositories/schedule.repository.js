import db from "../config/db.js";

export const create = async (schedule) => {
    const { tgl_tayang, jam_tayang, kode_film, id_studio } = schedule
    await db.query(
        `INSERT INTO schedules (tgl_tayang, jam_tayang, kode_film, id_studio)
        VALUES
        (?, ?, ?, ?)`,
        [tgl_tayang, jam_tayang, kode_film, id_studio]
    )
}


export const findAll = async () => {
    const [rows] = await db.query(
        `SELECT id_jadwal, tgl_tayang, jam_tayang, kode_film, id_studio
         FROM schedules`
    );
    return rows;
};

export const findById = async (scheduleId) => {
    const [[row]] = await db.query(
        `SELECT id_jadwal, tgl_tayang, jam_tayang, kode_film, id_studio
         FROM schedules
         WHERE id_jadwal = ?`,
        [scheduleId]
    );
    return row
};

export const remove = async (scheduleId) => {
    const [result] = await db.query(
        `DELETE FROM schedules WHERE id_jadwal = ?`,
        [scheduleId]
    );
    return result.affectedRows;
};
