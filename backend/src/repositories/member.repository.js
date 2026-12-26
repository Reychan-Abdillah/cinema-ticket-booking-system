
import db from "../config/db.js";

export const create = async (member) => {
    const { nama_member, telp_member } = member;

    const [result] = await db.query(
        `INSERT INTO members (nama_member, telp_member)
         VALUES (?, ?)`,
        [nama_member, telp_member]
    );

    return result.insertId;
};

export const getAll = async () => {
    const [rows] = await db.query(
        `SELECT
            id_member,
            nama_member,
            telp_member
         FROM members
         ORDER BY id_member DESC`
    );

    return rows;
};

export const getById = async (id_member) => {
    const [rows] = await db.query(
        `SELECT
            id_member,
            nama_member,
            telp_member
         FROM members
         WHERE id_member = ?`,
        [id_member]
    );

    return rows[0] ?? null;
};

export const update = async (id_member, member) => {
    const { nama_member, telp_member } = member;

    const [result] = await db.query(
        `UPDATE members
         SET nama_member = ?, telp_member = ?
         WHERE id_member = ?`,
        [nama_member, telp_member, id_member]
    );

    return result.affectedRows;
};

export const remove = async (id_member) => {
    const [result] = await db.query(
        `DELETE FROM members
         WHERE id_member = ?`,
        [id_member]
    );

    return result.affectedRows;
};
