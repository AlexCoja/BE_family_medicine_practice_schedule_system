import { Router } from "express";

import {
  kreirajNovuSestru,
  azurirajIzabranuSestru,
  dohvatiListuSestara,
  izbrisiSestru,
} from "../controllers/sestra";

const router = Router();

router.get("/", dohvatiListuSestara);
router.post("/", kreirajNovuSestru);
router.put("/:id", azurirajIzabranuSestru);
router.delete("/:id", izbrisiSestru);

export default router;
