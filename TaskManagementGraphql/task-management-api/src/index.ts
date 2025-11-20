import "reflect-metadata";
import { ApolloServer } from "apollo-server";
import { buildSchema } from "type-graphql";
import { ProjectResolver } from "./resolvers/ProjectResolver.js";
import { TaskResolver } from "./resolvers/TaskResolver.js";
import { UserResolver } from "./resolvers/UserResolver.js";
import { DateTime } from "./scalars/DateTime.js";

async function bootstrap() {
  const schema = await buildSchema({
    resolvers: [ProjectResolver, TaskResolver, UserResolver],
    scalarsMap: [{ type: Date, scalar: DateTime }],
  });

  const server = new ApolloServer({ schema });

  const { url } = await server.listen(4000);
  console.log(`Server listening at ${url}`);
}

bootstrap();
