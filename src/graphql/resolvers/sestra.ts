import { notFoundError, unauthorizedError } from ".";
import {
  dohvatiListuSestara,
  kreirajNovuSestru,
  azurirajIzabranuSestru,
  izbrisiSestru,
} from "../../controllers/sestra";
import { SestraAtributi } from "../../models/sestra";

export const sestraResolvers = {
  Query: {
    listaSvihSestara: async () => {
      const dohvatiSveSestre = dohvatiListuSestara;
      if (!dohvatiSveSestre) {
        throw notFoundError("Nije moguce dohvatiti listu sestara!");
      }
      return dohvatiSveSestre;
    },
  },

  Mutation: {
    kreirajNoviUnosSestra: (
      _root: any,
      { ime, prezime, jmbg, datum_rodjenja, broj_telefona }: SestraAtributi
    ) => {
      if (!ime || !prezime || !jmbg || !datum_rodjenja || !broj_telefona) {
        throw unauthorizedError("Missing authentication");
      }
      const spremiPodatkeZaUnos: SestraAtributi = {
        ime: ime,
        prezime: prezime,
        jmbg: jmbg,
        datum_rodjenja: datum_rodjenja,
        broj_telefona: broj_telefona,
      };

      const kreirajNoviSestraUnos = kreirajNovuSestru(spremiPodatkeZaUnos);

      if (!kreirajNoviSestraUnos) {
        throw notFoundError("Nije moguće kreirati novi unos sestra");
      }

      return kreirajNoviSestraUnos;
    },

    azurirajSestraEntitet: async (
      _root: any,
      { id, ime, prezime, jmbg, datum_rodjenja, broj_telefona }: SestraAtributi
    ) => {
      if (!id) {
        throw unauthorizedError("Missing authentication");
      }

      const spremiPodatkeZaUnos: SestraAtributi = {
        id: id,
        ime: ime,
        prezime: prezime,
        jmbg: jmbg,
        datum_rodjenja: datum_rodjenja,
        broj_telefona: broj_telefona,
      };

      const azurirajSestraEntitet = await azurirajIzabranuSestru(
        spremiPodatkeZaUnos
      );
      if (!azurirajSestraEntitet) {
        throw notFoundError("Nije pronadjena sestra po id: " + id);
      }
      return azurirajSestraEntitet;
    },

    izbrisiSestraEntitet: async (_root: any, id: SestraAtributi["id"]) => {
      if (!id) {
        throw unauthorizedError("Missing authentication");
      }
      const izbrisanIzabranaSestra = await izbrisiSestru(id);

      if (!izbrisanIzabranaSestra) {
        throw notFoundError("Nije pronadjena sestra po id: " + id);
      }
      return izbrisanIzabranaSestra;
    },
  },
};
