import { NotificationPreference, User } from "../Models/User";
import { UserService } from "../Services/UserService";

export class UserController {
  constructor(private readonly userService: UserService) {}

  public register(input: {
    name: string;
    email: string;
    phone: string;
    notificationPreference: NotificationPreference;
  }): User {
    return this.userService.registerUser(input);
  }
}
