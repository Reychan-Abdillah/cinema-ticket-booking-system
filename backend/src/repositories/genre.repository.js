import db from "../config/db.js"

// HTTP Method | Endpoint          | Controller     | Service        | Repository
// ------------|-------------------|----------------|----------------|-----------
// POST        | /genres           | createGenre    | createGenre    | create
// GET         | /genres            | getAllGenres   | getAllGenres   | findAll
// PATCH       | /genres/:id_genre  | updateGenre    | updateGenre    | update
// DELETE      | /genres/:id_genre  | deleteGenre    | deleteGenre    | remove


export const create = async (genre) => {
    await db.query(
        `INSERT INTO genres(genre)
        VALUES (?)`,
        [genre]
    )
}

export const findAll = async () => {
    const [rows] = await db.query(
        `SELECT
        g.id_genre,
        g.genre,
        COUNT(fg.id_genre) AS dipakai
        FROM genres AS g
        LEFT JOIN film_genres AS fg ON g.id_genre = fg.id_genre
        GROUP BY g.id_genre, g.genre`
    )
    return rows
}

export const update = async (genre, genreId) => {
    const [result] = await db.query(
        `UPDATE genres
        SET genre = ?
        WHERE id_genre = ?`,
        [genre, genreId]
    )
    return result.affectedRows
}

export const remove = async (genreId) => {
    const [result] = await db.query(
        `DELETE FROM genres
        WHERE id_genre = ?`,
        [genreId]
    )
    return result.affectedRows
}










