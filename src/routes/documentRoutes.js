import { Router } from "express";
import upload from "../middlewares/uploadMiddleware.js";
import auth from "../middlewares/authMiddleware.js";

import {
  uploadDocument,
  getDocuments,
  deleteDocument,
} from "../controllers/documentController.js";

const router = Router();

router.post("/upload/:applicantId", auth, upload.single("file"), uploadDocument);
router.get("/:applicantId", auth, getDocuments);
router.delete("/:docId", auth, deleteDocument);

export default router;
