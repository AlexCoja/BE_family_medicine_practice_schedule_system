import { notFoundError, unauthorizedError } from ".";
import {
  dohvatiListuPregleda,
  kreirajNoviPregled,
  azurirajIzabraniPregled,
  izbrisiPregled,
} from "../../controllers/pregled";
import { PregledAtributi } from "../../models/pregled";

export const pregledResolvers = {
  Query: {
    listaSvihPregleda: async () => {
      const dohvatiSvePreglede = dohvatiListuPregleda;
      if (!dohvatiSvePreglede) {
        throw notFoundError("Nije moguce dohvatiti listu pregleda!");
      }

      return dohvatiSvePreglede;
    },
  },
  Mutation: {
    kreirajNoviPregledEntitet: (_root: any) => {
      return kreirajNoviPregled();
    },

    azurirajPregledEntitet: async (_root: any, id: PregledAtributi) => {
      if (!id) {
        throw unauthorizedError("Missing authentication");
      }

      const azurirajPregled = await azurirajIzabraniPregled(id);
      if (!azurirajPregled) {
        throw notFoundError("Nije pronadjen pregled po id: " + id);
      }
      return azurirajPregled;
    },

    izbrisiPregled: async (_root: any, id: PregledAtributi) => {
      if (!id) {
        throw unauthorizedError("Missing authentication");
      }

      const izbrisanPregled = await izbrisiPregled(id);
      if (!izbrisanPregled) {
        throw notFoundError("Nije pronadjen pregled po id: " + id);
      }

      return izbrisanPregled;
    },
  },
};
