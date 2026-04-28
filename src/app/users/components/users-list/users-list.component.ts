import {
    ChangeDetectionStrategy,
    Component,
    input,
    output,
} from '@angular/core';
import { Usuario } from '../../models/usuario';

@Component({
  selector: 'app-users-list',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './users-list.component.html'
})
export class UsersListComponent {
  readonly users = input.required<readonly Usuario[]>();
  readonly selectedUserId = input<number | null>(null);

  readonly userSelected = output<Usuario>();

  select(user: Usuario): void {
    this.userSelected.emit(user);
  }
}
