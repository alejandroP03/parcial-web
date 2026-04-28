import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { UserDetailComponent } from './components/user-detail/user-detail.component';
import { UsersListComponent } from './components/users-list/users-list.component';
import { UsersPageComponent } from './components/users-page/users-page.component';
import { UsersRoutingModule } from './users-routing.module';

@NgModule({
  declarations: [UsersPageComponent, UsersListComponent, UserDetailComponent],
  imports: [CommonModule, UsersRoutingModule],
})
export class UsersModule {}
