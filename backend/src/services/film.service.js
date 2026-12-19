import * as filmRepository from "../repositories/film.repository.js";
import AppError from "../utils/appError.js";

export const createFilm = async (filmData) => {
    if (filmData.durasi_film <= 0) {
        // menghentikan program secara sengaja dan memicu pesan kesalahan (error) buatan sendiri.
        throw new AppError("Durasi film harus lebih dari 0", 400);
    } else {
        const result = await filmRepository.createFilm(filmData);
        return result;
    }
};
