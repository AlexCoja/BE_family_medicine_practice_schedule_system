import { notFoundError, unauthorizedError } from ".";

import db from "../../models";
import { DijagnozaAtributi } from "../../models/dijagnoza";

export const dijagnozaResolvers = {
  Query: {
    listaSvihDijagnoza: async (): Promise<DijagnozaAtributi[]> => {
      const dohvatiDijagnoze = await db.Dijagnoza.findAll();

      if (!dohvatiDijagnoze) {
        throw notFoundError("Nije moguce dohvatiti listu dijagnoza!");
      }
      return dohvatiDijagnoze;
    },
  },

  Mutation: {
    kreirajDijagnozu: async (
      _root: any,
      { naziv_dijagnoze }: DijagnozaAtributi
    ) => {
      if (!naziv_dijagnoze) {
        throw unauthorizedError("Missing authentication");
      }

      const dijagnoza = await db.Dijagnoza.create({ naziv_dijagnoze });
      return dijagnoza;
    },

    azurirajDijagnozu: async (
      _root: any,
      { id, naziv_dijagnoze }: DijagnozaAtributi
    ) => {
      if (!id) {
        throw unauthorizedError("Missing authentication");
      }
      await db.Dijagnoza.update({ naziv_dijagnoze }, { where: { id } });

      const azuriraniEntitet: DijagnozaAtributi | null =
        await db.Dijagnoza.findByPk(id);

      if (!azuriraniEntitet) {
        throw notFoundError("Nije pronadjena dijagnoza po id: " + id);
      }

      return azuriraniEntitet;
    },

    izbrisiDijagnozu: async (_root: any, { id }: DijagnozaAtributi) => {
      if (!id) {
        throw unauthorizedError("Missing authentication");
      }
      const izbrisanaDijagnoza: DijagnozaAtributi | null =
        await db.Dijagnoza.findByPk(id);

      if (!izbrisanaDijagnoza) {
        throw notFoundError("Nije pronadjena dijagnoza po id: " + id);
      }

      await db.Dijagnoza.destroy({ where: { id } });

      return izbrisanaDijagnoza;
    },
  },
};
