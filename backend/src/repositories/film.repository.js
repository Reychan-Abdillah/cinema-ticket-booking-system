import db from "../config/db.js";


// HTTP Method | Endpoint          | Controller    | Service       | Repository
// ------------|-------------------|---------------|---------------|-----------
// POST        | /films            | createFilm    | createFilm    | create
// GET         | /films            | getAllFilms   | getAllFilms   | findAll
// GET         | /films/:kode_film | getFilmByCode | getFilmByCode | findByCode
// PUT         | /films/:kode_film | updateFilm    | updateFilm    | update
// DELETE      | /films/:kode_film | deleteFilm    | deleteFilm    | remove

export const create = async (filmData) => {
    const { judul_film, klasifikasi, durasi_menit,
        sinopsis, poster_url, trailer_url } = filmData;

    const [result] = await db.execute(
        `INSERT INTO films (judul_film, klasifikasi,
        durasi_menit, sinopsis, poster_url, trailer_url)
         VALUES ( ?, ?, ?, ?, ?, ?)`,
        [judul_film, klasifikasi, durasi_menit, sinopsis, poster_url, trailer_url],
    );
    return result;
};

export const findAll = async (offset, limit) => {
    const [rows] = await db.query(
        `SELECT kode_film, judul_film, klasifikasi, durasi_menit, sinopsis, poster_url, trailer_url
        FROM films ORDER BY kode_film LIMIT ? OFFSET ?`,
        [limit, offset]
    )
    return rows
}

export const findByCode = async (filmCode) => {
    const [row] = await db.execute(
        `SELECT kode_film, judul_film, klasifikasi, durasi_menit, sinopsis, poster_url, trailer_url
        FROM films WHERE kode_film = ?`,
        [filmCode]
    )
    return row
}


