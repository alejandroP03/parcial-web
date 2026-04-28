export type UsuarioRole = 'admin' | 'developer' | 'designer';

export type UsuarioParams = {
  id: number;
  username: string;
  name: string;
  email: string;
  avatarUrl: string;
  role: UsuarioRole;
  location: string;
  repoIds: number[];
};

export class Usuario {
  readonly id: number;
  readonly username: string;
  readonly name: string;
  readonly email: string;
  readonly avatarUrl: string;
  readonly role: UsuarioRole;
  readonly location: string;
  readonly repoIds: readonly number[];

  constructor(params: UsuarioParams) {
    this.id = params.id;
    this.username = params.username;
    this.name = params.name;
    this.email = params.email;
    this.avatarUrl = params.avatarUrl;
    this.role = params.role;
    this.location = params.location;
    this.repoIds = params.repoIds;
  }
}
