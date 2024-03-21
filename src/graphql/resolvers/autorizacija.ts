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

    prijavaKorisnika: async (
      _root: any,
      { email, lozinka }: KorisniciAtributi
    ) => {
      if (!email || !lozinka) {
        throw unauthorizedError("Missing authentication");
      }

      const listaKorisnika = await db.Korisnici.findAll();

      const pronadjiKorisnika = listaKorisnika.find(
        (korisnik: KorisniciAtributi) =>
          korisnik.email === email && korisnik.lozinka === sha256(lozinka)
      );

      const pronadjiUloguKorisnika = await db.Uloge.findByPk(
        pronadjiKorisnika?.UlogeId
      );

      if (!pronadjiKorisnika) {
        throw notFoundError("Email ili lozinka nisu ispravni.");
      }

      const spremiPodatkeKorisnika = {
        id: pronadjiKorisnika?.id,
        ime: pronadjiKorisnika?.ime,
        prezime: pronadjiKorisnika?.prezime,
        email: pronadjiKorisnika?.email,
        aktivan: pronadjiKorisnika?.aktivan,
        ulogaKorisnika: pronadjiUloguKorisnika?.naziv,
      };

      return spremiPodatkeKorisnika;
    },

    zahtijevZaPromjenuLozinke: async (
      _root: any,
      { email }: KorisniciAtributi
    ) => {
      if (!email) {
        throw unauthorizedError("Missing authentication");
      }

      const korisnik = await db.Korisnici.findOne({
        where: {
          email: email,
        },
      });

      if (!korisnik) {
        throw notFoundError(
          "Zahtijev nije uspiješan! Molimo da kontaktirate administratora za više informacija."
        );
      }

      const pronadjiUloguKorisnika = await db.Uloge.findByPk(korisnik?.UlogeId);

      const spremiPodatkeKorisnika = {
        id: korisnik?.id,
        ime: korisnik?.ime,
        prezime: korisnik?.prezime,
        lozinka: korisnik?.lozinka,
        email: korisnik?.email,
        aktivan: korisnik?.aktivan,
        ulogaKorisnika: pronadjiUloguKorisnika?.naziv,
      };

      return spremiPodatkeKorisnika;
    },

    promjenaLozinke: async (
      _root: any,
      { lozinka, novaLozinka, id }: KorisniciAtributi
    ) => {
      if (!lozinka || !novaLozinka || !id) {
        throw unauthorizedError("Missing authentication");
      }

      const korisnik = await db.Korisnici.findOne({
        where: {
          id: id,
        },
      });

      if (!korisnik || korisnik.lozinka !== sha256(lozinka)) {
        throw notFoundError(
          "Promjena lozinke nije uspiješna! Provjerite unos stare lozinke."
        );
      } else {
        const azurirajNovuLozinkuKorisnika = await db.Korisnici.update(
          { lozinka: sha256(novaLozinka) },
          { where: { id } }
        );

        return azurirajNovuLozinkuKorisnika;
      }
    },
  },
};
