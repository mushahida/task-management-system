import { PrismaService } from 'src/prisma/prisma.service';
import { CreateTaskDto, UpdateTaskDto } from './dto/task.dto';
export declare class TasksService {
    private prisma;
    constructor(prisma: PrismaService);
    create(userId: number, dto: CreateTaskDto): Promise<{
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
    findAll(userId: number, completed?: boolean): Promise<{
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
    findOne(userId: number, id: number): Promise<{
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
    update(userId: number, id: number, dto: UpdateTaskDto): Promise<{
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
    remove(userId: number, id: number): Promise<{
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
