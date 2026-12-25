import * as scheduleRepository from "../repositories/schedules.repository.js"
import AppError from "../utils/appError.utils.js"


export const createSchedule = (schedule) => {
    return scheduleRepository.create(schedule)
}

export const getAllSchedules = () => {
    return scheduleRepository.findAll()
}

export const getScheduleById = async (scheduleId) => {
    const schedule = await scheduleRepository.findById(scheduleId)
    if (!schedule) {
        throw new AppError("Schedule Not Found", 404)
    }
    return schedule
}

export const deleteSchedule = async (scheduleId) => {
    const affectedRows = await scheduleRepository.remove(scheduleId)
    if (affectedRows === 0) {
        throw new AppError("Schedule Not Found", 404)
    }
}
