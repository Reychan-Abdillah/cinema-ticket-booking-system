import * as filmService from "../services/film.service.js";
import * as response from "../utils/response.utils.js";

export const createFilm = async (req, res) => {
    const filmData = req.body;
    const result = await filmService.createFilm(filmData);
    return response.sendResponse(res, 200, result.message);
};
