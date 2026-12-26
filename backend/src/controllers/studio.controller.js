import * as studioService from "../services/studio.service.js"
import jsend from "../utils/jsend.utils.js"


export const createStudio = async (req, res) => {
    const studio = req.body
    const result = await studioService.createStudio(studio)
    return jsend.success(res, result, 201)
}

export const getAllStudios = async (req, res) => {
    const result = await studioService.getAllStudios()
    return jsend.success(res, result)
}

export const getStudioById = async (req, res) => {
    const studioId = req.params.id_studio;
    const result = await studioService.getStudioById(studioId);
    return jsend.success(res, result);
};


export const updateStudio = async (req, res) => {
    const studioId = req.params.id_studio
    const studio = req.body
    await studioService.updateStudio(studio, studioId)
    return jsend.success(res)
}

export const deleteStudio = async (req, res) => {
    const studioId = req.params.id_studio
    await studioService.deleteStudio(studioId)
    return jsend.success(res)
}
