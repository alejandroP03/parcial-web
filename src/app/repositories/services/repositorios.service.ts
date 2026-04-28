import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable, shareReplay } from 'rxjs';
import { Repositorio, RepositorioParams } from '../models/repositorio';

@Injectable({ providedIn: 'root' })
export class RepositoriosService {
  private readonly http = inject(HttpClient);

  private readonly repositoriesUrl =
    'https://gist.githubusercontent.com/caev03/628509e0b3fe41dd44f6a2ab09d81ef9/raw/f847eafbecca47287ff0faec4de1329b874f5711/repositories.json';

  private readonly repos$: Observable<readonly Repositorio[]> = this.http
    .get<readonly RepositorioParams[]>(this.repositoriesUrl)
    .pipe(
      map((dtos) => dtos.map((dto) => new Repositorio({ ...dto }))),
      shareReplay({ bufferSize: 1, refCount: true }),
    );

  getRepositories(): Observable<readonly Repositorio[]> {
    return this.repos$;
  }
}
