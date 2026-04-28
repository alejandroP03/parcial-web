import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable, shareReplay } from 'rxjs';
import { Usuario, UsuarioParams } from '../models/usuario';

@Injectable({ providedIn: 'root' })
export class UsuariosService {
  private readonly http = inject(HttpClient);

  private readonly usersUrl =
    'https://gist.githubusercontent.com/caev03/628509e0b3fe41dd44f6a2ab09d81ef9/raw/f847eafbecca47287ff0faec4de1329b874f5711/users.json';

  private readonly users$: Observable<readonly Usuario[]> = this.http
    .get<readonly UsuarioParams[]>(this.usersUrl)
    .pipe(
      map((dtos) => dtos.map((dto) => new Usuario({ ...dto }))),
      shareReplay({ bufferSize: 1, refCount: true }),
    );

  getUsers(): Observable<readonly Usuario[]> {
    return this.users$;
  }
}
