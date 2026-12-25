import * as studioRepository from "../repositories/studio.repository.js"
import AppError from "../utils/appError.utils.js"

export const createStudio = (studio) => {
    return studioRepository.create(studio)
};


export const getAllStudios = () => {
    return studioRepository.findAll()
}
export const getStudioById = async (studioId) => {
    const studio = await studioRepository.findById(studioId);
    if (!studio) {
        throw new AppError("Studio Not Found", 404);
    }
    return studio;
};


export const updateStudio = async (studio, studioId) => {
    const affectedRows = await studioRepository.update(studio, studioId)
    if (affectedRows === 0) {
        throw new AppError("Studio Not Found", 404)
    }
}
export const deleteStudio = async (studioId) => {
    const affectedRows = await studioRepository.remove(studioId)
    if (affectedRows === 0) {
        throw new AppError("Studio Not Found", 404)
    }
}
