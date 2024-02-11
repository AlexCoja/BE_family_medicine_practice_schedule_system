import { RequestHandler } from "express";

/* Modeli */
import db from "../models";
import { ZakazivanjeAtributi } from "../models/zakazivanje";

export const dohvatiListuZakazanihTermina = async () => {
  const lista: ZakazivanjeAtributi[] = await db.Zakazivanje.findAll();

  return lista;
};

export const kreirajNoviTermin = async (
  datum_zakazivanja: ZakazivanjeAtributi["datum_zakazivanja"]
) => {
  const termin = await db.Zakazivanje.create({ datum_zakazivanja });

  return termin;
};

export const azurirajIzabraniTermin = async ({
  id,
  datum_zakazivanja,
}: ZakazivanjeAtributi) => {
  await db.Zakazivanje.update({ datum_zakazivanja }, { where: { id } });

  const azuriraniEntitet: ZakazivanjeAtributi | null =
    await db.Zakazivanje.findByPk(id);

  return azuriraniEntitet;
};

export const izbrisiTermin = async (id: ZakazivanjeAtributi["id"]) => {
  const izbrisaniEntitet: ZakazivanjeAtributi | null =
    await db.Zakazivanje.findByPk(id);

  await db.Zakazivanje.destroy({ where: { id } });
  return izbrisaniEntitet;
};
