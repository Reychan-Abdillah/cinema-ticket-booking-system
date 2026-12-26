import * as transactionRepository from "../repositories/transactions.repository.js";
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

export const getAllTransactions = async () => {
    return transactionRepository.getAll();
};

export const getTransactionById = async (id_transaksi) => {
    const transaction = await transactionRepository.getById(id_transaksi);
    if (!transaction) {
        throw new AppError("Transaksi tidak ditemukan", 404);
    }
    return transaction;
};
