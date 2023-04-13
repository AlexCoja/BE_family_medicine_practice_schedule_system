import { RequestHandler } from "express";

/* Modeli */
import db from "../models";
import { PregledAtributi } from "../models/pregled";

export const dohvatiListuPregleda: RequestHandler = async (
  req,
  res,
  next
) => {
  const lista: PregledAtributi[] = await db.Pregled.findAll();

  return res.status(200).json({
    message: "Lista pregleda iz baze:",
    data: lista,
  });
};

export const kreirajNoviPregled: RequestHandler = async (req, res, next) => {
  const termin = await db.Pregled.create({ ...req.body });
  console.log("🚀 ~ file: pregled.ts:22 ~ constkreirajNoviPregled:RequestHandler= ~ termin:", termin)
  return res.status(200).json({
    message: "Uspijesno kreiran unos novog pregleda!",
    data: termin,
  });
};

export const azurirajIzabraniPregled: RequestHandler = async (
  req,
  res,
  next
) => {
  const { id } = req.params;
  await db.Pregled.update({ ...req.body }, { where: { id } });

  const azuriraniEntitet: PregledAtributi | null =
    await db.Pregled.findByPk(id);
  return res.status(200).json({
    message: "Trenutno azuriran red termina: ",
    data: azuriraniEntitet,
  });
};

export const izbrisiPregled: RequestHandler = async (req, res, next) => {
  const { id } = req.params;
  const izbrisaniEntitet: PregledAtributi | null =
    await db.Pregled.findByPk(id);

  await db.Pregled.destroy({ where: { id } });
  return res.status(200).json({
    message: "Uspijesno izbrisan trazeni red: ",
    data: izbrisaniEntitet,
  });
};
