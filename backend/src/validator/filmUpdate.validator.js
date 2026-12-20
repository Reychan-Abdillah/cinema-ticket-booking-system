const validateUpdateFilm = (body = {}) => {
    const errors = [];

    if ("judul_film" in body) {
        if (!body.judul_film?.trim()) {
            errors.push({
                field: "judul_film",
                message: "Judul film tidak valid"
            })
        }
    }

    if ("durasi_menit" in body) {
        if (!Number.isInteger(body.durasi_menit) || body.durasi_menit <= 0) {
            errors.push({
                field: "durasi_menit",
                message: "Durasi film tidak valid",
            });
        }
    }

    if ("klasifikasi" in body) {
        if (!Number.isInteger(body.klasifikasi)) {
            errors.push({
                field: "klasifikasi",
                message: "Klasifikasi film tidak valid",
            });
        }
    }

    if ("sinopsis" in body) {
        if (typeof body.sinopsis !== "string" || !body.sinopsis.trim()) {
            errors.push({
                field: "sinopsis",
                message: "Sinopsis film tidak boleh kosong",
            });
        }
    }

    if ("poster_url" in body) {
        if (typeof body.poster_url !== "string" || !body.poster_url.trim()) {
            errors.push({
                field: "poster_url",
                message: "URL poster tidak valid",
            });
        }
    }

    if ("trailer_url" in body) {
        if (typeof body.trailer_url !== "string" || !body.trailer_url.trim()) {
            errors.push({
                field: "trailer_url",
                message: "URL trailer tidak valid",
            });
        }
    }

    return errors;
};

export default validateUpdateFilm;
