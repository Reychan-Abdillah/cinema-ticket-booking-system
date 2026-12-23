import db from "../config/db.js";
import withTransaction from "../utils/dbTransaction.utils.js";


// HTTP Method | Endpoint          | Controller    | Service       | Repository
// ------------|-------------------|---------------|---------------|-----------
// POST        | /films            | createFilm    | createFilm    | create
// GET         | /films            | getAllFilms   | getAllFilms   | findAll
// GET         | /films/:kode_film | getFilmByCode | getFilmByCode | findByCode
// PATCH         | /films/:kode_film | updateFilm    | updateFilm    | update
// DELETE      | /films/:kode_film | deleteFilm    | deleteFilm    | remove


export const countAll = async () => {
    const [[{ total }]] = await db.query(
        `SELECT COUNT(*) AS total FROM films`
    )
    return total
}



export const createFilmWithGenres = (filmData) => {
    return withTransaction(db, async (connection) => {
        const {
            judul_film,
            klasifikasi,
            durasi_menit,
            sinopsis,
            poster_url,
            trailer_url,
            genreIds
        } = filmData;

        const [result] = await connection.execute(
            `INSERT INTO films (judul_film, klasifikasi, durasi_menit, sinopsis, poster_url, trailer_url)
             VALUES (?, ?, ?, ?, ?, ?)`,
            [judul_film, klasifikasi, durasi_menit, sinopsis, poster_url, trailer_url]
        );

        const filmCode = result.insertId;

        if (genreIds && genreIds.length > 0) {
            const genreValues = genreIds.map((idGenre) => [filmCode, idGenre]);

            await connection.query(
                `INSERT INTO film_genres (kode_film, id_genre) VALUES ?`,
                [genreValues]
            );
        }
    });
};


export const findAll = async (limit, offset) => {
    const [rows] = await db.query(
        `SELECT kode_film, judul_film, klasifikasi, durasi_menit, sinopsis, poster_url, trailer_url
        FROM films ORDER BY kode_film LIMIT ? OFFSET ?`,
        [limit, offset]
    )
    return rows
}

export const findByCode = async (filmCode) => {
    const [[row]] = await db.execute(
        `SELECT kode_film, judul_film, klasifikasi, durasi_menit, sinopsis, poster_url, trailer_url
        FROM films WHERE kode_film = ?`,
        [filmCode]
    )
    return row ?? null
}

export const updateFilm = async (filmCode, filmData) => {
    const [result] = await db.execute(
        `UPDATE films
        SET
            judul_film = COALESCE(?, judul_film),
            klasifikasi = COALESCE(?, klasifikasi),
            durasi_menit = COALESCE(?, durasi_menit),
            sinopsis = COALESCE(?, sinopsis),
            poster_url = COALESCE(?, poster_url),
            trailer_url = COALESCE(?, trailer_url)
        WHERE kode_film = ?`,
        [
            filmData.judul_film ?? null,
            filmData.klasifikasi ?? null,
            filmData.durasi_menit ?? null,
            filmData.sinopsis ?? null,
            filmData.poster_url ?? null,
            filmData.trailer_url ?? null,
            filmCode
        ]
    );
    return result.affectedRows
};

export const remove = async (kode_film) => {
    const [result] = await db.execute(
        `DELETE FROM films WHERE kode_film = ?;`,
        [kode_film]
    )
    return result.affectedRows
}
