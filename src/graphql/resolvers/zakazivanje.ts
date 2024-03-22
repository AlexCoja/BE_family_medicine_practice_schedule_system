import { notFoundError, unauthorizedError } from ".";

import db from "../../models";
import { ZakazivanjeTipovi } from "../../models/zakazivanje";

export const zakazivanjeResolvers = {
  Query: {
    listaSvihZakazanihPregleda: async (
      _root: any,
      { Doktor }: ZakazivanjeTipovi
    ): Promise<ZakazivanjeTipovi[]> => {
      const dohvatiTermine =
        Doktor === null || Doktor === undefined
          ? await db.Zakazivanje.findAll()
          : await db.Zakazivanje.findAll({ where: { DoktorId: Doktor } });

      if (!dohvatiTermine) {
        throw notFoundError("Nije moguce dohvatiti listu zakazanih termina!");
      }

      const listaZakazanihTermina = dohvatiTermine.map(
        async (termin: {
          Pacijent: string;
          PacijentId: number;
          Sestra: string;
          SestraId: number;
          DoktorId: number;
          Doktor: string;
          datum_zakazivanja: string;
          id: number;
        }) => {
          const pronadjiNazivPacijenta = async (id: number) => {
            const pacijent = await db.Pacijent.findByPk(id);
            if (pacijent === null || pacijent === undefined) {
              return null;
            }

            return pacijent?.ime + " " + pacijent?.prezime;
          };

          const pronadjiNazivSestre = async (id: number) => {
            const sestra = await db.Sestra.findByPk(id);
            if (sestra === null || sestra === undefined) {
              return null;
            }

            return sestra?.ime + " " + sestra?.prezime;
          };

          const pronadjiNazivDoktora = async (id: number) => {
            const doktor = await db.Doktor.findByPk(id);
            if (doktor === null || doktor === undefined) {
              return null;
            }

            return doktor?.ime + " " + doktor?.prezime;
          };

          return {
            id: termin.id,
            datum_zakazivanja: termin.datum_zakazivanja,
            Pacijent: await pronadjiNazivPacijenta(termin.PacijentId),
            Sestra: await pronadjiNazivSestre(termin.SestraId),
            Doktor: await pronadjiNazivDoktora(termin.DoktorId),
          };
        }
      );

      return listaZakazanihTermina;
    },
  },

  Mutation: {
    kreirajNoviTermin: async (
      _root: any,
      { datum_zakazivanja, PacijentId, SestraId, Doktor }: ZakazivanjeTipovi
    ) => {
      if (!datum_zakazivanja || !PacijentId || !SestraId || !Doktor) {
        throw unauthorizedError("Missing authentication");
      }

      const kreirajNoviTermin = await db.Zakazivanje.create({
        datum_zakazivanja,
        PacijentId,
        SestraId,
        DoktorId: Doktor,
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
