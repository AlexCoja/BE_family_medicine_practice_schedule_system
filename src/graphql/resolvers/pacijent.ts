import { notFoundError, unauthorizedError } from ".";
import {
  dohvatiListuPacijenata,
  kreirajNovogPacijenta,
  azurirajIzabranogPacijenta,
  izbrisiPacijenta,
} from "../../controllers/pacijent";
import { PacijentAtributi } from "../../models/pacijent";

export const pacijentResolvers = {
  Query: {
    listaSvihPacijenata: async () => {
      const dohvatiSvePacijente = dohvatiListuPacijenata;
      if (!dohvatiSvePacijente) {
        throw notFoundError("Nije moguce dohvatiti listu pacijenata!");
      }
      return dohvatiSvePacijente;
    },
  },

  Mutation: {
    kreirajNoviUnosPacijenta: (
      _root: any,
      { ime, prezime, jmbg, datum_rodjenja, broj_telefona }: PacijentAtributi
    ) => {
      if (!ime || !prezime || !jmbg || !datum_rodjenja || !broj_telefona) {
        throw unauthorizedError("Missing authentication");
      }
      const spremiPodatkeZaUnos: PacijentAtributi = {
        ime: ime,
        prezime: prezime,
        jmbg: jmbg,
        datum_rodjenja: datum_rodjenja,
        broj_telefona: broj_telefona,
      };

      const kreirajNoviPacijentUnos =
        kreirajNovogPacijenta(spremiPodatkeZaUnos);

      if (!kreirajNoviPacijentUnos) {
        throw notFoundError("Nije moguće kreirati novi unos pacijenta");
      }

      return kreirajNoviPacijentUnos;
    },

    azurirajPacijenta: async (
      _root: any,
      {
        id,
        ime,
        prezime,
        jmbg,
        datum_rodjenja,
        broj_telefona,
      }: PacijentAtributi
    ) => {
      if (!id) {
        throw unauthorizedError("Missing authentication");
      }

      const spremiPodatkeZaUnos: PacijentAtributi = {
        id: id,
        ime: ime,
        prezime: prezime,
        jmbg: jmbg,
        datum_rodjenja: datum_rodjenja,
        broj_telefona: broj_telefona,
      };

      const azurirajPacijenta = await azurirajIzabranogPacijenta(
        spremiPodatkeZaUnos
      );
      if (!azurirajPacijenta) {
        throw notFoundError("Nije pronadjen pacijent po id: " + id);
      }
      return azurirajPacijenta;
    },

    izbrisiPacijenta: async (_root: any, id: PacijentAtributi["id"]) => {
      if (!id) {
        throw unauthorizedError("Missing authentication");
      }
      const izbrisanIzabraniPacijent = await izbrisiPacijenta(id);

      if (!izbrisanIzabraniPacijent) {
        throw notFoundError("Nije pronadjen pacijent po id: " + id);
      }
      return izbrisanIzabraniPacijent;
    },
  },
};
