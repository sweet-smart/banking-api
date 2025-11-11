// models/Transaction.js
import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema(
  {
    account: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Account",
      required: true,
    },
    type: {
      type: String,
      enum: ["credit", "debit", "transfer-in", "transfer-out"],
      required: true,
    },
    amount: { type: Number, required: true },
    description: String,
    meta: Object, // optional extra info (e.g., toAccount)
  },
  { timestamps: true }
);

export default mongoose.model("Transaction", transactionSchema);
