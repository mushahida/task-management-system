import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsString, IsNotEmpty, IsOptional, IsBoolean, IsDateString } from "class-validator";

export class CreateTaskDto {
    @ApiProperty({ example: 'Complete project documentation', description: 'Task title' })
    @IsString()
    @IsNotEmpty()
    title: string;

    @ApiPropertyOptional({ example: 'Write comprehensive API documentation for all endpoints', description: 'Task description' })
    @IsString()
    @IsOptional()
    description?: string;

    @ApiPropertyOptional({ example: 'high', description: 'Task priority (low, medium, high)', default: 'medium' })
    @IsString()
    @IsOptional()
    priority?: string;

    @ApiPropertyOptional({ example: '2024-12-31T23:59:59.000Z', description: 'Task due date in ISO format' })
    @IsDateString()
    @IsOptional()
    dueDate?: string;
}

export class UpdateTaskDto {
    @ApiPropertyOptional({ example: 'Updated task title', description: 'Task title' })
    @IsString()
    @IsOptional()
    title?: string;

    @ApiPropertyOptional({ example: 'Updated task description', description: 'Task description' })
    @IsString()
    @IsOptional()
    description?: string;

    @ApiPropertyOptional({ example: true, description: 'Task completion status' })
    @IsBoolean()
    @IsOptional()
    completed?: boolean;

    @ApiPropertyOptional({ example: 'low', description: 'Task priority (low, medium, high)' })
    @IsString()
    @IsOptional()
    priority?: string;

    @ApiPropertyOptional({ example: '2024-12-31T23:59:59.000Z', description: 'Task due date in ISO format' })
    @IsDateString()
    @IsOptional()
    dueDate?: string;
}