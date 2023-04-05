import { RequestHandler } from "express";

/* Modeli */
import db from "../models";
import { SestraAtributi } from "../models/sestra";

export const dohvatiListuSestara: RequestHandler = async (req, res, next) => {
  const listaSestara: SestraAtributi[] = await db.Sestra.findAll();

  return res
    .status(200)
    .json({ message: "Lista trenutnih sestara iz baze:", data: listaSestara });
};

export const kreirajNovuSestru: RequestHandler = async (req, res, next) => {
  const sestra = await db.Sestra.create({ ...req.body });
  return res
    .status(200)
    .json({ message: "Uspijesno kreiran unos nove sestre!", data: sestra });
};

export const azurirajIzabranuSestru: RequestHandler = async (
  req,
  res,
  next
) => {
  const { id } = req.params;
  await db.Sestra.update({ ...req.body }, { where: { id } });

  const azuriranaSestra: SestraAtributi | null = await db.Sestra.findByPk(id);
  return res
    .status(200)
    .json({ message: "Trenutno azuriran red sestre: ", data: azuriranaSestra });
};

export const izbrisiSestru: RequestHandler = async (req, res, next) => {
  const { id } = req.params;
  const deletedSestra: SestraAtributi | null = await db.Sestra.findByPk(id);

  await db.Sestra.destroy({ where: { id } });
  return res.status(200).json({
    message: "Uspijesno izbrisan trazeni red: ",
    data: deletedSestra,
  });
};
