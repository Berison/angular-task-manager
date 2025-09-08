import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Task } from '../models/tasks.interface';

@Injectable({ providedIn: 'root' })
export class TasksService {
  private static readonly INITIAL_TASKS: Task[] = [
    {
      id: 1,
      userId: 1,
      completed: false,
      info: { message: 'Need to do task', title: 'Task 1' },
    },
    {
      id: 2,
      userId: 1,
      completed: false,
      info: { message: 'Need to do task', title: 'Task 2' },
    },
    {
      id: 3,
      userId: 2,
      completed: false,
      info: { message: 'Need to do task', title: 'Task 1' },
    },
    {
      id: 4,
      userId: 3,
      completed: false,
      info: { message: 'Need to do task', title: 'Task 1' },
    },
    {
      id: 5,
      userId: 3,
      completed: false,
      info: { message: 'Need to do task', title: 'Task 2' },
    },
    {
      id: 6,
      userId: 3,
      completed: false,
      info: { message: 'Need to do task', title: 'Task 3' },
    },
  ];

  private readonly tasksSubject = new BehaviorSubject<Task[]>(
    TasksService.INITIAL_TASKS
  );

  readonly tasks$: Observable<Task[]> = this.tasksSubject.asObservable();

  getAllTasks(): Observable<Task[]> {
    return this.tasks$;
  }

  getTaskByUserId(userId: number): Observable<Task[]> {
    return this.tasks$.pipe(
      map((tasks) => tasks.filter((t) => t.userId === userId))
    );
  }

  completeTask(id: number): void {
    const next = this.tasksSubject
      .getValue()
      .map((t) => (t.id === id ? { ...t, completed: true } : t));
    this.tasksSubject.next(next);
  }
}
