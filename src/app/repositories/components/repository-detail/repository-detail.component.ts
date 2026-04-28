import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map, switchMap } from 'rxjs';

import { RepositoriosService } from '../../services/repositorios.service';

@Component({
  selector: 'app-repository-detail',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './repository-detail.component.html'
})
export class RepositoryDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly reposService = inject(RepositoriosService);

  readonly repository = toSignal(
    this.route.paramMap.pipe(
      map((params) => Number(params.get('id'))),
      switchMap((id) =>
        this.reposService
          .getRepositories()
          .pipe(map((repos) => repos.find((r) => r.id === id) ?? null)),
      ),
    ),
    { initialValue: null },
  );

  readonly repositoryId = toSignal(
    this.route.paramMap.pipe(map((params) => Number(params.get('id')))),
    { initialValue: NaN },
  );
}
