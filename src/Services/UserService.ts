import { randomUUID } from "crypto";
import { IUserRepository } from "../Repositories/IUserRepository";
import { NotificationPreference, User } from "../Models/User";

export class UserService {
  constructor(private readonly userRepository: IUserRepository) {}

  public registerUser(input: {
    name: string;
    email: string;
    phone: string;
    notificationPreference: NotificationPreference;
  }): User {
    const user = new User(
      randomUUID(),
      input.name,
      input.email,
      input.phone,
      input.notificationPreference,
    );

    return this.userRepository.create(user);
  }

  public getUserById(userId: string): User {
    const user = this.userRepository.findById(userId);

    if (!user) {
      throw new Error(`Usuario no encontrado: ${userId}`);
    }

    return user;
  }
}
