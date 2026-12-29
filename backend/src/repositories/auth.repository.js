import db from "../config/db.js"

export const create = async (userData) => {
    const { nama_member, email, telp_member, password_hash, role } = userData
    const newUser = [
        nama_member,
        email,
        telp_member,
        password_hash,
        role ?? "user"
    ]
    const [result] = await db.query(
        `INSERT INTO members (nama_member, email, telp_member, password_hash, role)
        VALUES
        (?, ?, ?, ?, ?)`,
        newUser
    )
    return result
}

export const findByEmail = async (email) => {
    const [rows] = await db.query(
        `SELECT id_member, nama_member, email,
            telp_member, password_hash, role
         FROM members
         WHERE email = ?`,
        [email]
    );

    return rows[0] ?? null;
};
