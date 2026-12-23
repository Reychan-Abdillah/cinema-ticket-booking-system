export const validateGenre = (body = {}) => {
    const error = []

    if (typeof body.genre !== 'string' || body.genre.trim() === '') {
        error.push({
            field: "genre",
            message: "genre wajib diisi",
        });
    };
    return error
}
