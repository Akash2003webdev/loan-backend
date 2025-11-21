import LoanApplication from "../models/LoanApplication.js";

export const createLoan = async (req, res) => {
  try {
    const loan = await LoanApplication.create({
      userId: req.user.id,
    });

    res.json(loan);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

export const getLoan = async (req, res) => {
  try {
    const loan = await LoanApplication.findById(req.params.id);

    if (!loan) {
      return res.status(404).json({ msg: "Loan not found" });
    }

    res.json(loan);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

