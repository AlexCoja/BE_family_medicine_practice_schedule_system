import { Router } from "express";

import {
  kreirajNovuDijagnozu,
  azurirajIzabranuDijagnozu,
  dohvatiListuDijagnoza,
  izbrisiDijagnozu,
} from "../controllers/dijagnoza";

const router = Router();

router.get("/", dohvatiListuDijagnoza);
router.post("/", kreirajNovuDijagnozu);
router.put("/:id", azurirajIzabranuDijagnozu);
router.delete("/:id", izbrisiDijagnozu);

export default router;
