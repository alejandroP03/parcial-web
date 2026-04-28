import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';

import { RepositoriosService } from '../../services/repositorios.service';

@Component({
  selector: 'app-repositories-list',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './repositories-list.component.html'
})
export class RepositoriesListComponent {
  private readonly reposService = inject(RepositoriosService);

  readonly repositories = toSignal(this.reposService.getRepositories(), {
    initialValue: [],
  });

  readonly repositoriesCount = computed(() => this.repositories().length);

  readonly topLanguages = computed(() => {
    const counts = new Map<string, number>();
    for (const repo of this.repositories()) {
      counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
    }

    return [...counts.entries()]
      .map(([language, count]) => ({ language, count }))
      .sort((a, b) => b.count - a.count || a.language.localeCompare(b.language))
      .slice(0, 5);
  });
}
