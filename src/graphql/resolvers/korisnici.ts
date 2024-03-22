import { notFoundError, unauthorizedError } from ".";

import db from "../../models";
import { KorisniciAtributi } from "../../models/korisnici";
import { UlogeAtributi } from "../../models/uloge";

export const korisniciResolvers = {
  Query: {
    listaSvihKorisnika: async (): Promise<KorisniciAtributi[]> => {
      const listaKorisnika = await db.Korisnici.findAll();

      const listaSvihKorisnika = listaKorisnika.map(
        async (korisnik: {
          id: string;
          ime: string;
          prezime: string;
          email: string;
          ulogaKorisnika: string;
          UlogeId: string;
          aktivan: boolean;
        }) => {
          const pronadjiUloguKorisnika = async (id: string) => {
            const ulogaKorisnika = await db.Uloge.findByPk(id);
            if (ulogaKorisnika === null || ulogaKorisnika === undefined) {
              return null;
            }

            return ulogaKorisnika.naziv;
          };

          return {
            id: korisnik.id,
            ime: korisnik.ime,
            prezime: korisnik.prezime,
            email: korisnik.email,
            ulogaKorisnika: await pronadjiUloguKorisnika(korisnik.UlogeId),
            aktivan: korisnik.aktivan,
          };
        }
      );

      if (!listaSvihKorisnika) {
        throw notFoundError("Nije moguce dohvatiti listu korisnika!");
      }
      return listaSvihKorisnika;
    },
    listaSvihUloga: async (): Promise<UlogeAtributi[]> => {
      const listaUloga = await db.Uloge.findAll();

      if (!listaUloga) {
        throw notFoundError("Nije moguce dohvatiti listu uloga!");
      }
      return listaUloga;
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
