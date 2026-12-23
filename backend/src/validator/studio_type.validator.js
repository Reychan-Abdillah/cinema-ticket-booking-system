export const validateCreateStudioType = (body = {}) => {
    const errors = []

    if (typeof body.tipe_studio !== "string" || !body.tipe_studio?.trim()) {
        errors.push({
            field: "tipe_studio",
            message: "Tipe studio wajib diisi"
        })
    }

    if (!Number.isFinite(body.harga_tiket) ||
        body.harga_tiket <= 0 ||
        !/^\d{1,8}(\.\d{1,2})?$/.test(String(body.harga_tiket))) {
        errors.push({
            field: "harga_tiket",
            message: "Harga tiket tidak valid"
        });
    }

    return errors
}

export const validateUpdateStudioType = (body = {}) => {
    const errors = []

    if ("tipe_studio" in body) {
        if (typeof body.tipe_studio !== "string" || !body.tipe_studio?.trim()) {
            errors.push({
                field: "tipe_studio",
                message: "Tipe studio wajib diisi"
            })
        }
    }

    if ("harga_tiket" in body) {
        if (!Number.isFinite(body.harga_tiket) ||
            body.harga_tiket <= 0 ||
            !/^\d{1,8}(\.\d{1,2})?$/.test(String(body.harga_tiket))) {
            errors.push({
                field: "harga_tiket",
                message: "Harga tiket tidak valid"
            });
        }
    }

    return errors
}
