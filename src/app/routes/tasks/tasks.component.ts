import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { UsersService } from '../../shared/services/users.service';
import { distinctUntilChanged, filter, map, switchMap, tap } from 'rxjs';
import { TasksService } from '../../shared/services/tasks.service';
import { Task } from '../../shared/models/tasks.interface';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'ts-tasks',
  imports: [],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TasksComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly usersService = inject(UsersService);
  private readonly tasksService = inject(TasksService);
  private readonly destroyRef = inject(DestroyRef);

  tasks = signal<Task[]>([]);

  ngOnInit(): void {
    this.route.queryParamMap
      .pipe(
        map((params) => params.get('email')),
        filter((email): email is string => !!email),
        distinctUntilChanged(),
        filter((email) => this.usersService.isUserExist(email)),
        switchMap((email) => this.usersService.getUserByEmail(email)),
        filter((user) => user !== undefined),
        switchMap((user) => this.tasksService.getTaskByUserId(user.id)),
        map((tasks) => {
          const active = (tasks ?? []).filter((t) => !t.completed);
          const done = (tasks ?? []).filter((t) => t.completed);
          return [...active, ...done];
        }),
        tap((tasks) => this.tasks.set(tasks)),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe();
  }

  completeTask(id: number) {
    this.tasksService.completeTask(id);
  }
}
