import { ApolloServer } from "@apollo/server";
import express from "express";
import { json, urlencoded } from "body-parser";
import cors from "cors";
import { readFile } from "node:fs/promises";
import resolvers from "./src/graphql/resolvers";

/* Models */
import db from "./src/models";

/* Routes */
import sestraRoutes from "./src/routes/sestra";
import pacijentRoutes from "./src/routes/pacijent";
import doktorRoutes from "./src/routes/doktor";
import zakazivanjeRoutes from "./src/routes/zakazivanje";
import dijagnozaRoutes from "./src/routes/dijagnoza";
import pregledRoutes from "./src/routes/pregled";

/* Swagger */
import swaggerDocs from "./src/swagger/swagger";

const app = express();
const port = process.env.PORT || 3000;

const typeDefs = await readFile(
  "./src/graphql/typeDefs/schema.graphql",
  "utf8"
);
const apolloServer = new ApolloServer({ typeDefs, resolvers });
await apolloServer.start();

app.use(json());
app.use(cors());
app.use(urlencoded({ extended: true }));
app.use("/sestra", sestraRoutes);
app.use("/pacijent", pacijentRoutes);
app.use("/doktor", doktorRoutes);
app.use("/zakazivanje", zakazivanjeRoutes);
app.use("/dijagnoza", dijagnozaRoutes);
app.use("/pregled", pregledRoutes);

app.use(
  (
    err: Error,
    req: express.Request,
    res: express.Response,
    next: express.NextFunction
  ) => {
    res.status(500).json({ message: err.message });
  }
);

// Helper to reconize is db connected properly //
db.sequelize.sync().then(() => {
  app.listen(port, () => {
    swaggerDocs(app, port);
    console.log("🚀 ~ app is runing at the port:", port);
    console.log("🚀 ~ swagger is running on:", `http://localhost:${port}/docs`);
    console.log(`GraphQL endpoint: http://localhost:${port}/graphql`);
  });
});
