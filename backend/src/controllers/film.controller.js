import * as filmService from "../services/film.service.js";
import sendResponse from "../utils/response.utils.js";

export const createFilm = async (req, res) => {
    const result = await filmService.createFilm(req.body);
    return sendResponse(res, 201, {
        message: "Film berhasil ditambahkan",
        data: result,
    });
};

export const getAllFilms = async (req, res) => {
    const { page, limit } = req.pagination
    const result = await filmService.getAllFilms(page, limit)
    return sendResponse(res, 200, result);
}

export const getFilmByCode = async (req, res) => {
    const filmCode = req.params.kode_film
    const result = await filmService.getFilmByCode(filmCode)
    return sendResponse(res, 200, result)
}

