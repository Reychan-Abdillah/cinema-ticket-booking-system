const validateUpdateMember = (body = {}) => {
    const errors = []
    const { nama_member, email, telp_member } = body

    if (typeof nama_member !== "string" || !nama_member.trim()
        || nama_member.trim().length > 50) {
        errors.push({
            field: "nama_member",
            message: "Nama member tidak valid",
        })
    }

    if (
        typeof email !== "string" || !email.trim() || email.trim().length > 100 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
        errors.push({
            field: "email",
            message: "Email tidak valid",
        })
    }

    if (typeof telp_member !== "string" || telp_member.trim() === ""
        || telp_member.trim().length > 20) {
        errors.push({
            field: "telp_member",
            message: "Nomor telepon tidak valid",
        });
    }
    return errors
}
export default validateUpdateMember

