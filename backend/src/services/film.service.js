import * as filmRepository from "../repositories/film.repository.js";

export const createFilm = async (filmData) => {
    const result = await filmRepository.createFilm(filmData);

    return result;
};
