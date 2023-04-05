import { RequestHandler } from "express";

/* Modeli */
import db from "../models";
import { DoktorAtributi } from "../models/doktor";

export const dohvatiListuDoktora: RequestHandler = async (req, res, next) => {
  const listaDoktora: DoktorAtributi[] = await db.Doktor.findAll();

  return res.status(200).json({
    message: "Lista trenutnih doktora iz baze:",
    data: listaDoktora,
  });
};

export const kreirajNovogDoktora: RequestHandler = async (req, res, next) => {
  const doktor = await db.Doktor.create({ ...req.body });
  return res.status(200).json({
    message: "Uspijesno kreiran unos novog doktora!",
    data: doktor,
  });
};

export const azurirajIzabranogDoktora: RequestHandler = async (
  req,
  res,
  next
) => {
  const { id } = req.params;
  await db.Doktor.update({ ...req.body }, { where: { id } });

  const azuriraniDoktor: DoktorAtributi | null = await db.Doktor.findByPk(id);
  return res.status(200).json({
    message: "Trenutno azuriran red doktora: ",
    data: azuriraniDoktor,
  });
};

export const izbrisiDoktora: RequestHandler = async (req, res, next) => {
  const { id } = req.params;
  const izbrisaniEntitet: DoktorAtributi | null = await db.Doktor.findByPk(
    id
  );

  await db.Doktor.destroy({ where: { id } });
  return res.status(200).json({
    message: "Uspijesno izbrisan trazeni red: ",
    data: izbrisaniEntitet,
  });
};
