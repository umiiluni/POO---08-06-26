# Diagrama de Clases UML

```mermaid
classDiagram
    class DatabaseConnection {
      -instance: DatabaseConnection
      -users: Map~string, User~
      -subscriptions: Map~string, Subscription~
      -invoices: Map~string, Invoice~
      +getInstance() DatabaseConnection
    }

    class UserController
    class SubscriptionController
    class ConsoleView

    class UserService
    class SubscriptionService
    class PaymentService {
      -observers: IPaymentObserver[]
      +attach(observer)
      +detach(observer)
      +processPayment(subscriptionId)
    }
    class InvoiceService
    class MetricsService
    class AccessControlService
    class CardPaymentProcessor

    class IUserRepository
    class ISubscriptionRepository
    class InMemoryUserRepository
    class InMemorySubscriptionRepository

    class PlanFactory
    class NotificationFactory
    class Plan
    class FreePlan
    class PremiumPlan
    class EnterprisePlan

    class IPaymentObserver
    class EmailNotificationObserver
    class MetricsServiceObserver
    class AccessControlObserver

    class User
    class Subscription
    class Invoice

    UserController --> UserService
    SubscriptionController --> SubscriptionService
    SubscriptionController --> PaymentService
    ConsoleView ..> User
    ConsoleView ..> Subscription
    ConsoleView ..> Invoice

    UserService --> IUserRepository
    SubscriptionService --> IUserRepository
    SubscriptionService --> ISubscriptionRepository
    PaymentService --> IUserRepository
    PaymentService --> ISubscriptionRepository
    PaymentService --> InvoiceService
    PaymentService --> CardPaymentProcessor
    PaymentService --> IPaymentObserver

    InMemoryUserRepository ..|> IUserRepository
    InMemorySubscriptionRepository ..|> ISubscriptionRepository
    InMemoryUserRepository --> DatabaseConnection
    InMemorySubscriptionRepository --> DatabaseConnection
    InvoiceService --> DatabaseConnection

    PlanFactory --> Plan
    NotificationFactory --> User
    Plan <|-- FreePlan
    Plan <|-- PremiumPlan
    Plan <|-- EnterprisePlan

    EmailNotificationObserver ..|> IPaymentObserver
    MetricsServiceObserver ..|> IPaymentObserver
    AccessControlObserver ..|> IPaymentObserver
    MetricsServiceObserver --> MetricsService
    AccessControlObserver --> AccessControlService
```
