import { notFoundError, unauthorizedError } from ".";

import db from "../../models";

import { SestraAtributi } from "../../models/sestra";

export const sestraResolvers = {
  Query: {
    listaSvihSestara: async (): Promise<SestraAtributi[]> => {
      const listaSestara = await db.Sestra.findAll();

      if (!listaSestara) {
        throw notFoundError("Nije moguce dohvatiti listu sestara!");
      }
      return listaSestara;
    },
  },

  Mutation: {
    kreirajNoviUnosSestra: async (
      _root: any,
      {
        ime,
        prezime,
        jmbg,
        datum_rodjenja,
        broj_telefona,
        aktivan,
      }: SestraAtributi
    ) => {
      if (!ime || !prezime || !jmbg || !datum_rodjenja || !broj_telefona) {
        throw unauthorizedError("Missing authentication");
      }

      const kreirajNoviSestraUnos = await db.Sestra.create({
        ime,
        prezime,
        jmbg,
        datum_rodjenja,
        broj_telefona,
        aktivan,
      });

      if (!kreirajNoviSestraUnos) {
        throw notFoundError("Nije moguće kreirati novi unos sestra");
      }

      return kreirajNoviSestraUnos;
    },

    azurirajSestraEntitet: async (
      _root: any,
      { id, ime, prezime, jmbg, datum_rodjenja, broj_telefona }: SestraAtributi
    ) => {
      if (!id) {
        throw unauthorizedError("Missing authentication");
      }

      await db.Sestra.update(
        { ime, prezime, jmbg, datum_rodjenja, broj_telefona },
        { where: { id } }
      );

      const azurirajSestraEntitet: SestraAtributi | null =
        await db.Sestra.findByPk(id);

      if (!azurirajSestraEntitet) {
        throw notFoundError("Nije pronadjena sestra po id: " + id);
      }
      return azurirajSestraEntitet;
    },

    izbrisiSestraEntitet: async (_root: any, { id }: SestraAtributi) => {
      if (!id) {
        throw unauthorizedError("Missing authentication");
      }

      const deletedSestra: SestraAtributi | null = await db.Sestra.findByPk(id);

      if (!deletedSestra) {
        throw notFoundError("Nije pronadjena sestra po id: " + id);
      }

      await db.Sestra.destroy({ where: { id } });

      return deletedSestra;
    },
  },
};
