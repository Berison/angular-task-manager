import { inject, Injectable } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivate,
  Router,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router';
import { UsersService } from '../../shared/services/users.service';

@Injectable({ providedIn: 'root' })
export class EmailGuard implements CanActivate {
  private readonly router = inject(Router);
  private readonly userService = inject(UsersService);

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): boolean | UrlTree {
    const email = route.queryParamMap.get('email');

    if (!email) {
      return this.router.createUrlTree([state.url.split('?')[0]], {
        queryParams: { email: this.userService.defaultUser.email },
      });
    }

    return true;
  }
}
