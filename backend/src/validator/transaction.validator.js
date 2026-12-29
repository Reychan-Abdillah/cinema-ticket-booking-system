const validateCreateTransaction = (body = {}) => {
    const errors = [];

    if (!Number.isInteger(body.id_jadwal) || body.id_jadwal <= 0) {
        errors.push({
            field: "id_jadwal",
            message: "Jadwal wajib dipilih",
        });
    }

    if (!Array.isArray(body.kursi) || body.kursi.length === 0) {
        errors.push({
            field: "kursi",
            message: "Kursi wajib dipilih",
        });
    } else if (new Set(body.kursi).size !== body.kursi.length) {
        errors.push({
            field: "kursi",
            message: "Tidak boleh memilih kursi yang sama lebih dari sekali",
        });
    }

    return errors;
};

export default validateCreateTransaction;
