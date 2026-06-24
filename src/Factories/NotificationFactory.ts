import { INotifier } from "../Interfaces/INotifier";
import { NotificationPreference } from "../Models/User";

class EmailNotifier implements INotifier {
  public send(recipient: string, message: string): void {
    console.log(`[Email] Destinatario: ${recipient} | Mensaje: ${message}`);
  }
}

class SmsNotifier implements INotifier {
  public send(recipient: string, message: string): void {
    console.log(`[SMS] Destinatario: ${recipient} | Mensaje: ${message}`);
  }
}

class PushNotifier implements INotifier {
  public send(recipient: string, message: string): void {
    console.log(`[Push] Destinatario: ${recipient} | Mensaje: ${message}`);
  }
}

export abstract class NotificationFactory {
  public static createNotifier(preference: NotificationPreference): INotifier {
    switch (preference) {
      case "email":
        return new EmailNotifier();
      case "sms":
        return new SmsNotifier();
      case "push":
        return new PushNotifier();
      default:
        throw new Error(`Canal de notificacion no soportado: ${String(preference)}`);
    }
  }
}
