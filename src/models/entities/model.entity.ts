export class Model {
  public readonly id: string;
  public readonly name: string;
  public readonly createdAt: number;
  public readonly updatedAt: number;

  constructor(id: string, name: string, createdAt: number, updatedAt: number) {
    this.id = id;
    this.name = name;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }
}
