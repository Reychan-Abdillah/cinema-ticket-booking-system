import { Router } from "express";
import {
    createTransaction,
    getAllTransactions,
    getAllTransactionsForAdmin,
    getTransactionById
} from "../controllers/transactions.controller.js";
import validateRequest from "../middlewares/validateRequest.middleware.js";
import validateCreateTransaction from "../validator/transactions.validator.js";
const router = Router()

// router.get("/admin", authenticate, authorizeAdmin, getAllTransactionsForAdmin);

router.post("/", validateRequest(validateCreateTransaction), createTransaction)
router.get("/", getAllTransactions);
router.get("/:id_transaksi", (getTransactionById));

export default router
