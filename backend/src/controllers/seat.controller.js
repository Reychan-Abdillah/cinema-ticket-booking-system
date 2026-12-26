import * as seatService from "../services/seat.service.js"
import jsend from "../utils/jsend.utils.js"

export const setSeats = async (req, res) => {
    const studioId = req.params.id_studio
    const { seats } = req.body
    console.log(seats)
    await seatService.setSeats(seats, studioId)
    return jsend.success(res, null, 201);
}

export const getSeatByStudioId = async (req, res) => {
    const studioId = req.params.id_studio
    const result = await seatService.getSeatByStudioId(studioId)
    return jsend.success(res, result)
}

