import express from "express";
import {
  createAccount,
  getAccounts,
} from "../Controller/accountController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// ✅ POST route must exist
router.post("/", protect, createAccount);
router.get("/", protect, getAccounts);

export default router;
 