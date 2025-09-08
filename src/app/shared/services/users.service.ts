import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { User } from '../models/user.interface';

@Injectable({
  providedIn: 'root',
})
export class UsersService {
  private readonly users: User[] = [
    { id: 1, name: 'John Doe', email: 'john@example.com' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
    { id: 3, name: 'Mike Johnson', email: 'mike@example.com' },
  ];

  private _userByDefault = this.users[0];

  getUsers(): Observable<User[]> {
    return of(this.users);
  }

  get defaultUser(): User {
    return this._userByDefault;
  }

  findUser(email: string): User | undefined {
    return this.users.find((user) => user.email === email);
  }

  isUserExist(email: string): boolean {
    return !!this.findUser(email);
  }

  getUserByEmail(email: string): Observable<User | undefined> {
    const foundUser: User | undefined = this.findUser(email);

    return of(foundUser);
  }
}
