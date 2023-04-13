import { Router } from "express";

import {
  kreirajNovuDijagnozu,
  azurirajIzabranuDijagnozu,
  dohvatiListuDijagnoza,
  izbrisiDijagnozu,
} from "../controllers/dijagnoza";

const router = Router();

/**
 *  @swagger
 *  tags:
 *    name: Dijagnoza
 */

/**
 * @swagger
 * /dijagnoza:
 *   get:
 *     tags: [Dijagnoza]
 *     summary: Lista svih trenutnih dijagnoza u bazi
 *     description: Lista dijagnoza u unesenih su u bazu podataka
 *     responses:
 *       200:
 *         description: Lista  dijagnoza
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Dijagnoza'
 */
router.get("/", dohvatiListuDijagnoza);

/**
 * @swagger
 * /dijagnoza:
 *   post:
 *     tags: [Dijagnoza]
 *     summary: Unos nove dijagnoze u bazu. Kreiranje novog entiteta
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Dijagnoza'
 *     responses:
 *       200:
 *         description: Dijagnoza entitet je uspijesno kreiran!
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Dijagnoza'
 */
router.post("/", kreirajNovuDijagnozu);

/**
/**
 * @swagger
 * /dijagnoza/{id}:
 *  put:
 *    summary: Azuriraj izabranu dijagnozu.
 *    tags: [Dijagnoza]
 *    parameters:
 *      - in: path
 *        name: id
 *        schema:
 *          type: string
 *        required: true
 *        description: ID Dijagnoza entiteta
 *    requestBody:
 *      required: true
 *      content:
 *        application/json:
 *          schema:
 *            $ref: '#/components/schemas/Dijagnoza'
 *    responses:
 *      200:
 *        description: Dijagnoza entitet je uspijesno azuriran!
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/schemas/Dijagnoza'
 */
router.put("/:id", azurirajIzabranuDijagnozu);

/**
 * @swagger
 * /dijagnoza/{id}:
 *   delete:
 *     summary: Izbrisi izabrani Dijagnoza entitet
 *     tags: [Dijagnoza]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID Dijagnoza entiteta
 *
 *     responses:
 *       200:
 *         description: Izabrani Dijagnoza entitet je uspijesno izbrisan!
 *       404:
 *         description: Trazeni entitet nije postojeci u bazi.
 */
router.delete("/:id", izbrisiDijagnozu);

export default router;
