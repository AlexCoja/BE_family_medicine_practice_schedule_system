import { Router } from "express";

import {
  kreirajNoviPregled,
  azurirajIzabraniPregled,
  dohvatiListuPregleda,
  izbrisiPregled,
} from "../controllers/pregled";

const router = Router();

/**
 *  @swagger
 *  tags:
 *    name: Pregled
 */

/**
 * @swagger
 * /pregled:
 *   get:
 *     tags: [Pregled]
 *     summary: Lista svih trenutnih pregleda u bazi
 *     description: Lista pregleda u unesenih su u bazu podataka
 *     responses:
 *       200:
 *         description: Lista  pregleda
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Pregled'
 */
router.get("/", dohvatiListuPregleda);

/**
 * @swagger
 * /pregled:
 *   post:
 *     tags: [Pregled]
 *     summary: Unos novog pregleda u bazu. Kreiranje novog entiteta
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Pregled'
 *     responses:
 *       200:
 *         description: Pregled entitet je uspijesno kreiran!
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Pregled'
 */
router.post("/", kreirajNoviPregled);

/**
/**
 * @swagger
 * /pregled/{id}:
 *  put:
 *    summary: Azuriraj izabrani termin.
 *    tags: [Pregled]
 *    parameters:
 *      - in: path
 *        name: id
 *        schema:
 *          type: string
 *        required: true
 *        description: ID Pregled entiteta
 *    requestBody:
 *      required: true
 *      content:
 *        application/json:
 *          schema:
 *            $ref: '#/components/schemas/Pregled'
 *    responses:
 *      200:
 *        description: Pregled entitet je uspijesno azuriran!
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/schemas/Pregled'
 */
router.put("/:id", azurirajIzabraniPregled);

/**
 * @swagger
 * /pregled/{id}:
 *   delete:
 *     summary: Izbrisi izabrani Pregled entitet
 *     tags: [Pregled]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID Pregled entiteta
 *
 *     responses:
 *       200:
 *         description: Izabrani Pregled entitet je uspijesno izbrisan!
 *       404:
 *         description: Trazeni entitet nije postojeci u bazi.
 */
router.delete("/:id", izbrisiPregled);

export default router;
