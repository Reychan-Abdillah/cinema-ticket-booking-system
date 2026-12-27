
import * as authService from "../services/auth.service.js";
import * as jsend from "../utils/jsend.utils.js";

// REGISTER
export const register = async (req, res) => {
    const token = await authService.register(req.body);

    return jsend.success(res, { token }, 201);
};

// LOGIN
export const login = async (req, res) => {
    const token = await authService.login(req.body);

    return jsend.success(res, { token });
};
