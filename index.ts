import { ApolloServer } from "apollo-server";
import { readFileSync } from "fs";
import resolvers from "./src/graphql/resolvers";

/* Models */
import db from "./src/models";

async function startApolloServer() {
  const typeDefs = readFileSync(
    "./src/graphql/typeDefs/schema.graphql",
    "utf8"
  );

  const apolloServer = new ApolloServer({
    typeDefs: typeDefs,
    resolvers: resolvers,
  });

  db.sequelize.sync().then(() => {
    apolloServer.listen().then(({ url }: { url: string }) => {
      console.log("🚀 ~ Server listening at:", url);
    });
  });
}

startApolloServer();
