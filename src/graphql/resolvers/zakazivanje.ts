import { notFoundError, unauthorizedError } from ".";

import db from "../../models";
import { ZakazivanjeTipovi } from "../../models/zakazivanje";

export const zakazivanjeResolvers = {
  Query: {
    listaSvihZakazanihPregleda: async (): Promise<ZakazivanjeTipovi[]> => {
      const dohvatiTermine = await db.Zakazivanje.findAll();

      if (!dohvatiTermine) {
        throw notFoundError("Nije moguce dohvatiti listu zakazanih termina!");
      }
      return dohvatiTermine;
    },
  },

  Mutation: {
    kreirajNoviTermin: async (
      _root: any,
      { datum_zakazivanja, PacijentId, SestraId }: ZakazivanjeTipovi
    ) => {
      if (!datum_zakazivanja || !PacijentId || !SestraId) {
        throw unauthorizedError("Missing authentication");
      }

      const kreirajNoviTermin = await db.Zakazivanje.create({
        datum_zakazivanja,
        PacijentId,
        SestraId,
      });

      if (!kreirajNoviTermin) {
        throw notFoundError("Nije moguće zakazati novi termin!");
      }

      return kreirajNoviTermin;
    },

    azurirajTermin: async (
      _root: any,
      { id, datum_zakazivanja, PacijentId, SestraId }: ZakazivanjeTipovi
    ) => {
      if (!id) {
        throw unauthorizedError("Missing authentication");
      }

      await db.Zakazivanje.update(
        { datum_zakazivanja, PacijentId, SestraId },
        { where: { id } }
      );

      const azuriraniEntitet: ZakazivanjeTipovi | null =
        await db.Zakazivanje.findByPk(id);

      if (!azuriraniEntitet) {
        throw notFoundError("Nije pronadjen zakazani termin po id: " + id);
      }
      return azuriraniEntitet;
    },

    izbrisiZakazaniTermin: async (_root: any, { id }: ZakazivanjeTipovi) => {
      if (!id) {
        throw unauthorizedError("Missing authentication");
      }
      const izbrisaniEntitet: ZakazivanjeTipovi | null =
        await db.Zakazivanje.findByPk(id);

      await db.Zakazivanje.destroy({ where: { id } });

      if (!izbrisaniEntitet) {
        throw notFoundError("Nije pronadjen zakazani termin po id: " + id);
      }
      return izbrisaniEntitet;
    },
  },
};
