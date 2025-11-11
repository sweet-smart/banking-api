import Account from "../models/Account.js";
import Transaction from "../models/Transaction.js";

export const transferFunds = async (req, res) => {
  try {
    const { fromAccount, toAccount, amount } = req.body;

    if (!fromAccount || !toAccount || !amount) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const sender = await Account.findOne({ accountNumber: fromAccount });
    const receiver = await Account.findOne({ accountNumber: toAccount });

    if (!sender || !receiver)
      return res.status(404).json({ message: "Account not found" });

    if (sender.balance < amount)
      return res.status(400).json({ message: "Insufficient balance" });

    sender.balance -= amount;
    receiver.balance += amount;

    await sender.save();
    await receiver.save();

    // Create transaction records for both accounts
    await Transaction.create({
      account: sender._id,
      amount,
      type: "transfer-out",
      description: `Transfer to ${toAccount}`,
      meta: { toAccount },
    });

    await Transaction.create({
      account: receiver._id,
      amount,
      type: "transfer-in",
      description: `Transfer from ${fromAccount}`,
      meta: { fromAccount },
    });

    res.status(200).json({
      message: "Transfer successful",
      senderBalance: sender.balance,
      receiverBalance: receiver.balance,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
