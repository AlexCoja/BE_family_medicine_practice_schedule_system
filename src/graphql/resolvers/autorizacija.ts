import { sha256 } from "js-sha256";
import { notFoundError, unauthorizedError } from ".";

import db from "../../models";
import { KorisniciAtributi } from "../../models/korisnici";

export const korisniciResolver = {
  Mutation: {
    kreirajNovogKorisnika: async (
      _root: any,
      { ime, prezime, email, lozinka, aktivan, ulogaID }: KorisniciAtributi
    ) => {
      if (!ime || !prezime || !email || !lozinka || !ulogaID) {
        throw unauthorizedError("Missing authentication");
      }

      const hashPassword = sha256.update(lozinka).hex();
      console.log("🚀 ~ hashPassword:", hashPassword);

      const kreirajUnosNovogKorisnika = await db.Korisnici.create({
        ime,
        prezime,
        email,
        lozinka: hashPassword,
        UlogeId: ulogaID,
        aktivan,
      });

      if (!kreirajUnosNovogKorisnika) {
        throw notFoundError("Nije moguće kreirati novi unos korisnika");
      }
      return kreirajUnosNovogKorisnika;
    },
  },
};
