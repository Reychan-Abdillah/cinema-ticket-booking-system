const validateCreateFilm = (body = {}) => {
    const errors = []

    if (typeof body.judul_film !== "string" || !body.judul_film?.trim()) {
        errors.push({
            field: "judul_film",
            message: "Judul film wajib diisi",
        });
    }
    if (!Number.isInteger(body.durasi_menit) || body.durasi_menit <= 0) {
        errors.push({
            field: "durasi_menit",
            message: "Durasi film wajib diisi",
        });
    }

    if (!Number.isInteger(body.klasifikasi)) {
        errors.push({
            field: "klasifikasi",
            message: "Klasifikasi wajib diisi",
        });
    }

    if (typeof body.sinopsis !== "string" || !body.sinopsis.trim()) {
        errors.push({
            field: "sinopsis",
            message: "Sinopsis wajib diisi"
        })
    }

    if (typeof body.poster_url !== "string" || !body.poster_url.trim()) {
        errors.push({
            field: "Poster_url",
            message: "Poster wajib diisi"
        })
    }

    if (typeof body.trailer_url !== "string" || !body.trailer_url?.trim()) {
        errors.push({
            field: "Trailer_url",
            message: "Trailer wajib diisi"
        })
    }

    if (!Array.isArray(body.genreIds) || body.genreIds.length === 0) {
        errors.push({
            field: "genreIds",
            message: "Genre wajib diisi"
        });
    }
    return errors
}

export default validateCreateFilm
