import { RequestHandler } from "express";

/* Modeli */
import db from "../models";
import { SestraAtributi } from "../models/sestra";

export const dohvatiListuSestara = async () => {
  const listaSestara: SestraAtributi[] = await db.Sestra.findAll();

  return listaSestara;
};

export const kreirajNovuSestru = async ({
  ime,
  prezime,
  jmbg,
  datum_rodjenja,
  broj_telefona,
}: SestraAtributi) => {
  const sestra = await db.Sestra.create({
    ime,
    prezime,
    jmbg,
    datum_rodjenja,
    broj_telefona,
  });

  return sestra;
};

export const azurirajIzabranuSestru = async ({
  id,
  ime,
  prezime,
  jmbg,
  datum_rodjenja,
  broj_telefona,
}: SestraAtributi) => {
  await db.Sestra.update(
    { ime, prezime, jmbg, datum_rodjenja, broj_telefona },
    { where: { id } }
  );

  const azuriranaSestra: SestraAtributi | null = await db.Sestra.findByPk(id);
  return azuriranaSestra;
};

export const izbrisiSestru = async (id: SestraAtributi["id"]) => {
  const deletedSestra: SestraAtributi | null = await db.Sestra.findByPk(id);

  await db.Sestra.destroy({ where: { id } });
  return deletedSestra;
};
