import { Resolver, Query, Mutation, Arg, FieldResolver, Root, Int } from "type-graphql";
import { PrismaClient } from "@prisma/client";
import { Project, Task, TaskStats, ProjectInput } from "../types.js";

const prisma = new PrismaClient();

@Resolver(of => Project)
export class ProjectResolver {
  @Query(() => [Project])
  async projects(
    @Arg("skip", () => Int, { defaultValue: 0 }) skip: number,
    @Arg("take", () => Int, { defaultValue: 10 }) take: number
  ) {
    return prisma.project.findMany({
      skip,
      take,
      include: { owner: true, tasks: true },
    });
  }

  @Query(() => Project, { nullable: true })
  async project(@Arg("id") id: string) {
    return prisma.project.findUnique({
      where: { id },
      include: { owner: true, tasks: true },
    });
  }

  @Mutation(() => Project)
  async createProject(@Arg("data") data: ProjectInput) {
    return prisma.project.create({
      data: {
        name: data.name,
        description: data.description,
        ownerId: data.ownerId,
      },
    });
  }

  @FieldResolver(() => TaskStats)
  async taskStats(@Root() project: Project) {
    const tasks = await prisma.task.findMany({ where: { projectId: project.id } });
    const total = tasks.length;
    const completed = tasks.filter(t => t.status === "COMPLETED").length;
    const pending = tasks.filter(t => t.status === "TODO").length;
    const inProgress = tasks.filter(t => t.status === "IN_PROGRESS").length;
    const overdue = tasks.filter(t => t.dueDate && t.dueDate < new Date() && t.status !== "COMPLETED").length;

    return { total, completed, pending, inProgress, overdue };
  }
}
