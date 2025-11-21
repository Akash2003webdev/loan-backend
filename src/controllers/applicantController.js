import Applicant from "../models/Applicant.js";

export const createApplicant = async (req, res) => {
  try {
    const applicant = await Applicant.create(req.body);
    res.json(applicant);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getApplicants = async (req, res) => {
  try {
    const applicants = await Applicant.find({
      loanApplicationId: req.params.loanAppId,
    });
    res.json(applicants);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
