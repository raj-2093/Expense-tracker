import { Router } from "express";
import { addTransaction, editTransaction, getTransactions, removeTransaction } from "../controllers/transaction.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import { authorize } from "../middlewares/transaction.middleware.js";

const router = Router();

router.route("/").get(verifyJWT, getTransactions).post(verifyJWT, addTransaction).patch(verifyJWT, authorize, editTransaction).delete(verifyJWT, authorize, removeTransaction);

export default router;