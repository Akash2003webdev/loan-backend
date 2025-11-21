import { Router } from "express";
import auth from "../middlewares/authMiddleware.js";
import {
  createApplicant,
  getApplicants,
} from "../controllers/applicantController.js";

const router = Router();

router.post("/", auth, createApplicant);
router.get("/:loanAppId", auth, getApplicants);

export default router;
