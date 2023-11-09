import { GraphQLError } from "graphql";

/* TypeDefs */
import { dijagnozaResolvers } from "./dijagnoza";

export default [dijagnozaResolvers];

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
