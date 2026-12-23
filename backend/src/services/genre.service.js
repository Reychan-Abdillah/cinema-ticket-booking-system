import * as genreRepository from "../repositories/genre.repository.js"
import AppError from "../utils/appError.utils.js"

export const createGenre = async (genre) => {
    await genreRepository.create(genre)
}

export const getAllGenres = () => {
    return genreRepository.findAll()
}

export const updateGenre = async (genre, genreId) => {
    const affectedRows = await genreRepository.update(genre, genreId)
    if (affectedRows === 0) {
        throw new AppError("Genre Not Found", 404)
    }
}

export const deleteGenre = async (genreId) => {
    const affectedRows = await genreRepository.remove(genreId)
    if (affectedRows === 0) {
        throw new AppError("Genre Not Found", 404)
    }
}
