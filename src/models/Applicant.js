import mongoose from "mongoose";

const applicantSchema = new mongoose.Schema({
  loanApplicationId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "LoanApplication",
  },
  name: String,
  email: String,
  phone: String,
});

const Applicant = mongoose.model("Applicant", applicantSchema);

export default Applicant;
