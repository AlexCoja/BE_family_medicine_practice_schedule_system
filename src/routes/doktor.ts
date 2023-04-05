import { Router } from "express";

import {
  kreirajNovogDoktora,
  azurirajIzabranogDoktora,
  dohvatiListuDoktora,
  izbrisiDoktora,
} from "../controllers/doktor";

const router = Router();

/**
 *  @swagger
 *  tags:
 *    name: Doktor
 */

/**
 * @swagger
 * /doktor:
 *   get:
 *     tags: [Doktor]
 *     summary: Lista svih trenutnih doktora u bazi
 *     description: Lista trenutno dostupnih doktora u ordinaciji koje se nalaze i unesene su u bazu podataka
 *     responses:
 *       200:
 *         description: Lista trenutnih doktora
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Doktor'
 */
router.get("/", dohvatiListuDoktora);

/**
 * @swagger
 * /doktor:
 *   post:
 *     tags: [Doktor]
 *     summary: Unesi novog doktora u bazu. Kreiranje novog entiteta
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Doktor'
 *     responses:
 *       200:
 *         description: Doktor entitet je uspijesno kreiran!
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Doktor'
 */
router.post("/", kreirajNovogDoktora);

/**
/**
 * @swagger
 * /doktor/{id}:
 *  put:
 *    summary: Azuriraj izabrani Doktor entitet.
 *    tags: [Doktor]
 *    parameters:
 *      - in: path
 *        name: id
 *        schema:
 *          type: string
 *        required: true
 *        description: ID Doktor entiteta
 *    requestBody:
 *      required: true
 *      content:
 *        application/json:
 *          schema:
 *            $ref: '#/components/schemas/Doktor'
 *    responses:
 *      200:
 *        description: Doktor entitet je uspijesno azuriran!
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/schemas/Doktor'
 */
router.put("/:id", azurirajIzabranogDoktora);

/**
 * @swagger
 * /doktor/{id}:
 *   delete:
 *     summary: Izbrisi izabrani Doktor entitet
 *     tags: [Doktor]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID Doktor entiteta
 *
 *     responses:
 *       200:
 *         description: Izabrani doktor entitet je uspijesno izbrisan!
 *       404:
 *         description: Trazeni entitet nije postojeci u bazi.
 */
router.delete("/:id", izbrisiDoktora);

export default router;
