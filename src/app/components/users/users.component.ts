import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { UsersService } from '../../shared/services/users.service';
import { Observable } from 'rxjs';
import { User } from '../../shared/models/user.interface';
import { UserComponent } from './user/user.component';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'tm-users',
  imports: [UserComponent, CommonModule],
  templateUrl: './users.component.html',
  styleUrl: './users.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UsersComponent {
  private readonly usersService = inject(UsersService);
  private readonly router = inject(Router);

  get usersList$(): Observable<User[]> {
    return this.usersService.getUsers();
  }

  userChanged(newUserEmail: string) {
    this.router.navigate(['/tasks'], {
      queryParams: { email: newUserEmail },
    });
  }
}
