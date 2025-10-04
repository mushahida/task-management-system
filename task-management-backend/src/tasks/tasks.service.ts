import { Injectable, ForbiddenException,NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateTaskDto, UpdateTaskDto } from './dto/task.dto';

@Injectable()
export class TasksService {
    constructor(private prisma: PrismaService) {}

    async create(userId: number, dto: CreateTaskDto){
        try {
            console.log('Creating task for user:', userId);
            console.log('Task data:', dto);
            
            const taskData: any = {
                title: dto.title,
                description: dto.description,
                priority: dto.priority || 'medium',
                userId,
            };

            if (dto.dueDate) {
                taskData.dueDate = new Date(dto.dueDate);
            }
            
            const result = await this.prisma.task.create({
                data: taskData,
            });
            
            console.log('Task created successfully:', result);
            return result;
        } catch (error) {
            console.error('Error creating task:', error);
            throw error;
        }
    }

    async findAll(userId: number, completed?: boolean){
        const where: any = {userId};

        if(completed !== undefined){
            where.completed = completed;
        }

        return this.prisma.task.findMany({
            where,
            orderBy: {createdAt: 'desc'},
        });
    }

    async findOne(userId: number, id: number){
        const task = await  this.prisma.task.findUnique({
            where: {id},
        });

        if(!task){
            throw new NotFoundException('Task not found');  
        }

        if(task.userId !== userId){
            throw new ForbiddenException('Access to resource denied');
        }
        return task;
    }

    async update(userId: number, id:number, dto: UpdateTaskDto){
        await this.findOne(userId,id);

        const updateData: any = { ...dto };
        
        if (dto.dueDate) {
            updateData.dueDate = new Date(dto.dueDate);
        }

        return this.prisma.task.update({
            where: {id},
            data: updateData,
        });
    }

    async remove(userId: number, id: number){
        await this.findOne(userId,id);

        return this.prisma.task.delete({
            where: {id},
        });
    }
}

    