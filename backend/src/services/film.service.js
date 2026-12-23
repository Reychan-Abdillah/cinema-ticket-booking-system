import * as filmRepository from "../repositories/film.repository.js";
import AppError from "../utils/appError.utils.js";

export const createFilmWithGenres = async (filmData) => {
    await filmRepository.createFilmWithGenres(filmData);
};

// perlu perubahan perhitungan total agar performa database stabil
export const getAllFilms = async (limit, offset) => {
    const films = await filmRepository.findAll(limit, offset)
    const total = await filmRepository.countAll();
    const meta = {
        page: (offset / limit) + 1,
        limit: limit,
        total: total,
        totalPages: Math.ceil(total / limit)
    }
    return { films, meta }

}

export const getFilmByCode = async (filmCode) => {
    const film = await filmRepository.findByCode(filmCode)
    if (!film) {
        throw new AppError("Film Not Found", 404);
    }
    return film
}

export const updateFilm = async (filmCode, data) => {
    const affectedRows = await filmRepository.updateFilm(filmCode, data)
    if (affectedRows === 0) {
        throw new AppError("Film Not Found", 404)
    }
}

export const deleteFilm = async (filmCode) => {
    const affectedRows = await filmRepository.remove(filmCode)
    if (affectedRows === 0) {
        throw new AppError("Film Not Found", 404)
    }
}
