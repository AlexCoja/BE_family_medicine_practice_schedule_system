import { Router } from "express";

import {
  kreirajNovogPacijenta,
  azurirajIzabranogPacijenta,
  dohvatiListuPacijenata,
  izbrisiPacijenta,
} from "../controllers/pacijent";

const router = Router();

router.get("/", dohvatiListuPacijenata);
router.post("/", kreirajNovogPacijenta);
router.put("/:id", azurirajIzabranogPacijenta);
router.delete("/:id", izbrisiPacijenta);

export default router;
