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
              description: "maticni broj sestre",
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
      },
    },
  },
  apis: ["./src/routes/*.ts"],
};
