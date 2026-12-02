# 🛒 ShopEase: E-commerce Microservices Application

A full-stack e-commerce application built with a **microservices architecture**. The backend uses **Java 21 + Spring Boot**, with **Spring Cloud** for service discovery and an API gateway. The services talk to each other through **Apache Kafka** and store data in **PostgreSQL**. There are two **React** frontends: a customer shop and an admin dashboard.

---

## ✨ Features

**Customer shop**
- Browse products by category, search, sort and paginate
- Product details with an image gallery, discounts and related products
- Cart and wishlist
- Secure checkout with **Stripe**
- Order history with order status
- Register, log in (JWT), and reset a forgotten password with an email OTP

**Admin dashboard**
- Overview of products, users and categories
- Add, edit and delete products (with up to 5 images)
- Manage users

**Backend**
- Service discovery with **Eureka**
- A single entry point through **Spring Cloud Gateway**
- Event-driven communication with **Kafka** (for example, order, payment and notification events)
- Email notifications
- API documentation with **Swagger / OpenAPI**
- A database per service (PostgreSQL)
- Everything containerised with **Docker Compose**

---

## 🏗️ Architecture

```
                    ┌──────────────────┐   ┌──────────────────┐
                    │  Customer Shop   │   │ Admin Dashboard  │
                    │  React  :3000    │   │  React  :3001    │
                    └────────┬─────────┘   └────────┬─────────┘
                             │                      │
                             ▼                      ▼
                    ┌───────────────────────────────────────┐
                    │          API Gateway  :8080           │
                    └───────────────────┬───────────────────┘
                                        │  (routes via Eureka)
        ┌──────────────┬────────────────┼────────────────┬──────────────┐
        ▼              ▼                ▼                ▼              ▼
   ┌─────────┐   ┌──────────┐    ┌──────────┐    ┌──────────┐   ┌──────────┐
   │  User   │   │ Product  │    │   Cart   │    │  Order   │   │ Payment  │
   │ Service │   │ Service  │    │ Service  │    │ Service  │   │ Service  │
   └────┬────┘   └────┬─────┘    └────┬─────┘    └────┬─────┘   └────┬─────┘
        │             │               │               │              │
        └─────────────┴───────┬───────┴───────────────┴──────────────┘
                              │
              ┌───────────────┼────────────────┐
              ▼               ▼                ▼
       ┌────────────┐  ┌────────────┐  ┌──────────────────┐
       │ PostgreSQL │  │   Kafka    │──▶│  Notification    │
       │   :5432    │  │   :9092    │  │    Service       │
       └────────────┘  └────────────┘  └──────────────────┘

   Discovery Service (Eureka) :8761: every service registers here
```

---

## 🧰 Tech Stack

| Layer | Technology |
|---|---|
| Backend | Java 21, Spring Boot 4, Spring Web MVC, Spring Data JPA, Spring Security |
| Microservices | Spring Cloud Gateway, Netflix Eureka |
| Messaging | Apache Kafka (with Kafka UI) |
| Database | PostgreSQL 15 |
| Auth | JWT (jjwt), BCrypt |
| Payments | Stripe |
| Email | Spring Mail (Gmail SMTP) |
| API docs | springdoc-openapi (Swagger UI) |
| Frontend | React 18, Vite 5, React Router, Axios |
| DevOps | Docker, Docker Compose |

---

## 📁 Project Structure

```
E-commerce App/
├── Backend/
│   ├── discovery-service/      # Eureka server
│   ├── api-gateway/            # Spring Cloud Gateway
│   ├── user-service/           # Auth, JWT, users, OTP
│   ├── product-service/        # Products, categories, images
│   ├── cart-service/           # Cart & wishlist
│   ├── order-service/          # Orders
│   ├── payment-service/        # Stripe checkout
│   ├── notification-service/   # Emails (Kafka consumer)
│   ├── commons/                # Shared classes
│   ├── docker-compose.yml      # Runs everything
│   ├── init.sql                # Creates one database per service
│   └── .env.example
├── frontend/                   # Customer shop (React)
└── admin-dashboard/            # Admin panel (React)
```

---

## 🔀 API Gateway Routes

All requests go through `http://localhost:8080`.

| Path | Service |
|---|---|
| `/api/auth/**`, `/api/user/**`, `/api/otp/**` | user-service |
| `/api/product/**` | product-service |
| `/api/cart/**`, `/api/wishlist/**` | cart-service |
| `/api/order/**` | order-service |
| `/api/payment-service/**`, `/api/stripe/**`, `/payment/**` | payment-service |
| `/api/email/**` | notification-service |

---

## 🚀 Getting Started

### Prerequisites
- Java 21
- Maven (or use the included `mvnw` wrapper)
- Node.js 18+
- Docker Desktop
- A Stripe account (test keys)
- A Gmail account with an App Password (for sending emails)

### 1. Clone the repository
```bash
git clone https://github.com/<your-username>/<your-repo-name>.git
cd "<your-repo-name>"
```

### 2. Set up configuration files

Real config files with passwords are **not** in this repository. Each one has an `.example` copy with placeholders instead.

**a) Database login.** Copy `Backend/.env.example` to `Backend/.env` and fill it in:
```
DB_USERNAME=your_db_username
DB_PASSWORD=your_db_password
```

**b) Service config.** In every service's `src/main/resources/` folder, copy each `.example` file and remove `.example` from the name:
```
application.properties.example         →  application.properties
application-local.properties.example   →  application-local.properties
application-docker.properties.example  →  application-docker.properties
```
Then replace the `YOUR_...` placeholders with your own values:

| Placeholder | What to put |
|---|---|
| `YOUR_DB_USERNAME` / `YOUR_DB_PASSWORD` | Same values as in `.env` |
| `YOUR_JWT_SECRET` | A long random string (at least 32 characters) |
| `YOUR_EUREKA_USERNAME` / `YOUR_EUREKA_PASSWORD` | Any login for the Eureka dashboard (use the same values in every service) |
| `YOUR_STRIPE_SECRET_KEY` | From the Stripe dashboard (`sk_test_...`) |
| `YOUR_STRIPE_WEBHOOK_SECRET` | From the Stripe CLI or dashboard (`whsec_...`) |
| `YOUR_EMAIL` / `YOUR_EMAIL_APP_PASSWORD` | Gmail address + Gmail App Password |

**c) Frontend (optional).** Copy `frontend/.env.example` to `frontend/.env` and `admin-dashboard/.env.example` to `admin-dashboard/.env`. The defaults work for local development.

### 3. Build the backend jars
The Dockerfiles copy the built jar from `target/`, so build each service first:
```bash
cd Backend/discovery-service && ./mvnw clean package -DskipTests && cd ..
cd api-gateway              && ./mvnw clean package -DskipTests && cd ..
# ...repeat for every service
```
> On Windows, use `mvnw.cmd` instead of `./mvnw`.

### 4. Start everything with Docker
```bash
cd Backend
docker compose up -d --build
```

This starts PostgreSQL, Kafka, Kafka UI, Eureka, the gateway and all services.

### 5. Start the frontends
```bash
cd frontend
npm install
npm run dev          # http://localhost:3000
```
```bash
cd admin-dashboard
npm install
npm run dev          # http://localhost:3001
```

---

## 🔗 Useful URLs

| What | URL |
|---|---|
| Customer shop | http://localhost:3000 |
| Admin dashboard | http://localhost:3001 |
| API Gateway | http://localhost:8080 |
| Eureka dashboard | http://localhost:8761 |
| Kafka UI | http://localhost:9094 |

---

## ▶️ Running Without Docker (local profile)

Start the services in this order:
1. PostgreSQL and Kafka (`docker compose up -d postgres kafka` is the easiest way)
2. `discovery-service`
3. `api-gateway`
4. `user-service`, `product-service`, `cart-service`, `order-service`, `payment-service`, `notification-service`
5. The frontends

Run each service with the `local` profile, for example from IntelliJ or with:
```bash
./mvnw spring-boot:run -Dspring-boot.run.profiles=local
```

---

## 📸 Screenshots

_Add screenshots of the shop, the cart, checkout and the admin dashboard here._

<!-- Example:
![Home page](docs/screenshots/home.png)
-->

---

## 👤 Author

**Asha Suresh**
- GitHub: [https://github.com/asha-suresh/]
- LinkedIn: [https://www.linkedin.com/in/ashasuresh01/]
