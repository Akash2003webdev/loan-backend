import { Router } from "express";
import auth from "../middlewares/authMiddleware.js";
import {
  createLoan,
  getLoan
} from "../controllers/loanController.js";

const router = Router();

router.post("/create", auth, createLoan);
router.get("/:id", auth, getLoan);

export default router;
