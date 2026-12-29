import * as authService from "../services/auth.service.js";
import setAuthCookie from "../utils/authCookie.utils.js";
import jsend from "../utils/jsend.utils.js";

export const register = async (req, res) => {
    const token = await authService.register(req.body);
    setAuthCookie(res, token)
    return jsend.success(res, null, 201);
};

export const login = async (req, res) => {
    const token = await authService.login(req.body);
    setAuthCookie(res, token)
    return jsend.success(res);
};
