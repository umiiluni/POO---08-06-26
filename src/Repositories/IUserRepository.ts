import { User } from "../Models/User";

export interface IUserRepository {
  create(user: User): User;
  findById(id: string): User | undefined;
  findAll(): User[];
  update(user: User): User;
}
