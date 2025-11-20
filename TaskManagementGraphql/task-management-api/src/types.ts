import { ObjectType, Field, ID, InputType, Int, registerEnumType } from "type-graphql";
import { DateTime } from "./scalars/DateTime.js";

export enum TaskStatus {
  TODO = "TODO",
  IN_PROGRESS = "IN_PROGRESS",
  COMPLETED = "COMPLETED",
}
registerEnumType(TaskStatus, { name: "TaskStatus" });

@ObjectType()
export class User {
  @Field(() => ID)
  id: string;

  @Field()
  email: string;

  @Field()
  name: string;

  @Field(() => [Project])
  projects: Project[];
}

@ObjectType()
export class Project {
  @Field(() => ID)
  id: string;

  @Field()
  name: string;

  @Field({ nullable: true })
  description?: string;

  @Field(() => User)
  owner: User;

  @Field(() => [Task])
  tasks: Task[];

  @Field(() => TaskStats)
  taskStats: TaskStats;
}

@ObjectType()
export class Task {
  @Field(() => ID)
  id: string;

  @Field()
  title: string;

  @Field(() => TaskStatus)
  status: TaskStatus;

  @Field(() => Project)
  project: Project;

  @Field(() => User, { nullable: true })
  assignedTo?: User;

  @Field(() => DateTime, { nullable: true })
  dueDate?: Date;
}

@ObjectType()
export class TaskStats {
  @Field(() => Int)
  total: number;

  @Field(() => Int)
  completed: number;

  @Field(() => Int)
  pending: number;

  @Field(() => Int)
  overdue: number;
}

@InputType()
export class ProjectInput {
  @Field()
  name: string;

  @Field({ nullable: true })
  description?: string;

  @Field()
  ownerId: string;
}
