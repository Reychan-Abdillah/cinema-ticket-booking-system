export const validateCreateStudio = (body = {}) => {
    const errors = []

    if (typeof body.nama_studio !== "string" || !body.nama_studio?.trim()) {
        errors.push({
            field: "nama_studio",
            message: "Nama studio wajib diisi"
        })
    }
    if (!Number.isFinite(body.id_tipe_studio)) {
        errors.push({
            field: "id_tipe_studio",
            message: "Tipe studio wajib diisi"
        })
    }
    return errors
}

export const validateUpdateStudio = (body = {}) => {
    const errors = []

    if ("nama_studio" in body) {
        if (typeof body.nama_studio !== "string" || !body.nama_studio?.trim()) {
            errors.push({
                field: "nama_studio",
                message: "Nama studio wajib diisi"
            })
        }
    }

    if ("id_tipe_studio" in body) {
        if (!Number.isFinite(body.id_tipe_studio)) {
            errors.push({
                field: "id_tipe_studio",
                message: "Tipe studio wajib diisi"
            })
        }
    }
    return errors
}
