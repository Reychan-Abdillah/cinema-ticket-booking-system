import * as transactionService from "../services/transaction.service.js";
import jsend from "../utils/jsend.utils.js";

export const getAllTransactionsForAdmin = async (req, res) => {
    const transactions = await transactionService.getAllTransactionsForAdmin();
    return jsend.success(res, transactions);
};

export const createTransaction = async (req, res) => {
    const transaction = {
        ...req.body,
        id_member: req.user.id_member
    }
    const id_transaksi = await transactionService.createTransaction(transaction);
    return jsend.success(res, { id_transaksi }, 201);
};

export const getTransactionByIdMember = async (req, res) => {
    const id_member = req.user.id_member
    const transactions = await transactionService.getTransactionByIdMember(id_member);

    return jsend.success(res, transactions);
};

export const getTransactionByIdTransaction = async (req, res) => {
    const id_transaksi = req.params.id_transaksi;
    const transaction = await transactionService.getTransactionByIdTransaction(id_transaksi, req.user);

    return jsend.success(res, transaction);
};
