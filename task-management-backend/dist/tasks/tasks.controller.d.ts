import { TasksService } from './tasks.service';
import { CreateTaskDto, UpdateTaskDto } from './dto/task.dto';
export declare class TasksController {
    private readonly taskService;
    constructor(taskService: TasksService);
    create(req: any, dto: CreateTaskDto): Promise<{
        description: string | null;
        title: string;
        createdAt: Date;
        updatedAt: Date;
        id: number;
        priority: string;
        dueDate: Date | null;
        completed: boolean;
        userId: number;
    }>;
    findAll(req: any, completed?: string): Promise<{
        description: string | null;
        title: string;
        createdAt: Date;
        updatedAt: Date;
        id: number;
        priority: string;
        dueDate: Date | null;
        completed: boolean;
        userId: number;
    }[]>;
    findOne(req: any, id: string): Promise<{
        description: string | null;
        title: string;
        createdAt: Date;
        updatedAt: Date;
        id: number;
        priority: string;
        dueDate: Date | null;
        completed: boolean;
        userId: number;
    }>;
    update(req: any, id: string, dto: UpdateTaskDto): Promise<{
        description: string | null;
        title: string;
        createdAt: Date;
        updatedAt: Date;
        id: number;
        priority: string;
        dueDate: Date | null;
        completed: boolean;
        userId: number;
    }>;
    remove(req: any, id: string): Promise<{
        description: string | null;
        title: string;
        createdAt: Date;
        updatedAt: Date;
        id: number;
        priority: string;
        dueDate: Date | null;
        completed: boolean;
        userId: number;
    }>;
}
