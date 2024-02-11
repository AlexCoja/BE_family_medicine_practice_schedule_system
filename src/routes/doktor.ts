import { Router } from "express";

import {
  kreirajNovogDoktora,
  azurirajIzabranogDoktora,
  dohvatiListuDoktora,
  izbrisiDoktora,
} from "../controllers/doktor";

const router = Router();

router.get("/", dohvatiListuDoktora);
router.post("/", kreirajNovogDoktora);
router.put("/:id", azurirajIzabranogDoktora);
router.delete("/:id", izbrisiDoktora);

export default router;
