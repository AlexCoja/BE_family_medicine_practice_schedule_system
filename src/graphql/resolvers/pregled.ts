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

      const listaSvihPregleda = dohvatiSvePreglede.map(
        async (pregled: {
          PacijentId: number;
          DoktorId: number;
          DijagnozaId: number;
          id: number;
          createdAt: string;
        }) => {
          const pronadjiNazivPacijenta = async (id: number) => {
            const pacijent = await db.Pacijent.findByPk(id);
            if (pacijent === null || pacijent === undefined) {
              return null;
            }

            return pacijent?.ime + " " + pacijent?.prezime;
          };

          const pronadjiNazivDoktora = async (id: number) => {
            const doktor = await db.Doktor.findByPk(id);
            if (doktor === null || doktor === undefined) {
              return null;
            }

            return doktor?.ime + " " + doktor?.prezime;
          };

          const pronadjiNazivDijagnoze = async (id: number) => {
            const dijagnoza = await db.Dijagnoza.findByPk(id);
            if (dijagnoza === null || dijagnoza === undefined) {
              return null;
            }

            return dijagnoza?.naziv_dijagnoze;
          };

          return {
            id: pregled.id,
            Pacijent: await pronadjiNazivPacijenta(pregled.PacijentId),
            Doktor: await pronadjiNazivDoktora(pregled.DoktorId),
            Dijagnoza: await pronadjiNazivDijagnoze(pregled.DijagnozaId),
            createdAt: pregled.createdAt,
          };
        }
      );

      return listaSvihPregleda;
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
