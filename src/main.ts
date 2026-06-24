import { UserController } from "./Controllers/UserController";
import { SubscriptionController } from "./Controllers/SubscriptionController";
import { ConsoleView } from "./Views/ConsoleView";
import { InMemorySubscriptionRepository } from "./Repositories/InMemorySubscriptionRepository";
import { InMemoryUserRepository } from "./Repositories/InMemoryUserRepository";
import { UserService } from "./Services/UserService";
import { SubscriptionService } from "./Services/SubscriptionService";
import { PaymentService } from "./Services/PaymentService";
import { InvoiceService } from "./Services/InvoiceService";
import { CardPaymentProcessor } from "./Services/CardPaymentProcessor";
import {
  AccessControlObserver,
  EmailNotificationObserver,
  MetricsServiceObserver,
} from "./Observers/PaymentObservers";
import { MetricsService } from "./Services/MetricsService";
import { AccessControlService } from "./Services/AccessControlService";

function bootstrap(): void {
  const userRepository = new InMemoryUserRepository();
  const subscriptionRepository = new InMemorySubscriptionRepository();

  const userService = new UserService(userRepository);
  const subscriptionService = new SubscriptionService(userRepository, subscriptionRepository);
  const invoiceService = new InvoiceService();
  const metricsService = new MetricsService();
  const accessControlService = new AccessControlService(userRepository);
  const paymentProcessor = new CardPaymentProcessor();
  const paymentService = new PaymentService(
    userRepository,
    subscriptionRepository,
    paymentProcessor,
    invoiceService,
  );

  paymentService.attach(new EmailNotificationObserver());
  paymentService.attach(new MetricsServiceObserver(metricsService));
  paymentService.attach(new AccessControlObserver(accessControlService));

  const userController = new UserController(userService);
  const subscriptionController = new SubscriptionController(subscriptionService, paymentService);
  const view = new ConsoleView();

  view.renderHeader("Registro e inicio");
  const user = userController.register({
    name: "Alicia Torres",
    email: "alicia@example.com",
    phone: "+5491100000000",
    notificationPreference: "email",
  });
  view.renderUser(user);

  view.renderHeader("Suscripcion a un plan");
  const subscription = subscriptionController.subscribe(user.id, "premium");
  view.renderSubscription(subscription);

  view.renderHeader("Procesamiento de pago");
  const paymentResult = subscriptionController.pay(subscription.id);
  view.renderInvoice(paymentResult.invoice);
  view.renderAccess(userService.getUserById(user.id));
}

bootstrap();
