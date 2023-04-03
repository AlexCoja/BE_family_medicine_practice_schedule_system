import { Express, Request, Response } from "express";
import swaggerUi from "swagger-ui-express";
import swaggerJsDoc from "swagger-jsdoc";
import { options } from "./swagger-options";

const swaggerSpec = swaggerJsDoc(options);

function swaggerDocs(app: Express, port: string | number) {
  /* Swagger Page */
  app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
}

export default swaggerDocs;
