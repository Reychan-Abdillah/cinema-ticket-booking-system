
const validateMember = (body) => {
    const errors = [];

    const { nama_member, email, telp_member } = body;

    // Validasi nama member
    if (
        typeof nama_member !== "string" ||
        nama_member.trim() === ""
    ) {
        errors.push({
            field: "nama_member",
            message: "Nama member wajib diisi"
        });
    } else if (nama_member.trim().length > 50) {
        errors.push({
            field: "nama_member",
            message: "Nama member maksimal 50 karakter"
        });
    }

    // Validasi email
    if (
        typeof email !== "string" ||
        email.trim() === ""
    ) {
        errors.push({
            field: "email",
            message: "Email wajib diisi"
        });
    } else if (email.trim().length > 100) {
        errors.push({
            field: "email",
            message: "Email maksimal 100 karakter"
        });
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        errors.push({
            field: "email",
            message: "Format email tidak valid"
        });
    }

    // Validasi nomor telepon
    if (
        typeof telp_member !== "string" ||
        telp_member.trim() === ""
    ) {
        errors.push({
            field: "telp_member",
            message: "Nomor telepon wajib diisi"
        });
    } else if (telp_member.trim().length > 20) {
        errors.push({
            field: "telp_member",
            message: "Nomor telepon maksimal 20 karakter"
        });
    }

    return errors;
};

export const validateCreateMember = (body) => {
    return validateMember(body);
};

export const validateUpdateMember = (body) => {
    return validateMember(body);
};
