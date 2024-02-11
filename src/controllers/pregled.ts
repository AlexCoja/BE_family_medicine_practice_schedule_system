import { RequestHandler } from "express";

/* Modeli */
import db from "../models";
import { PregledAtributi } from "../models/pregled";

export const dohvatiListuPregleda = async () => {
  const lista: PregledAtributi[] = await db.Pregled.findAll();

  return lista;
};

export const kreirajNoviPregled = async () => {
  const termin = await db.Pregled.create();
  return termin;
};

export const azurirajIzabraniPregled = async (id: PregledAtributi) => {
  await db.Pregled.update({ where: { id } });

  const azuriraniEntitet: PregledAtributi | null = await db.Pregled.findByPk(
    id
  );

  return azuriraniEntitet;
};

export const izbrisiPregled = async (id: PregledAtributi) => {
  const izbrisaniEntitet: PregledAtributi | null = await db.Pregled.findByPk(
    id
  );

  await db.Pregled.destroy({ where: { id } });
  return izbrisaniEntitet;
};
