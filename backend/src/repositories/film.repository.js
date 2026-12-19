import db from "../config/db.js";

export const createFilm = async (filmData) => {
    const { judul_film, durasi_menit } = filmData;

    const [result] = await db.execute(
        `INSERT INTO films (judul_film, durasi_menit)
         VALUES (?, ?)`,
        [judul_film, durasi_menit],
    );
    return result;
};

