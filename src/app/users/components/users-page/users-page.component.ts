import {
    ChangeDetectionStrategy,
    Component,
    computed,
    effect,
    inject,
    signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Usuario } from '../../models/usuario';
import { UsuariosService } from '../../services/usuarios.service';

@Component({
  selector: 'app-users-page',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './users-page.component.html'
})
export class UsersPageComponent {
  private readonly usersService = inject(UsuariosService);

  readonly users = toSignal(this.usersService.getUsers(), { initialValue: [] });

  readonly selectedUserId = signal<number | null>(null);

  readonly selectedUser = computed<Usuario | null>(() => {
    const id = this.selectedUserId();
    if (id === null) return null;
    return this.users().find((u) => u.id === id) ?? null;
  });

  constructor() {
    effect(() => {
      const users = this.users();
      if (users.length === 0) return;

      const currentId = this.selectedUserId();
      if (currentId === null) {
        this.selectedUserId.set(users[0]!.id);
      }
    });
  }

  onUserSelected(user: Usuario): void {
    this.selectedUserId.set(user.id);
  }
}
