import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { map, timer } from 'rxjs';

@Component({
  selector: 'tm-header',
  imports: [CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  timer$ = timer(0, 1000).pipe(map(() => new Date().toLocaleTimeString()));
}
