import { notFoundError, unauthorizedError } from ".";
import {
  dohvatiListuDijagnoza,
  kreirajNovuDijagnozu,
  azurirajIzabranuDijagnozu,
  izbrisiDijagnozu,
} from "../../controllers/dijagnoza";

export const dijagnozaResolvers = {
  Query: {
    listaSvihDijagnoza: async () => {
      const dohvatiDijagnoze = dohvatiListuDijagnoza;
      if (!dohvatiDijagnoze) {
        throw notFoundError("Nije moguce dohvatiti listu dijagnoza!");
      }
      return dohvatiDijagnoze;
    },
  },
  Mutation: {
    kreirajDijagnozu: (_root: any, { naziv_dijagnoze }: any) => {
      if (!naziv_dijagnoze) {
        throw unauthorizedError("Missing authentication");
      }
      return kreirajNovuDijagnozu(naziv_dijagnoze);
    },

    azurirajDijagnozu: async (_root: any, { id }: any) => {
      if (!id) {
        throw unauthorizedError("Missing authentication");
      }
      const azurirajDijagnozu = await azurirajIzabranuDijagnozu(id);
      if (!azurirajDijagnozu) {
        throw notFoundError("Nije pronadjena dijagnoza po id: " + id);
      }
      return azurirajDijagnozu;
    },

    izbrisiDijagnozu: async (_root: any, { id }: any) => {
      if (!id) {
        throw unauthorizedError("Missing authentication");
      }
      const izbrisanaDijagnoza = await izbrisiDijagnozu(id);
      if (!izbrisanaDijagnoza) {
        throw notFoundError("Nije pronadjena dijagnoza po id: " + id);
      }
      return izbrisanaDijagnoza;
    },
  },
};
