import db from "../config/db.js";


// HTTP Method | Endpoint          | Controller    | Service       | Repository
// ------------|-------------------|---------------|---------------|-----------
// POST        | /films            | createFilm    | createFilm    | create /
// GET         | /films            | getAllFilms   | getAllFilms   | findAll /
// GET         | /films/:kode_film | getFilmByCode | getFilmByCode | findByCode /
// PUT         | /films/:kode_film | updateFilm    | updateFilm    | update /
// DELETE      | /films/:kode_film | deleteFilm    | deleteFilm    | remove


export const countAll = async () => {
    const [[{ total }]] = await db.query(
        `SELECT COUNT(*) AS total FROM films`
    )
    return total
}


export const create = async (filmData) => {
    const { judul_film, klasifikasi, durasi_menit,
        sinopsis, poster_url, trailer_url } = filmData;
    await db.execute(
        `INSERT INTO films (judul_film, klasifikasi,
        durasi_menit, sinopsis, poster_url, trailer_url)
         VALUES ( ?, ?, ?, ?, ?, ?)`,
        [judul_film, klasifikasi, durasi_menit, sinopsis, poster_url, trailer_url],
    );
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
