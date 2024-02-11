import { RequestHandler } from "express";

/* Modeli */
import db from "../models";
import { PacijentAtributi } from "../models/pacijent";

export const dohvatiListuPacijenata = async () => {
  const listaPacijenata: PacijentAtributi[] = await db.Pacijent.findAll();

  return listaPacijenata;
};

export const kreirajNovogPacijenta = async ({
  ime,
  prezime,
  jmbg,
  datum_rodjenja,
  broj_telefona,
}: PacijentAtributi) => {
  const pacijent = await db.Pacijent.create({
    ime,
    prezime,
    jmbg,
    datum_rodjenja,
    broj_telefona,
  });

  return pacijent;
};

export const azurirajIzabranogPacijenta = async ({
  id,
  ime,
  prezime,
  jmbg,
  datum_rodjenja,
  broj_telefona,
}: PacijentAtributi) => {
  await db.Pacijent.update(
    { ime, prezime, jmbg, datum_rodjenja, broj_telefona },
    { where: { id } }
  );

  const azuriraniPacijent: PacijentAtributi | null = await db.Pacijent.findByPk(
    id
  );

  return azuriraniPacijent;
};

export const izbrisiPacijenta = async (id: PacijentAtributi["id"]) => {
  const izbrisaniEntitet: PacijentAtributi | null = await db.Pacijent.findByPk(
    id
  );

  await db.Pacijent.destroy({ where: { id } });
  return izbrisaniEntitet;
};
