import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';

import { RepositoriesListComponent } from './components/repositories-list/repositories-list.component';
import { RepositoryDetailComponent } from './components/repository-detail/repository-detail.component';
import { RepositoriesRoutingModule } from './repositories-routing.module';

@NgModule({
  declarations: [RepositoriesListComponent, RepositoryDetailComponent],
  imports: [CommonModule, RouterModule, RepositoriesRoutingModule],
})
export class RepositoriesModule {}
