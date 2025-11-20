export interface User {
    id: string;
    name: string;
    email: string;
  }
  
  export interface Task {
    id: string;
    title: string;
    status: "TODO" | "IN_PROGRESS" | "COMPLETED";
    dueDate?: string;
    assignedTo?: User;
  }
  
  export interface TaskStats {
    total: number;
    completed: number;
    pending: number;
    overdue: number;
  }
  
  export interface Project {
    id: string;
    name: string;
    description?: string;
    owner: User;
    tasks: Task[];
    taskStats: TaskStats;
  }
  