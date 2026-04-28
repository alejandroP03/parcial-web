import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Usuario } from '../../models/usuario';

@Component({
  selector: 'app-user-detail',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './user-detail.component.html'
})
export class UserDetailComponent {
  readonly user = input<Usuario | null>(null);
}
