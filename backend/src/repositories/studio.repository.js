import db from "../config/db.js"

export const create = async (studio) => {
    const { nama_studio, id_tipe_studio } = studio
    const [row] = await db.query(
        `SELECT COALESCE(MAX(CAST(SUBSTRING(kode_studio, 4) AS UNSIGNED)), 0) AS last_number
        FROM studios`
    )
    const nextNum = Number(row[0].last_number) + 1
    const kode_studio = `ST-${String(nextNum).padStart(2, '0')}`

    const [result] = await db.query(
        `INSERT INTO studios(kode_studio, nama_studio, id_tipe_studio)
        VALUES (?, ?, ?)`,
        [kode_studio, nama_studio, id_tipe_studio]
    )
    return {
        id_studio: result.insertId,
        kode_studio
    };
}


export const findAll = async () => {
    const [rows] = await db.query(
        `SELECT id_studio, kode_studio, nama_studio, id_tipe_studio
         FROM studios`
    )
    return rows
}
export const findById = async (studioId) => {
    const [rows] = await db.query(
        `SELECT id_studio, kode_studio, nama_studio, id_tipe_studio
         FROM studios
         WHERE id_studio = ?`,
        [studioId]
    );
    return rows[0] || null;
};


export const update = async (studio, studioId) => {
    const { nama_studio, id_tipe_studio } = studio
    const [result] = await db.query(
        `UPDATE studios
            SET
                nama_studio = COALESCE(?, nama_studio),
                id_tipe_studio = COALESCE(?, id_tipe_studio)
            WHERE id_studio = ?`,
        [nama_studio, id_tipe_studio, studioId]
    )
    return result.affectedRows
}


export const remove = async (studioId) => {
    const [result] = await db.query(
        `DELETE FROM studios
        WHERE id_studio = ?`,
        [studioId]
    )
    return result.affectedRows
}
