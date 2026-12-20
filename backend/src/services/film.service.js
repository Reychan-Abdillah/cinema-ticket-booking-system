import * as filmRepository from "../repositories/film.repository.js";
import AppError from "../utils/appError.js";

export const createFilm = (filmData) => {
    return filmRepository.createFilm(filmData);
};

export const getAllFilms = async (page, limit) => {
    const offset = (page - 1) * limit;
    const result = await filmRepository.findAll(offset, limit)
    return result
}

export const getFilmByCode = async (filmCode) => {
    const result = await filmRepository.findByCode(filmCode)
    if (result.length <= 0) {
        throw new AppError("Film Not Found", 404);
    }
    return result
}

export const updateFilm = async (filmCode, data) => {
    const result = await filmRepository.updateFilm(filmCode, data)
    if (result.affectedRows === 0) {
        throw new AppError("Film Not Found", 404);
    }
}

export const deleteFilm = async (filmCode) => {
    const result = await filmRepository.remove(filmCode)
    if (result.affectedRows === 0) {
        throw new AppError("Film Not Found", 404);
    }
}
