import { Router } from "express";
import {
    createTransaction,
    getAllTransactionsForAdmin,
    getTransactionByIdMember,
    getTransactionByIdTransaction
} from "../controllers/transaction.controller.js";
import authenticate from "../middlewares/authenticate.middleware.js";
import authorize from "../middlewares/authorization.middleware.js";
import validateRequest from "../middlewares/validateRequest.middleware.js";
import validateCreateTransaction from "../validator/transaction.validator.js";

const router = Router()

router.get("/", authenticate, authorize("admin"), getAllTransactionsForAdmin);
router.get("/me", authenticate, authorize("admin", "user"), getTransactionByIdMember);
router.get("/:id_transaksi", authenticate, authorize("admin", "user"), getTransactionByIdTransaction);
router.post("/", authenticate, authorize("user"), validateRequest(validateCreateTransaction), createTransaction)

export default router
