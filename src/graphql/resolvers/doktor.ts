import { notFoundError, unauthorizedError } from ".";
import {
  dohvatiListuDoktora,
  kreirajNovogDoktora,
  azurirajIzabranogDoktora,
  izbrisiDoktora,
} from "../../controllers/doktor";
import { DoktorAtributi } from "../../models/doktor";

export const doktorResolvers = {
  Query: {
    listaSvihDoktora: async () => {
      const dohvatiSveDoktore = dohvatiListuDoktora;
      if (!dohvatiSveDoktore) {
        throw notFoundError("Nije moguce dohvatiti listu doktora!");
      }
      return dohvatiSveDoktore;
    },
  },

  Mutation: {
    kreirajNoviUnosDoktora: (
      _root: any,
      { ime, prezime, jmbg, datum_rodjenja, broj_telefona }: DoktorAtributi
    ) => {
      if (!ime || !prezime || !jmbg || !datum_rodjenja || !broj_telefona) {
        throw unauthorizedError("Missing authentication");
      }
      const spremiPodatkeZaUnos: DoktorAtributi = {
        ime: ime,
        prezime: prezime,
        jmbg: jmbg,
        datum_rodjenja: datum_rodjenja,
        broj_telefona: broj_telefona,
      };

      const kreirajNoviDoktorUnos = kreirajNovogDoktora(spremiPodatkeZaUnos);

      if (!kreirajNoviDoktorUnos) {
        throw notFoundError("Nije moguće kreirati novi unos doktora");
      }

      return kreirajNoviDoktorUnos;
    },

    azurirajDoktora: async (
      _root: any,
      { id, ime, prezime, jmbg, datum_rodjenja, broj_telefona }: DoktorAtributi
    ) => {
      if (!id) {
        throw unauthorizedError("Missing authentication");
      }

      const spremiPodatkeZaUnos: DoktorAtributi = {
        id: id,
        ime: ime,
        prezime: prezime,
        jmbg: jmbg,
        datum_rodjenja: datum_rodjenja,
        broj_telefona: broj_telefona,
      };

      const azurirajDoktora = await azurirajIzabranogDoktora(
        spremiPodatkeZaUnos
      );
      if (!azurirajDoktora) {
        throw notFoundError("Nije pronadjen doktor po id: " + id);
      }
      return azurirajDoktora;
    },

    izbrisiDoktora: async (_root: any, id: DoktorAtributi["id"]) => {
      if (!id) {
        throw unauthorizedError("Missing authentication");
      }
      const izbrisanIzabraniDoktor = await izbrisiDoktora(id);
      if (!izbrisanIzabraniDoktor) {
        throw notFoundError("Nije pronadjen doktor po id: " + id);
      }
      return izbrisanIzabraniDoktor;
    },
  },
};
