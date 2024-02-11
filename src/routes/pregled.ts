import { Router } from "express";

import {
  kreirajNoviPregled,
  azurirajIzabraniPregled,
  dohvatiListuPregleda,
  izbrisiPregled,
} from "../controllers/pregled";

const router = Router();

router.get("/", dohvatiListuPregleda);
router.post("/", kreirajNoviPregled);
router.put("/:id", azurirajIzabraniPregled);
router.delete("/:id", izbrisiPregled);

export default router;
