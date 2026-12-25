const validateSchedule = (body = {}) => {
    const errors = []
    const { tgl_tayang, jam_tayang, kode_film, id_studio } = body;
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    const timeRegex = /^([01]\d|2[0-3]):([0-5]\d)(:[0-5]\d)?$/;

    //  (Format: YYYY-MM-DD)
    if (!tgl_tayang || typeof tgl_tayang !== 'string' || !dateRegex.test(tgl_tayang)) {
        errors.push({
            field: "tgl_tayang",
            message: "Tanggal tayang wajib diisi"
        });
    }

    //(Format: HH:mm atau HH:mm:ss)
    if (!jam_tayang || typeof jam_tayang !== 'string' || !timeRegex.test(jam_tayang)) {
        errors.push({
            field: "jam_tayang",
            message: "Jam tayang wajib diisi"
        });
    }


    if (!Number.isInteger(kode_film)) {
        errors.push({
            field: "kode_film",
            message: "Kode film wajib diisi"
        });
    }

    if (!Number.isInteger(id_studio)) {
        errors.push({
            field: "id_studio",
            message: "ID studio wajib diisi"
        });
    }

    return errors;
}
export default validateSchedule
