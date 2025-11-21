import mongoose from "mongoose";

const loanAppSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const LoanApplication = mongoose.model("LoanApplication", loanAppSchema);

export default LoanApplication;
