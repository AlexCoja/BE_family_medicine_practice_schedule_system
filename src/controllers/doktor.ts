import { RequestHandler } from "express";

/* Modeli */
import db from "../models";
import { DoktorAtributi } from "../models/doktor";

export const dohvatiListuDoktora = async () => {
  const listaDoktora: DoktorAtributi[] = await db.Doktor.findAll();

  return listaDoktora;
};

export const kreirajNovogDoktora = async ({
  ime,
  prezime,
  jmbg,
  datum_rodjenja,
  broj_telefona,
}: DoktorAtributi) => {
  const doktor = await db.Doktor.create({
    ime,
    prezime,
    jmbg,
    datum_rodjenja,
    broj_telefona,
  });
  return doktor;
};

export const azurirajIzabranogDoktora = async ({
  id,
  ime,
  prezime,
  jmbg,
  datum_rodjenja,
  broj_telefona,
}: DoktorAtributi) => {
  await db.Doktor.update(
    { ime, prezime, jmbg, datum_rodjenja, broj_telefona },
    { where: { id } }
  );

  const azuriraniDoktor: DoktorAtributi | null = await db.Doktor.findByPk(id);
  return azuriraniDoktor;
};

export const izbrisiDoktora = async (id: DoktorAtributi["id"]) => {
  const izbrisaniEntitet: DoktorAtributi | null = await db.Doktor.findByPk(id);

  await db.Doktor.destroy({ where: { id } });
  return izbrisaniEntitet;
};
