import * as genreRepository from "../repositories/film.repository.js";
export const createGenre = async (genre) => {
    await genreRepository.create(genre)
}
