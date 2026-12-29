import * as transactionRepository from "../repositories/transaction.repository.js";
import AppError from "../utils/appError.utils.js";

export const getAllTransactionsForAdmin = async () => {
    return transactionRepository.getAllForAdmin();
};

export const createTransaction = async (transaction) => {
    const id_transaksi = await transactionRepository.create(transaction);

    if (!id_transaksi) {
        throw new AppError("Jadwal tidak ditemukan", 404);
    }

    return id_transaksi;
};

export const getTransactionByIdMember = async (id_member) => {
    return transactionRepository.findByIdMember(id_member);
};

export const getTransactionByIdTransaction = async (id_transaksi, user) => {
    const transaction = await transactionRepository.getById(id_transaksi);
    if (!transaction) {
        throw new AppError("Transaksi tidak ditemukan", 404);
    }
    const isAdmin = user.role === "admin"
    const isOwner = Number(transaction.id_member) === Number(user.id_member)
    if (!isAdmin && !isOwner) {
        throw new AppError("Anda tidak memiliki akses ke transaksi ini", 403);
    }
    return transaction;
};
