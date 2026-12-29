export const validateRegister = (body = {}) => {
    const errors = [];

    const { nama_member, email, telp_member, password, confirm_password } = body;

    if (typeof nama_member !== "string" || !nama_member.trim()
        || nama_member.trim().length > 50) {
        errors.push({
            field: "nama_member",
            message: "Nama member tidak valid",
        });
    }

    if (
        typeof email !== "string" || !email.trim() || email.trim().length > 100 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
        errors.push({
            field: "email",
            message: "Email tidak valid",
        });
    }

    if (typeof telp_member !== "string" || !telp_member.trim()
        || telp_member.trim().length > 20) {
        errors.push({
            field: "telp_member",
            message: "Nomor telepon tidak valid",
        });
    }

    if (typeof password !== "string" || !password.trim()
        || password.length < 8 || Buffer.byteLength(password, "utf8") > 72) {
        errors.push({
            field: "password",
            message: "Password tidak valid",
        });
    }

    if (typeof confirm_password !== "string" || confirm_password !== password) {
        errors.push({
            field: "confirm_password",
            message: "Konfirmasi password tidak cocok",
        });
    }

    return errors;
};

export const validateLogin = (body = {}) => {
    const errors = [];

    const { email, password } = body;

    if (typeof email !== "string" || !email.trim() || email.trim().length > 100 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        errors.push({
            field: "email",
            message: "Email tidak valid",
        });
    }


    if (typeof password !== "string" || password.length === 0) {
        errors.push({
            field: "password",
            message: "Password wajib diisi",
        });
    }

    return errors;
};
