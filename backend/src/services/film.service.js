import * as filmRepository from "../repositories/film.repository.js";
import AppError from "../utils/appError.js";

export const createFilm = (filmData) => {
    if (filmData.durasi_menit <= 0) {
        throw new AppError("Pasitkan Durasi film benar", 400);
    }
    return filmRepository.createFilm(filmData);
};

export const getAllFilms = (page, limit) => {
    const offset = (page - 1) * limit;
    return filmRepository.findAll(offset, limit)
}
