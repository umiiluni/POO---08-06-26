import { IUserRepository } from "../Repositories/IUserRepository";

export class AccessControlService {
  constructor(private readonly userRepository: IUserRepository) {}

  public grantPremiumAccess(userId: string): void {
    const user = this.userRepository.findById(userId);

    if (!user) {
      throw new Error(`No se puede otorgar acceso. Usuario no encontrado: ${userId}`);
    }

    user.hasPremiumAccess = true;
    this.userRepository.update(user);
  }
}
