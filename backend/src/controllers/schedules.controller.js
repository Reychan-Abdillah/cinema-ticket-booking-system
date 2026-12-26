import * as scheduleService from "../services/schedules.service.js";
import jsend from "../utils/jsend.utils.js";

export const createSchedule = async (req, res) => {
    const schedule = req.body
    await scheduleService.createSchedule(schedule)
    return jsend.success(res, null, 201);
}

export const getAllSchedules = async (req, res) => {
    const schedules = await scheduleService.getAllSchedules();
    return jsend.success(res, schedules);
};

export const getScheduleById = async (req, res) => {
    const scheduleId = req.params.id_jadwal;
    const schedule = await scheduleService.getScheduleById(scheduleId);
    return jsend.success(res, schedule);
};

export const deleteSchedule = async (req, res) => {
    const scheduleId = req.params.id_jadwal;
    await scheduleService.deleteSchedule(scheduleId);
    return jsend.success(res);
};

