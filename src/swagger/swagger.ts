import { Express, Request, Response } from "express";
import swaggerJsDoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";
import { version } from "../../package.json";

const options: swaggerJsDoc.Options = {
  definition: {
    openApi: "3.0.0",
    info: {
      title: "REST API Docs",
      version,
    },
    components: {
      securitySchemas: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
      security: [
        {
          bearerAuth: [],
        },
      ],
    },
  },
  apis: ["./src/routes/sestra.ts"],
};

const swaggerSpec = swaggerJsDoc(options);

function swaggerDocs(app: Express, port: string | number) {
  /* Swagger Page */
  app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

  /* Docs in JSON format */
  app.get("docs.json", (req: Request, res: Response) => {
    res.setHeader("Content-Type", "application-json");
    res.send(swaggerSpec);
  });
}

export default swaggerDocs;
