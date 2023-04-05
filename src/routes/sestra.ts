import { Router } from "express";

import {
  kreirajNovuSestru,
  azurirajIzabranuSestru,
  dohvatiListuSestara,
  izbrisiSestru,
} from "../controllers/sestra";

const router = Router();

/**
 *  @swagger
 *  tags:
 *    name:Sestra
 */

/**
 * @swagger
 * /sestra:
 *   get:
 *     tags: [Sestra]
 *     summary: Lista svih trenutnih sestara u ordinaciji
 *     description: Lista trenutno dostupnih sestara u ordinaciji koje se nalaze i unesene su u bazu podataka
 *     responses:
 *       200:
 *         description: Lista trenutnih sestara
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Sestra'
 */
router.get("/", dohvatiListuSestara);

/**
 * @swagger
 * /sestra:
 *   post:
 *     tags: [Sestra]
 *     summary: Unesi novu sestru u ordinaciju. Kreiranje novog entiteta
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Sestra'
 *     responses:
 *       200:
 *         description: Sestra entitet je uspijesno kreiran!
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Sestra'
 */
router.post("/", kreirajNovuSestru);

/**
/**
 * @swagger
 * /sestra/{id}:
 *  put:
 *    summary: Azuriraj izabrani Sestra entitet.
 *    tags: [Sestra]
 *    parameters:
 *      - in: path
 *        name: id
 *        schema:
 *          type: string
 *        required: true
 *        description: ID Sestra entiteta
 *    requestBody:
 *      required: true
 *      content:
 *        application/json:
 *          schema:
 *            $ref: '#/components/schemas/Sestra'
 *    responses:
 *      200:
 *        description: Sestra entitet je uspijesno azuriran!
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/schemas/Sestra'
 */
router.put("/:id", azurirajIzabranuSestru);

/**
 * @swagger
 * /sestra/{id}:
 *   delete:
 *     summary: Izbrisi izabrani Sesta entitet
 *     tags: [Sestra]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID Sestra entiteta
 *
 *     responses:
 *       200:
 *         description: Izabrani sestra entitet je uspijesno izbrisan!
 *       404:
 *         description: Trazeni entitet nije postojeci u bazi.
 */
router.delete("/:id", izbrisiSestru);

export default router;
