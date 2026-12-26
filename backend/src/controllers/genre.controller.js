import * as genreService from "../services/genre.service.js";
import jsend from "../utils/jsend.utils.js";

export const createGenre = async (req, res) => {
    const { genre } = req.body
    await genreService.createGenre(genre)
    return jsend.success(res, null, 201);
}

export const getAllGenres = async (req, res) => {
    const genres = await genreService.getAllGenres()
    return jsend.success(res, genres)
}

export const updateGenre = async (req, res) => {
    const { genre } = req.body
    const genreId = req.params.id_genre
    await genreService.updateGenre(genre, genreId)
    return jsend.success(res)
}

export const deleteGenre = async (req, res) => {
    const genreId = req.params.id_genre
    await genreService.deleteGenre(genreId)
    return jsend.success(res)
}
