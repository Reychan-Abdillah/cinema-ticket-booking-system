import * as studioTypeService from "../services/studio_type.service.js"
import jsend from "../utils/jsend.utils.js"

export const createStudioType = async (req, res) => {
    const studioType = req.body
    await studioTypeService.createStudioType(studioType)
    return jsend.success(res, null, 201);
}

export const getAllStudioType = async (req, res) => {
    const studioTypes = await studioTypeService.getAllStudioType()
    return jsend.success(res, { studioTypes })
}

export const updateStudioType = async (req, res) => {
    const studioType = req.body
    const studioTypeId = req.params.id_tipe_studio
    await studioTypeService.updateStudioType(studioType, studioTypeId)
    return jsend.success(res)
}
export const deleteStudioType = async (req, res) => {
    const studioTypeId = req.params.id_tipe_studio
    await studioTypeService.deleteStudioType(studioTypeId)
    return jsend.success(res)
}
