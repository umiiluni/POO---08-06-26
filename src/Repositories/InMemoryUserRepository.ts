import { DatabaseConnection } from "../Config/DatabaseConnection";
import { User } from "../Models/User";
import { IUserRepository } from "./IUserRepository";

export class InMemoryUserRepository implements IUserRepository {
  private readonly users = DatabaseConnection.getInstance().getUsers();

  public create(user: User): User {
    this.users.set(user.id, user);
    return user;
  }

  public findById(id: string): User | undefined {
    return this.users.get(id);
  }

  public findAll(): User[] {
    return [...this.users.values()];
  }

  public update(user: User): User {
    this.users.set(user.id, user);
    return user;
  }
}
