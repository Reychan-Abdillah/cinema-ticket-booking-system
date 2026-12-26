import * as transactionService from "../services/transactions.service.js";
import jsend from "../utils/jsend.utils.js";

export const getAllTransactionsForAdmin = async () => {
    return transactionRepository.getAllForAdmin();
};

export const createTransaction = async (req, res) => {
    const transaction = req.body;
    const id_transaksi = await transactionService.createTransaction(transaction);
    return jsend.success(res, { id_transaksi }, 201);
};

export const getAllTransactions = async (req, res) => {
    const transactions = await transactionService.getAllTransactions();

    return jsend.success(res, transactions);
};

export const getTransactionById = async (req, res) => {
    const id_transaksi = req.params.id_transaksi;
    const transaction = await transactionService.getTransactionById(id_transaksi);

    return jsend.success(res, transaction);
};
