import { GraphQLError } from "graphql";

/* TypeDefs */
import { dijagnozaResolvers } from "./dijagnoza";
import { doktorResolvers } from "./doktor";
import { pacijentResolvers } from "./pacijent";
import { pregledResolvers } from "./pregled";
import { sestraResolvers } from "./sestra";
import { zakazivanjeResolvers } from "./zakazivanje";

export default [
  dijagnozaResolvers,
  doktorResolvers,
  pacijentResolvers,
  pregledResolvers,
  sestraResolvers,
  zakazivanjeResolvers,
];

export function notFoundError(message: any) {
  return new GraphQLError(message, {
    extensions: { code: "NOT_FOUND" },
  });
}

export function unauthorizedError(message: any) {
  return new GraphQLError(message, {
    extensions: { code: "UNAUTHORIZED" },
  });
}
