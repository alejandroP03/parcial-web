import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { RepositoriesListComponent } from './components/repositories-list/repositories-list.component';
import { RepositoryDetailComponent } from './components/repository-detail/repository-detail.component';

const routes: Routes = [
  {
    path: '',
    component: RepositoriesListComponent,
  },
  {
    path: ':id',
    component: RepositoryDetailComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RepositoriesRoutingModule {}
