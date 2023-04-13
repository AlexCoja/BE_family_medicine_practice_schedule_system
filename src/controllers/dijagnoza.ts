import { RequestHandler } from "express";

/* Modeli */
import db from "../models";
import { DijagnozaAtributi } from "../models/dijagnoza";

export const dohvatiListuDijagnoza: RequestHandler = async (
  req,
  res,
  next
) => {
  const lista: DijagnozaAtributi[] = await db.Dijagnoza.findAll();

  return res.status(200).json({
    message: "Lista dijagnoza iz baze:",
    data: lista,
  });
};

export const kreirajNovuDijagnozu: RequestHandler = async (req, res, next) => {
  const dijagnoza = await db.Dijagnoza.create({ ...req.body });
  return res.status(200).json({
    message: "Uspijesno kreiran unos nove dijagnoze!",
    data: dijagnoza,
  });
};

export const azurirajIzabranuDijagnozu: RequestHandler = async (
  req,
  res,
  next
) => {
  const { id } = req.params;
  await db.Dijagnoza.update({ ...req.body }, { where: { id } });

  const azuriraniEntitet: DijagnozaAtributi | null =
    await db.Dijagnoza.findByPk(id);
  return res.status(200).json({
    message: "Trenutno azuriran red dijagnoze: ",
    data: azuriraniEntitet,
  });
};

export const izbrisiDijagnozu: RequestHandler = async (req, res, next) => {
  const { id } = req.params;
  const izbrisaniEntitet: DijagnozaAtributi | null =
    await db.Dijagnoza.findByPk(id);

  await db.Dijagnoza.destroy({ where: { id } });
  return res.status(200).json({
    message: "Uspijesno izbrisan trazeni red: ",
    data: izbrisaniEntitet,
  });
};
