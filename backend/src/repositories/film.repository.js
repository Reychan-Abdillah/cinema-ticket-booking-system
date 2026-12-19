import db from "../config/db.js";

export const createFilm = async (filmData) => {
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

