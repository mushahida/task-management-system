export declare class CreateTaskDto {
    title: string;
    description?: string;
    priority?: string;
    dueDate?: string;
}
export declare class UpdateTaskDto {
    title?: string;
    description?: string;
    completed?: boolean;
    priority?: string;
    dueDate?: string;
}
