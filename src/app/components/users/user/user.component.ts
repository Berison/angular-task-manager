import {
  ChangeDetectionStrategy,
  Component,
  Input,
  output,
} from '@angular/core';
import { User } from '../../../shared/models/user.interface';

@Component({
  selector: 'tm-user',
  imports: [],
  templateUrl: './user.component.html',
  styleUrl: './user.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserComponent {
  @Input() user!: User;
  clicked = output<string>();

  emailChanged(newEmail: string): void {
    this.clicked.emit(newEmail);
  }
}
