import { RequestHandler } from "express";

/* Modeli */
import db from "../models";
import { PacijentAtributi } from "../models/pacijent";

export const dohvatiListuPacijenata: RequestHandler = async (
  req,
  res,
  next
) => {
  const listaPacijenata: PacijentAtributi[] = await db.Pacijent.findAll();

  return res.status(200).json({
    message: "Lista trenutnih pacijenata iz baze:",
    data: listaPacijenata,
  });
};

export const kreirajNovogPacijenta: RequestHandler = async (req, res, next) => {
  const pacijent = await db.Pacijent.create({ ...req.body });
  return res.status(200).json({
    message: "Uspijesno kreiran unos novog pacijenta!",
    data: pacijent,
  });
};

export const azurirajIzabranogPacijenta: RequestHandler = async (
  req,
  res,
  next
) => {
  const { id } = req.params;
  await db.Pacijent.update({ ...req.body }, { where: { id } });

  const azuriraniPacijent: PacijentAtributi | null = await db.Pacijent.findByPk(
    id
  );
  return res.status(200).json({
    message: "Trenutno azuriran red pacijenta: ",
    data: azuriraniPacijent,
  });
};

export const izbrisiPacijenta: RequestHandler = async (req, res, next) => {
  const { id } = req.params;
  const izbrisaniEntitet: PacijentAtributi | null = await db.Pacijent.findByPk(
    id
  );

  await db.Pacijent.destroy({ where: { id } });
  return res.status(200).json({
    message: "Uspijesno izbrisan trazeni red: ",
    data: izbrisaniEntitet,
  });
};
