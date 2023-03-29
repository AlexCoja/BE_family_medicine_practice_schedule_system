import { RequestHandler } from "express";

/* Modeli */
import db from "../models";
import { SestraAtributi } from "../models/sestra";

export const getAllSestraEntry: RequestHandler = async (req, res, next) => {
  const listaSestara: SestraAtributi[] = db.Sestra.findAll();

  return res
    .status(200)
    .json({ message: "Lista trenutnih sestara iz baze:", data: listaSestara });
};

/**
 * @openapi
 * '/sestra'
 * post:
 *  tags:
 *   - Sestra
 *  summary: Kreiraj Sestra entitet
 *  requestBody:
 *    required:  true
 *    contents:
 *      application/json:
 *        schema:
 *
 */
export const createSestra: RequestHandler = async (req, res, next) => {
  const sestra = await db.Sestra.create({ ...req.body });
  return res
    .status(200)
    .json({ message: "Uspijesno kreiran unos nove sestre!", data: sestra });
};

export const updateSestra: RequestHandler = async (req, res, next) => {
  const { id } = req.params;
  await db.Sestra.update({ ...req.body }, { where: { id } });

  const azuriranaSestra: SestraAtributi | null = await db.Sestra.findByPk({
    id,
  });
  return res
    .status(200)
    .json({ message: "Trenutno azuriran red sestre: ", data: azuriranaSestra });
};

export const deleteSestra: RequestHandler = async (req, res, next) => {
  const { id } = req.params;
  const deletedSestra: SestraAtributi | null = await db.Sestra.findByPk(id);

  await db.Sestra.destroy({ where: { id } });
  return res.status(200).json({
    message: "Uspijesno izbrisan trazeni red: ",
    data: deletedSestra,
  });
};
