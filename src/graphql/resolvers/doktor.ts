import { notFoundError, unauthorizedError } from ".";

import db from "../../models";
import { DoktorAtributi } from "../../models/doktor";

export const doktorResolvers = {
  Query: {
    listaSvihDoktora: async (): Promise<DoktorAtributi[]> => {
      const listaDoktora = await db.Doktor.findAll();

      if (!listaDoktora) {
        throw notFoundError("Nije moguce dohvatiti listu doktora!");
      }
      return listaDoktora;
    },
  },

  Mutation: {
    kreirajNoviUnosDoktora: async (
      _root: any,
      {
        ime,
        prezime,
        jmbg,
        datum_rodjenja,
        broj_telefona,
        aktivan,
      }: DoktorAtributi
    ) => {
      if (!ime || !prezime || !jmbg || !datum_rodjenja || !broj_telefona) {
        throw unauthorizedError("Missing authentication");
      }

      const kreirajNoviDoktorUnos = await db.Doktor.create({
        ime,
        prezime,
        jmbg,
        datum_rodjenja,
        broj_telefona,
        aktivan,
      });

      if (!kreirajNoviDoktorUnos) {
        throw notFoundError("Nije moguće kreirati novi unos doktora");
      }

      return kreirajNoviDoktorUnos;
    },

    azurirajDoktora: async (
      _root: any,
      { id, ime, prezime, jmbg, datum_rodjenja, broj_telefona }: DoktorAtributi
    ) => {
      if (!id) {
        throw unauthorizedError("Missing authentication");
      }

      await db.Doktor.update(
        { ime, prezime, jmbg, datum_rodjenja, broj_telefona },
        { where: { id } }
      );

      const azuriraniDoktor: DoktorAtributi | null = await db.Doktor.findByPk(
        id
      );

      if (!azuriraniDoktor) {
        throw notFoundError("Nije pronadjen doktor po id: " + id);
      }
      return azuriraniDoktor;
    },

    izbrisiDoktora: async (_root: any, { id }: DoktorAtributi) => {
      if (!id) {
        throw unauthorizedError("Missing authentication");
      }

      const izbrisanIzabraniDoktor: DoktorAtributi | null =
        await db.Doktor.findByPk(id);

      await db.Doktor.destroy({ where: { id } });

      if (!izbrisanIzabraniDoktor) {
        throw notFoundError("Nije pronadjen doktor po id: " + id);
      }
      return izbrisanIzabraniDoktor;
    },
  },
};
