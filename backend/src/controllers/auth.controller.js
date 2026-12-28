
import * as authService from "../services/auth.service.js";
import jsend from "../utils/jsend.utils.js";


export const register = async (req, res) => {
    const token = await authService.register(req.body);

    return jsend.success(res, { token }, 201);
};


export const login = async (req, res) => {
    const token = await authService.login(req.body);

    return jsend.success(res, { token });
};
