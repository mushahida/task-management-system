export interface Task{
    id: number;
    title: string;
    description?: string;
    completed: boolean;
    priority: string;
    dueDate?: string;
    createdAt: string;
    updatedAt: string;
    userId: number;
}

export interface CreateTaskRequest{
    title: string;
    description?: string;
    priority?: string;
    dueDate?: string;
}

export interface UpdateTaskRequest{
    title?: string;
    description?: string;
    completed?: boolean;
    priority?: string;
    dueDate?: string;
}