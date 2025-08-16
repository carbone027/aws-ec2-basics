import { Injectable, NotFoundException } from '@nestjs/common';
import { Task } from './task.interface';

@Injectable()
export class TasksService {
  private tasks: Task[] = [];
  private nextId = 1;

  getAll(): Task[] {
    return this.tasks;
  }

  create(title: string): Task {
    const task: Task = { id: this.nextId++, title };
    this.tasks.push(task);
    return task;
  }

  delete(id: number): void {
    const index = this.tasks.findIndex((task) => task.id === id);
    if (index === -1) {
      throw new NotFoundException(`Task with id ${id} not found`);
    }
    this.tasks.splice(index, 1);
  }
}
