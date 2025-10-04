import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request, Query, ValidationPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery, ApiParam } from '@nestjs/swagger';
import { TasksService } from './tasks.service';
import { CreateTaskDto, UpdateTaskDto } from './dto/task.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';


@ApiTags('tasks')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('tasks')
export class TasksController {
    constructor(private readonly taskService: TasksService) {}

    @Post()
    @ApiOperation({ summary: 'Create a new task' })
    @ApiResponse({ status: 201, description: 'Task successfully created' })
    @ApiResponse({ status: 400, description: 'Bad request' })
    @ApiResponse({ status: 401, description: 'Unauthorized' })
    create(@Request() req, @Body(ValidationPipe) dto: CreateTaskDto){
        return this.taskService.create(req.user.userId, dto);
    }

    @Get()
    @ApiOperation({ summary: 'Get all tasks for the authenticated user' })
    @ApiQuery({ name: 'completed', required: false, type: Boolean, description: 'Filter tasks by completion status' })
    @ApiResponse({ status: 200, description: 'Tasks retrieved successfully' })
    @ApiResponse({ status: 401, description: 'Unauthorized' })
    findAll(@Request() req, @Query('completed') completed?: string){
        const isCompleted = completed === 'true' ? true : completed === 'false' ? false : undefined;
        return this.taskService.findAll(req.user.userId, isCompleted);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get a specific task by ID' })
    @ApiParam({ name: 'id', type: Number, description: 'Task ID' })
    @ApiResponse({ status: 200, description: 'Task retrieved successfully' })
    @ApiResponse({ status: 404, description: 'Task not found' })
    @ApiResponse({ status: 401, description: 'Unauthorized' })
    findOne(@Request() req, @Param('id') id: string){
        return this.taskService.findOne(req.user.userId, +id);
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Update a task' })
    @ApiParam({ name: 'id', type: Number, description: 'Task ID' })
    @ApiResponse({ status: 200, description: 'Task updated successfully' })
    @ApiResponse({ status: 404, description: 'Task not found' })
    @ApiResponse({ status: 401, description: 'Unauthorized' })
    update(
        @Request() req,
        @Param('id') id: string,
        @Body(ValidationPipe) dto: UpdateTaskDto,
    ){
        return this.taskService.update(req.user.userId, +id, dto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete a task' })
    @ApiParam({ name: 'id', type: Number, description: 'Task ID' })
    @ApiResponse({ status: 200, description: 'Task deleted successfully' })
    @ApiResponse({ status: 404, description: 'Task not found' })
    @ApiResponse({ status: 401, description: 'Unauthorized' })
    remove(
        @Request() req, 
        @Param('id') id: string,
    ){
        return this.taskService.remove(req.user.userId, +id);
    }
}
