const validateCreateTransaction = (body = {}) => {
    const errors = [];

    if (typeof body.no_transaksi !== "string" || !body.no_transaksi.trim()) {
        errors.push({
            field: "no_transaksi",
            message: "Nomor transaksi wajib diisi",
        });
    }

    if (!Number.isInteger(body.id_jadwal) || body.id_jadwal <= 0) {
        errors.push({
            field: "id_jadwal",
            message: "Jadwal wajib dipilih",
        });
    }

    if (!Number.isInteger(body.id_member) || body.id_member <= 0) {
        errors.push({
            field: "id_member",
            message: "Member wajib dipilih",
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
