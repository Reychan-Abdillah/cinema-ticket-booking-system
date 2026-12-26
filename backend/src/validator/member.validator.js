
const validateMember = (body) => {
    const errors = [];

    const { nama_member, telp_member } = body;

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
