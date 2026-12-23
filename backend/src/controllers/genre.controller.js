import * as genreService from "../services/genre.service.js";
import jsend from "../utils/jsend.utils.js";


export const createGenre = async (req, res) => {
    const genre = req.body
    await genreService.createGenre(genre)
    return jsend.success(res, {}, 200)
}
