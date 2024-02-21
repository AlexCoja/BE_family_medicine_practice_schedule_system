import { ApolloServer } from "apollo-server-express";
import express from "express";
import { express as middleware } from "graphql-voyager/middleware";
import { ApolloServerPluginDrainHttpServer } from "apollo-server-core";
import http from "http";
import cors from "cors";
import { readFileSync } from "fs";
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

const app = express();
const port = process.env.PORT || 3000;

const httpServer = http.createServer(app);

async function startApolloServer() {
  const typeDefs = readFileSync(
    "./src/graphql/typeDefs/schema.graphql",
    "utf8"
  );

  const apolloServer = new ApolloServer({
    typeDefs,
    resolvers,
    plugins: [ApolloServerPluginDrainHttpServer({ httpServer })],
    context: ({ req }) => ({ token: req.headers.token }),
  });

  await apolloServer.start();

  app.use(
    "/",
    cors(),
    express.json(),
    express.urlencoded({ extended: true }),
    sestraRoutes,
    pacijentRoutes,
    doktorRoutes,
    zakazivanjeRoutes,
    dijagnozaRoutes,
    pregledRoutes,
    //@ts-ignore
    middleware(apolloServer)
  );
  //@ts-ignore
  xapolloServer.applyMiddleware({ app });

  return apolloServer;
}

// Helper to recognize if the database is connected properly //
db.sequelize.sync().then(async () => {
  try {
    await new Promise<void>((resolve) => httpServer.listen({ port }, resolve));
    console.log("🚀 ~ app is running at the port:", port);
    console.log(`GraphQL endpoint: http://localhost:${port}/graphql`);
  } catch (error) {
    console.error("Error starting server:", error);
    process.exit(1);
  }
});

startApolloServer();
