import { notFoundError, unauthorizedError } from ".";

import db from "../../models";
import { PacijentAtributi } from "../../models/pacijent";

export const pacijentResolvers = {
  Query: {
    listaSvihPacijenata: async (): Promise<PacijentAtributi[]> => {
      const dohvatiSvePacijente = await db.Pacijent.findAll();

      if (!dohvatiSvePacijente) {
        throw notFoundError("Nije moguce dohvatiti listu pacijenata!");
      }

      return dohvatiSvePacijente;
    },
  },

  Mutation: {
    kreirajNoviUnosPacijenta: async (
      _root: any,
      {
        ime,
        prezime,
        jmbg,
        datum_rodjenja,
        broj_telefona,
        aktivan,
      }: PacijentAtributi
    ) => {
      if (!ime || !prezime || !jmbg || !datum_rodjenja || !broj_telefona) {
        throw unauthorizedError("Missing authentication");
      }

      const kreirajNoviPacijentUnos = await db.Pacijent.create({
        ime,
        prezime,
        jmbg,
        datum_rodjenja,
        broj_telefona,
        aktivan,
      });

      if (!kreirajNoviPacijentUnos) {
        throw notFoundError("Nije moguće kreirati novi unos pacijenta");
      }

      return kreirajNoviPacijentUnos;
    },

    azurirajPacijenta: async (
      _root: any,
      {
        id,
        ime,
        prezime,
        jmbg,
        datum_rodjenja,
        broj_telefona,
      }: PacijentAtributi
    ) => {
      if (!id) {
        throw unauthorizedError("Missing authentication");
      }

      await db.Pacijent.update(
        { ime, prezime, jmbg, datum_rodjenja, broj_telefona },
        { where: { id } }
      );

      const azuriraniPacijent: PacijentAtributi | null =
        await db.Pacijent.findByPk(id);

      if (!azuriraniPacijent) {
        throw notFoundError("Nije pronadjen pacijent po id: " + id);
      }

      return azuriraniPacijent;
    },

    izbrisiPacijenta: async (_root: any, { id }: PacijentAtributi) => {
      if (!id) {
        throw unauthorizedError("Missing authentication");
      }

      const izbrisanIzabraniPacijent: PacijentAtributi | null =
        await db.Pacijent.findByPk(id);

      await db.Pacijent.destroy({ where: { id } });

      if (!izbrisanIzabraniPacijent) {
        throw notFoundError("Nije pronadjen pacijent po id: " + id);
      }

      return izbrisanIzabraniPacijent;
    },
  },
};
