import { Router } from "express";

import {
  kreirajNoviTermin,
  azurirajIzabraniTermin,
  dohvatiListuZakazanihTermina,
  izbrisiTermin,
} from "../controllers/zakazivanje";

const router = Router();

/**
 *  @swagger
 *  tags:
 *    name: Zakazivanje
 */

/**
 * @swagger
 * /zakazivanje:
 *   get:
 *     tags: [Zakazivanje]
 *     summary: Lista svih trenutnih termina u bazi
 *     description: Lista termina u unesenih su u bazu podataka
 *     responses:
 *       200:
 *         description: Lista  termina
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Zakazivanje'
 */
router.get("/", dohvatiListuZakazanihTermina);

/**
 * @swagger
 * /zakazivanje:
 *   post:
 *     tags: [Zakazivanje]
 *     summary: Unos novog termina u bazu. Kreiranje novog entiteta
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Zakazivanje'
 *     responses:
 *       200:
 *         description: Zakazivanje entitet je uspijesno kreiran!
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Zakazivanje'
 */
router.post("/", kreirajNoviTermin);

/**
/**
 * @swagger
 * /zakazivanje/{id}:
 *  put:
 *    summary: Azuriraj izabrani termin.
 *    tags: [Zakazivanje]
 *    parameters:
 *      - in: path
 *        name: id
 *        schema:
 *          type: string
 *        required: true
 *        description: ID Zakazivanje entiteta
 *    requestBody:
 *      required: true
 *      content:
 *        application/json:
 *          schema:
 *            $ref: '#/components/schemas/Zakazivanje'
 *    responses:
 *      200:
 *        description: Zakazivanje entitet je uspijesno azuriran!
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/schemas/Zakazivanje'
 */
router.put("/:id", azurirajIzabraniTermin);

/**
 * @swagger
 * /zakazivanje/{id}:
 *   delete:
 *     summary: Izbrisi izabrani Zakazivanje entitet
 *     tags: [Zakazivanje]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID Zakazivanje entiteta
 *
 *     responses:
 *       200:
 *         description: Izabrani Zakazivanje entitet je uspijesno izbrisan!
 *       404:
 *         description: Trazeni entitet nije postojeci u bazi.
 */
router.delete("/:id", izbrisiTermin);

export default router;
