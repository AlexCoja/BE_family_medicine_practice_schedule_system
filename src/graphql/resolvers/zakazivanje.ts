import { notFoundError, unauthorizedError } from ".";
import {
  dohvatiListuZakazanihTermina,
  kreirajNoviTermin,
  azurirajIzabraniTermin,
  izbrisiTermin,
} from "../../controllers/zakazivanje";
import { ZakazivanjeAtributi } from "../../models/zakazivanje";

export const zakazivanjeResolvers = {
  Query: {
    listaSvihZakazanihPregleda: async () => {
      const dohvatiTermine = dohvatiListuZakazanihTermina;
      if (!dohvatiTermine) {
        throw notFoundError("Nije moguce dohvatiti listu zakazanih termina!");
      }
      return dohvatiTermine;
    },
  },

  Mutation: {
    kreirajNoviTermin: (
      _root: any,
      datum_zakazivanja: ZakazivanjeAtributi["datum_zakazivanja"]
    ) => {
      if (!datum_zakazivanja) {
        throw unauthorizedError("Missing authentication");
      }
      return kreirajNoviTermin(datum_zakazivanja);
    },

    azurirajTermin: async (
      _root: any,
      { id, datum_zakazivanja }: ZakazivanjeAtributi
    ) => {
      if (!id) {
        throw unauthorizedError("Missing authentication");
      }

      const spremiPodatkeZaUnos: ZakazivanjeAtributi = {
        id: id,
        datum_zakazivanja: datum_zakazivanja,
      };

      const azurirajTermin = await azurirajIzabraniTermin(spremiPodatkeZaUnos);
      if (!azurirajTermin) {
        throw notFoundError("Nije pronadjen zakazani termin po id: " + id);
      }
      return azurirajTermin;
    },

    izbrisiZakazaniTermin: async (
      _root: any,
      id: ZakazivanjeAtributi["id"]
    ) => {
      if (!id) {
        throw unauthorizedError("Missing authentication");
      }
      const izbrisanZakazaniTermin = await izbrisiTermin(id);
      if (!izbrisanZakazaniTermin) {
        throw notFoundError("Nije pronadjen zakazani termin po id: " + id);
      }
      return izbrisanZakazaniTermin;
    },
  },
};
