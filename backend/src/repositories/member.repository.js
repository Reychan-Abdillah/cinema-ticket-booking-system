
import db from "../config/db.js";

export const create = async (member) => {
    const { nama_member, email, telp_member } = member;

    const [result] = await db.query(
        `INSERT INTO members (
            nama_member,
            email,
            telp_member,
            password_hash,
            role
        )
        VALUES (?, ?, ?, ?, 'user')`,
        [nama_member, email, telp_member, member.password_hash]
    );

    return result.insertId;
};

export const getAll = async () => {
    const [rows] = await db.query(
        `SELECT
            id_member,
            nama_member,
            email,
            telp_member,
            role,
            created_at,
            updated_at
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
            email,
            telp_member,
            role,
            created_at,
            updated_at
         FROM members
         WHERE id_member = ?`,
        [id_member]
    );

    return rows[0] ?? null;
};

export const update = async (id_member, member) => {
    const { nama_member, email, telp_member } = member;

    const [result] = await db.query(
        `UPDATE members
         SET
            nama_member = ?,
            email = ?,
            telp_member = ?
         WHERE id_member = ?`,
        [nama_member, email, telp_member, id_member]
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
