import { Router } from "express";

import {
  createSestra,
  updateSestra,
  getAllSestraEntry,
  deleteSestra,
} from "../controllers/sestra";

const router = Router();

router.get("/", getAllSestraEntry);
router.post("/", createSestra);
router.put("/:id", updateSestra);
router.delete("/:id", deleteSestra);

export default router;
