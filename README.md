# Sistema de Gestion de Suscripciones y Facturacion Premium

Backend de consola en TypeScript que demuestra una arquitectura limpia, desacoplada y escalable aplicando SOLID, MVC, Singleton, Factory Method, Repository y Observer.

## Patrones implementados

- **Singleton**: `DatabaseConnection` mantiene una unica instancia del almacenamiento en memoria.
- **Factory Method**: `NotificationFactory` crea notificadores `email`, `sms` o `push` y `PlanFactory` crea los planes disponibles.
- **Repository Pattern**: `IUserRepository` e `ISubscriptionRepository` abstraen el acceso a datos.
- **Observer**: `PaymentService` notifica a `EmailNotificationObserver`, `MetricsServiceObserver` y `AccessControlObserver` tras un pago exitoso.
- **MVC**: `Controllers` coordinan los casos de uso, `Models` representan entidades y `ConsoleView` actua como vista.

## Principios SOLID cubiertos

- **SRP**: controladores, servicios, repositorios, modelos y observadores tienen responsabilidades separadas.
- **OCP**: se pueden agregar nuevos medios de pago o notificadores implementando nuevas clases.
- **LSP**: `FreePlan`, `PremiumPlan` y `EnterprisePlan` extienden `Plan` sin romper el comportamiento.
- **ISP**: las interfaces son especificas (`INotifier`, `IPaymentProcessor`, `IUserRepository`, `ISubscriptionRepository`).
- **DIP**: los servicios dependen de abstracciones inyectadas por constructor.

## Estructura

```text
src/
├── Config/
├── Controllers/
├── Factories/
├── Interfaces/
├── Models/
├── Observers/
├── Repositories/
├── Services/
├── Views/
└── main.ts
```

## Flujo demostrado

1. Registro de usuario.
2. Alta de suscripcion a plan premium mediante factory.
3. Procesamiento de pago.
4. Generacion de factura.
5. Envio de notificacion.
6. Actualizacion de metricas.
7. Activacion de acceso premium.

## Ejecucion local

```bash
npm install
npm run build
npm start
```

Modo desarrollo:

```bash
npm run dev
```

## Docker

Construccion de imagen:

```bash
docker build -t subscription-billing-premium .
```

Ejecucion:

```bash
docker run --rm subscription-billing-premium
```

## Documentacion

- Diagrama UML: `docs/uml-class-diagram.md`
- Propuesta de Github Project: `docs/github-project-setup.md`

## Repositorio destino

El repositorio remoto configurado es:

`https://github.com/umiiluni/POO---08-06-26`
