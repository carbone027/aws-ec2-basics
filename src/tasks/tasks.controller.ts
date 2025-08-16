import { Controller, Get, Post, Delete, Body, Param, ParseIntPipe } from '@nestjs/common';
import { TasksService } from './tasks.service';
import type { Task } from './task.interface';


@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Get()
  getAll(): Task[] {
    return this.tasksService.getAll();
  }

  @Post()
  create(@Body('title') title: string): Task {
    return this.tasksService.create(title);
  }

  @Delete(':id')
  delete(@Param('id', ParseIntPipe) id: number) {
    this.tasksService.delete(id);
    return { message: `Task ${id} deleted` };
  }
}
