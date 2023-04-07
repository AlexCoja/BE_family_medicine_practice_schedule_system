import { RequestHandler } from "express";

/* Modeli */
import db from "../models";
import { ZakazivanjeAtributi } from "../models/zakazivanje";

export const dohvatiListuZakazanihTermina: RequestHandler = async (
  req,
  res,
  next
) => {
  const lista: ZakazivanjeAtributi[] = await db.Zakazivanje.findAll();

  return res.status(200).json({
    message: "Lista zakazanih pregleda iz baze:",
    data: lista,
  });
};

export const kreirajNoviTermin: RequestHandler = async (req, res, next) => {
  const termin = await db.Zakazivanje.create({ ...req.body });
  return res.status(200).json({
    message: "Uspijesno kreiran unos novog termina!",
    data: termin,
  });
};

export const azurirajIzabraniTermin: RequestHandler = async (
  req,
  res,
  next
) => {
  const { id } = req.params;
  await db.Zakazivanje.update({ ...req.body }, { where: { id } });

  const azuriraniEntitet: ZakazivanjeAtributi | null =
    await db.Zakazivanje.findByPk(id);
  return res.status(200).json({
    message: "Trenutno azuriran red termina: ",
    data: azuriraniEntitet,
  });
};

export const izbrisiTermin: RequestHandler = async (req, res, next) => {
  const { id } = req.params;
  const izbrisaniEntitet: ZakazivanjeAtributi | null = await db.Zakazivanje.findByPk(id);

  await db.Zakazivanje.destroy({ where: { id } });
  return res.status(200).json({
    message: "Uspijesno izbrisan trazeni red: ",
    data: izbrisaniEntitet,
  });
};
