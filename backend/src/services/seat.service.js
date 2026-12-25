import * as seatRepository from "../repositories/seat.repository.js";
import AppError from "../utils/appError.utils.js";


export const getSeatByStudioId = (studioId) => {
    return seatRepository.findSeatsByStudioId(studioId)
}

export const setSeats = async (seats, studioId) => {
    const result = await seatRepository.setSeats(seats, studioId)
    if (!result.success) {
        if (result.reason === "REFERENCED") {
            const blockedSeatsText = (result.blockedSeats || []).join(", ");
            throw new AppError(
                `Kursi ${blockedSeatsText} tidak dapat dihapus karena
                sudah memiliki riwayat transaksi tiket.`,
                409
            );
        }
    }
}
