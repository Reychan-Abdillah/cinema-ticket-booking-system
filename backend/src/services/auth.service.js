import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import * as authRepository from "../repositories/auth.repository.js";
import AppError from "../utils/appError.utils.js";

export const register = async (user) => {
    const { password } = user;
    let result;

    const saltRounds = 10;
    const password_hash = await bcrypt.hash(password, saltRounds);

    const userData = {
        ...user,
        password_hash

    };
    delete userData.password;

    try {
        result = await authRepository.create(userData);
    } catch (err) {
        if (err.code === "ER_DUP_ENTRY") {
            if (err.message.includes("uq_members_email")) {
                throw new AppError("Email sudah terdaftar", 409);
            }
            if (err.message.includes("uq_members_telp")) {
                throw new AppError("Nomor telepon sudah terdaftar", 409);
            }
        }
        throw err;
    }
    const token = jwt.sign(
        {
            id_member: result.insertId,
            role: "user"
        },
        process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRES_IN
        }
    );
    return token
};

export const login = async (user) => {
    const { email, password } = user;

    const member = await authRepository.findByEmail(email);

    if (!member) {
        throw new AppError("Email atau password salah", 401);
    }

    const isPasswordValid = await bcrypt.compare(
        password,
        member.password_hash
    );

    if (!isPasswordValid) {
        throw new AppError("Email atau password salah", 401);
    }

    const token = jwt.sign(
        {
            id_member: member.id_member,
            role: member.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRES_IN
        }
    );
    return token
};
