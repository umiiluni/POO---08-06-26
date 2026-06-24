export type NotificationPreference = "email" | "sms" | "push";

export class User {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly email: string,
    public readonly phone: string,
    public readonly notificationPreference: NotificationPreference,
    public hasPremiumAccess: boolean = false,
  ) {}
}
