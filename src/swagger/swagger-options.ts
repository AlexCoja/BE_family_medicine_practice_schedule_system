import swaggerJsDoc from "swagger-jsdoc";
import { version } from "../../package.json";

export const options: swaggerJsDoc.Options = {
  expolerer: true,
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Ordinacija porodicne medicine dokumentacija API poziva",
      description:
        "Jednostavni sistem rezervacije termina za pregled kod doktora u ordinaciji porodicne medicine.",
      version,
    },
    servers: [{ url: "http://localhost:3000" }],

    components: {
      schemas: {
        Sestra: {
          type: Object,
          properties: {
            ime: {
              type: String,
              description: "Ime sestre",
            },
            prezime: {
              type: String,
              description: "Prezime sestre",
            },
            jmbg: {
              type: String,
              description: "Maticni broj sestre",
            },
            datum_rodjenja: {
              type: String,
              description: "Datum rodjenja sestre",
            },
            broj_telefona: {
              type: String,
              description: "Kontakt telefon sestre",
            },
          },
          example: {
            ime: "Leanne",
            prezime: "Graham",
            jmbg: "1122334455667",
            datum_rodjenja: "21/12/1990",
            broj_telefona: "065/222/123",
          },
        },
        Pacijent: {
          type: Object,
          properties: {
            ime: {
              type: String,
              description: "Ime pacijenta",
            },
            prezime: {
              type: String,
              description: "Prezime pacijenta",
            },
            jmbg: {
              type: String,
              description: "Maticni broj pacijenta",
            },
            datum_rodjenja: {
              type: String,
              description: "Datum rodjenja pacijenta",
            },
            broj_telefona: {
              type: String,
              description: "Kontakt telefon pacijenta",
            },
          },
          example: {
            ime: "Leanne",
            prezime: "Graham",
            jmbg: "1122334455667",
            datum_rodjenja: "21/12/1990",
            broj_telefona: "065/222/123",
          },
        },
        Doktor: {
          type: Object,
          properties: {
            ime: {
              type: String,
              description: "Ime doktora",
            },
            prezime: {
              type: String,
              description: "Prezime doktora",
            },
            jmbg: {
              type: String,
              description: "Maticni broj doktora",
            },
            datum_rodjenja: {
              type: String,
              description: "Datum rodjenja doktora",
            },
            broj_telefona: {
              type: String,
              description: "Kontakt telefon doktora",
            },
          },
          example: {
            ime: "Leanne",
            prezime: "Graham",
            jmbg: "1122334455667",
            datum_rodjenja: "21/12/1990",
            broj_telefona: "065/222/123",
          },
        },
        Zakazivanje: {
          type: Object,
          properties: {
            PacijentId: {
              type: String,
              description: "IdPacijenta za koji se zakacuje pregled",
            },
            SestraId: {
              type: String,
              description: "IdSestre koja zakacuje pregled za pacijenta",
            },
            datum_zakazivanja: {
              type: String,
              description: "Datum zakazanog pregleda",
            },
          },
          example: {
            PacijentId: "74466e80-2427-44e9-8f7c-c0ccbe713156",
            SestraId: "cb8ff8d2-8d4b-40ea-bf57-954ab74551d9",
            datum_zakazivanja: "21/12/2023",
          },
        },
        Pregled: {
          type: Object,
          properties: {
            PacijentId: {
              type: String,
              description: "IdPacijenta za koji dolazi na pregled",
            },
            DoktorId: {
              type: String,
              description: "idDoktora koja vrsi pregled",
            },
            DijagnozaId: {
              type: String,
              description: "idDijagnoze koju doktor propisuje na pregledu",
            },
          },
          example: {
            PacijentId: "74466e80-2427-44e9-8f7c-c0ccbe713156",
            DoktorId: "cb8ff8d2-8d4b-40ea-bf57-954ab74551d9",
            DijagnozaId: "dd8ff8d2-8d4b-40ea-bf57-954ab74551d9",
            datum_zakazivanja: "21/12/2023",
          },
        },
        Dijagnoza: {
          type: Object,
          properties: {
            naziv_dijagnoze: {
              type: String,
              description: "Naziv dijagnoze",
            },
          },
          example: {
            naziv_dijagnoze: "Hronicni gastritis. Koristiti prije svakog obroka pantoprazol ili po potrebi!",
          },
        },
      },
    },
  },
  apis: ["./src/routes/*.ts"],
};
