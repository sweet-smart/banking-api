import express from "express";
import { transferFunds } from "../Controller/transactionController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// POST /api/transactions/transfer
router.post("/transfer", protect, transferFunds);

export default router;
