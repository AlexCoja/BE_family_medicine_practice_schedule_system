import { sha256 } from "js-sha256";
import { notFoundError, unauthorizedError } from ".";

import db from "../../models";
import { KorisniciAtributi } from "../../models/korisnici";

export const autorizacijaResolvers = {
  Mutation: {
    kreirajNovogKorisnika: async (
      _root: any,
      { ime, prezime, email, lozinka, aktivan, UlogeId }: KorisniciAtributi
    ) => {
      if (!ime || !prezime || !email || !lozinka || !UlogeId) {
        throw unauthorizedError("Missing authentication");
      }

      const hashPassword = sha256(lozinka);

      const kreirajUnosNovogKorisnika = await db.Korisnici.create({
        ime,
        prezime,
        email,
        lozinka: hashPassword,
        UlogeId,
        aktivan,
      });

      if (!kreirajUnosNovogKorisnika) {
        throw notFoundError("Nije moguće kreirati novi unos korisnika");
      }
      return kreirajUnosNovogKorisnika;
    },
  },
};
