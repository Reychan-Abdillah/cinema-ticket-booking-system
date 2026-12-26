import * as filmService from "../services/film.service.js";
import jsend from "../utils/jsend.utils.js";

export const createFilm = async (req, res) => {
    const filmData = req.body
    await filmService.createFilmWithGenres(filmData);
    return jsend.success(res, null, 201);
};

export const getAllFilms = async (req, res) => {
    const { limit, offset } = req.pagination
    const { films, meta } = await filmService.getAllFilms(limit, offset)
    return jsend.success(res, { films, meta })
}

export const getFilmByCode = async (req, res) => {
    const filmCode = req.params.kode_film
    const film = await filmService.getFilmByCode(filmCode)
    return jsend.success(res, { film })
}

export const updateFilm = async (req, res) => {
    const filmCode = req.params.kode_film
    const data = req.body
    await filmService.updateFilm(filmCode, data)
    return jsend.success(res);
}

export const deleteFilm = async (req, res) => {
    const filmCode = req.params.kode_film
    await filmService.deleteFilm(filmCode)
    return jsend.success(res);
}










