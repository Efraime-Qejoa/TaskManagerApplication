import { Resolver, Query, FieldResolver, Root } from "type-graphql";
import { PrismaClient } from "@prisma/client/index.js";
import { User, Project } from "../types.js";

const prisma = new PrismaClient();

@Resolver(of => User)
export class UserResolver {
  @Query(() => [User])
  async users() {
    return prisma.user.findMany();
  }

  @FieldResolver(() => [Project])
  async projects(@Root() user: User) {
    return prisma.project.findMany({ where: { ownerId: user.id } });
  }
}
