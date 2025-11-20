import { Resolver, Mutation, Arg } from "type-graphql";
import { PrismaClient } from "@prisma/client";
import { Task, TaskStatus } from "../types.js";

const prisma = new PrismaClient();

@Resolver(of => Task)
export class TaskResolver {
  @Mutation(() => Task)
  async updateTaskStatus(
    @Arg("taskId") taskId: string,
    @Arg("status", type => TaskStatus) status: TaskStatus
  ) {
    return prisma.task.update({
      where: { id: taskId },
      data: { status },
    });
  }
}
