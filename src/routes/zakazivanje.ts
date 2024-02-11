import { Router } from "express";

import {
  kreirajNoviTermin,
  azurirajIzabraniTermin,
  dohvatiListuZakazanihTermina,
  izbrisiTermin,
} from "../controllers/zakazivanje";

const router = Router();

router.get("/", dohvatiListuZakazanihTermina);
router.post("/", kreirajNoviTermin);
router.put("/:id", azurirajIzabraniTermin);
router.delete("/:id", izbrisiTermin);

export default router;
