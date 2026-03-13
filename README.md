# NestJS Microservice Monorepo

This project is a **NestJS Microservice Monorepo** built with **Prisma ORM** and **PostgreSQL**.
It contains multiple applications running inside a single repository using NestJS monorepo architecture.

---

## 🚀 Tech Stack

* **NestJS** – Node.js framework for building scalable applications
* **Prisma** – Modern ORM for database access
* **PostgreSQL** – Relational database
* **TypeScript** – Strongly typed JavaScript
* **NestJS Monorepo** – Multi-application architecture

---

## 📁 Project Structure

```
nestjs-microservice
│
├── apps
│   ├── nestjs-microservice      # Main API Service
│   └── notification             # Notification Microservice
│
├── libs
│   └── database                 # Shared Prisma Database Module
│
├── prisma
│   └── schema.prisma            # Prisma schema
│
├── package.json
└── README.md
```

---

## ⚙️ Installation

Clone the repository

```
git clone <repository-url>
cd nestjs-microservice
```

Install dependencies

```
npm install
```

---

## 🗄 Database Setup

Update `.env` file with your database credentials.

```
DATABASE_URL="postgresql://username:password@localhost:5432/db_name"
```

Run Prisma migration

```
npx prisma migrate dev
```

Generate Prisma client

```
npx prisma generate
```

Open Prisma Studio

```
npx prisma studio
```

---

## ▶️ Running the Application

Start both microservices in development mode.

```
npm run start:dev
```

This will run:

* **Main API Service**
* **Notification Microservice**

---

## 📜 Available Scripts

Run main service

```
npm run start:main
```

Run notification service

```
npm run start:sub
```

Run all services

```
npm run start:dev
```

---

## 🔧 Prisma Commands

Create migration

```
npx prisma migrate dev --name init
```

Generate Prisma client

```
npx prisma generate
```

Open Prisma Studio

```
npx prisma studio
```

---

## 📦 Microservices

### Main Service

Handles core application APIs.

### Notification Service

Handles messaging, alerts, and notifications.

---

## 🧑‍💻 Development

Watch mode for development

```
npm run start:dev
```

Build project

```
npm run build
```

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

Mohamed Dowbi
Senior Node.js Backend Developer
