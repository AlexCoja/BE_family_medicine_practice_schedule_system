import { Router } from "express";

import {
  kreirajNovogPacijenta,
  azurirajIzabranogPacijenta,
  dohvatiListuPacijenata,
  izbrisiPacijenta,
} from "../controllers/pacijent";

const router = Router();

/**
 *  @swagger
 *  tags:
 *    name: Pacijent
 */

/**
 * @swagger
 * /pacijent:
 *   get:
 *     tags: [Pacijent]
 *     summary: Lista svih trenutnih pacijenata u bazi
 *     description: Lista trenutno dostupnih pacijenata u ordinaciji koje se nalaze i unesene su u bazu podataka
 *     responses:
 *       200:
 *         description: Lista trenutnih pacijenata
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Pacijent'
 */
router.get("/", dohvatiListuPacijenata);

/**
 * @swagger
 * /pacijent:
 *   post:
 *     tags: [Pacijent]
 *     summary: Unesi novog pacijenta u bazu. Kreiranje novog entiteta
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Pacijent'
 *     responses:
 *       200:
 *         description: Pacijent entitet je uspijesno kreiran!
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Pacijent'
 */
router.post("/", kreirajNovogPacijenta);

/**
/**
 * @swagger
 * /pacijent/{id}:
 *  put:
 *    summary: Azuriraj izabrani Pacijent entitet.
 *    tags: [Pacijent]
 *    parameters:
 *      - in: path
 *        name: id
 *        schema:
 *          type: string
 *        required: true
 *        description: ID Pacijent entiteta
 *    requestBody:
 *      required: true
 *      content:
 *        application/json:
 *          schema:
 *            $ref: '#/components/schemas/Pacijent'
 *    responses:
 *      200:
 *        description: Pacijent entitet je uspijesno azuriran!
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/schemas/Pacijent'
 */
router.put("/:id", azurirajIzabranogPacijenta);

/**
 * @swagger
 * /pacijent/{id}:
 *   delete:
 *     summary: Izbrisi izabrani Pacijent entitet
 *     tags: [Pacijent]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID Pacijent entiteta
 *
 *     responses:
 *       200:
 *         description: Izabrani pacijent entitet je uspijesno izbrisan!
 *       404:
 *         description: Trazeni entitet nije postojeci u bazi.
 */
router.delete("/:id", izbrisiPacijenta);

export default router;
