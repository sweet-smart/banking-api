import Account from "../models/Account.js";

export const createAccount = async (req, res) => {
  try {
    const { accountType, balance } = req.body;
    // Generate a unique account number
    const accountNumber = "ACC" + Date.now() + Math.floor(Math.random() * 1000);
    const account = await Account.create({
      user: req.user._id,
      accountNumber,
      accountType,
      balance,
    });
    res.status(201).json(account);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getAccounts = async (req, res) => {
  try {
    const accounts = await Account.find({ user: req.user._id });
    res.json(accounts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
