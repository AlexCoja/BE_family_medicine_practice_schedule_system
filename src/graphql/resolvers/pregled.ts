import { notFoundError, unauthorizedError } from ".";

import db from "../../models";
import { PregledTipovi } from "../../models/pregled";

export const pregledResolvers = {
  Query: {
    listaSvihPregleda: async (): Promise<PregledTipovi[]> => {
      const dohvatiSvePreglede = await db.Pregled.findAll();

      if (!dohvatiSvePreglede) {
        throw notFoundError("Nije moguce dohvatiti listu pregleda!");
      }

      return dohvatiSvePreglede;
    },
  },

  Mutation: {
    kreirajNoviPregledEntitet: async (
      _root: any,
      { PacijentId, DoktorId, DijagnozaId }: PregledTipovi
    ) => {
      if (!PacijentId || !DoktorId || !DijagnozaId) {
        throw unauthorizedError("Missing authentication");
      }

      const termin = await db.Pregled.create({
        PacijentId,
        DoktorId,
        DijagnozaId,
      });

      return termin;
    },

    azurirajPregledEntitet: async (
      _root: any,
      { id, PacijentId, DoktorId, DijagnozaId }: PregledTipovi
    ) => {
      if (!id) {
        throw unauthorizedError("Missing authentication");
      }

      await db.Pregled.update(
        { PacijentId, DoktorId, DijagnozaId },
        { where: { id } }
      );

      const azuriraniEntitet: PregledTipovi | null = await db.Pregled.findByPk(
        id
      );

      if (!azuriraniEntitet) {
        throw notFoundError("Nije pronadjen pregled po id: " + id);
      }
      return azuriraniEntitet;
    },

    izbrisiPregled: async (_root: any, { id }: PregledTipovi) => {
      if (!id) {
        throw unauthorizedError("Missing authentication");
      }

      const izbrisaniEntitet: PregledTipovi | null = await db.Pregled.findByPk(
        id
      );

      await db.Pregled.destroy({ where: { id } });

      if (!izbrisaniEntitet) {
        throw notFoundError("Nije pronadjen pregled po id: " + id);
      }

      return izbrisaniEntitet;
    },
  },
};
