import { notFoundError, unauthorizedError } from ".";

import db from "../../models";
import { KorisniciAtributi } from "../../models/korisnici";

export const korisniciResolvers = {
  Query: {
    listaSvihKorisnika: async (): Promise<KorisniciAtributi[]> => {
      const listaKorisnika = await db.Korisnici.findAll();

      if (!listaKorisnika) {
        throw notFoundError("Nije moguce dohvatiti listu korisnika!");
      }
      return listaKorisnika;
    },
  },

  Mutation: {
    izbrisiKorisnika: async (_root: any, { id }: KorisniciAtributi) => {
      if (!id) {
        throw unauthorizedError("Missing authentication");
      }

      const izbrisiUnosKorisnika: KorisniciAtributi | null =
        await db.Korisnici.findByPk(id);

      await db.Korisnici.destroy({ where: { id } });

      if (!izbrisiUnosKorisnika) {
        throw notFoundError("Nije pronadjen korisnik po id: " + id);
      }
      return izbrisiUnosKorisnika;
    },
  },
};
