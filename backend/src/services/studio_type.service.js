import * as studioTypeRepository from "../repositories/studio_type_repository.js"
import AppError from "../utils/appError.utils.js"

export const createStudioType = (studioType) => {
    return studioTypeRepository.create(studioType)
}
export const getAllStudioType = () => {
    return studioTypeRepository.findAll()
}

export const updateStudioType = async (studioType, studioTypeId) => {
    const affectedRows = await studioTypeRepository.update(studioTypeId, studioType)
    if (affectedRows === 0) {
        throw new AppError("Studio Type Not Found", 404)
    }
}

export const deleteStudioType = async (studioTypeId) => {
    const affectedRows = await studioTypeRepository.remove(studioTypeId)
    if (affectedRows === 0) {
        throw new AppError("Studio Type Not Found", 404)
    }
}
