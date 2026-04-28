export type RepositorioParams = {
  id: number;
  name: string;
  description: string;
  language: string;
  stars: number;
  createdAt: string;
  ownerId: number;
};

export class Repositorio {
  readonly id: number;
  readonly name: string;
  readonly description: string;
  readonly language: string;
  readonly stars: number;
  readonly createdAt: string;
  readonly ownerId: number;

  constructor(params: RepositorioParams) {
    this.id = params.id;
    this.name = params.name;
    this.description = params.description;
    this.language = params.language;
    this.stars = params.stars;
    this.createdAt = params.createdAt;
    this.ownerId = params.ownerId;
  }
}
