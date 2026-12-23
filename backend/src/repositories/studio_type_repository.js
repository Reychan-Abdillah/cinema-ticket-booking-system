import db from "../config/db.js"

export const create = async (studioType) => {
    const { tipe_studio, harga_tiket } = studioType
    await db.query(
        `INSERT INTO studio_types
        (tipe_studio, harga_tiket)
        VALUES (?, ?)`,
        [tipe_studio, harga_tiket]
    )
}

export const findAll = async () => {
    const [rows] = await db.query(`
        SELECT id_tipe_studio, tipe_studio, harga_tiket
        FROM studio_types
        ORDER BY harga_tiket ASC`)
    return rows
}

export const update = async (studioType, studioTypeId) => {
    const { tipe_studio, harga_tiket } = studioType
    const [result] = await db.query(
        `UPDATE studio_types
            SET
                tipe_studio = COALESCE(?, tipe_studio),
                harga_tiket = COALESCE(?, harga_tiket)
            WHERE id_tipe_studio = ?`,
        [tipe_studio ?? null, harga_tiket ?? null, studioTypeId ?? null]
    )
    return result.affectedRows
}

export const remove = async (studioTypeId) => {
    const [result] = await db.query(
        `DELETE FROM studio_types
        WHERE id_tipe_studio = ?`,
        [studioTypeId]
    )
    return result.affectedRows
}
