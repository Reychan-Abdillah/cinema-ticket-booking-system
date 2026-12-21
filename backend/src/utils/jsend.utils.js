const jsend = {
    // dalam aturan JSend succses wajib punya data dan tidak boleh punya message di tingkat atas
    success: (res, data = null, statusCode = 200) => {
        return res.status(statusCode).json({
            status: 'success',
            data,
        });
    },

    // permintaan ditolak karena kesalahan pengguna/client
    // data = {}: Objek yang menjelaskan detail penyebab kegagalan
    // (misalnya { judul_film: "Judul wajib diisi" }).
    fail: (res, data = {}, statusCode = 400) => {
        return res.status(statusCode).json({
            status: 'fail',
            data,
        });
    },

    // kesalahan teknis
    // "message" (berbeda dengan success dan fail, error server wajib pakai message, bukan data)
    error: (res, message = 'Internal Server Error', statusCode = 500, code = null, data = null) => {
        const response = {
            status: 'error',
            message,
        };
        // jika memberikan code khusus misal "DB_CONNECTION_FAILED" properti code baru akan
        // ditambahkan ke json jika null properti ini akan tetap kosong agar json tetap bersih
        if (code !== null) response.code = code;
        // properti opsional data hanya ikut ditambahkan ke JSON jika Anda memang mengirim isinya.
        if (data !== null) response.data = data;

        return res.status(statusCode).json(response);
    },
};

export default jsend
