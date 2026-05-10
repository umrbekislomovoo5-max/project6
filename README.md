# Online Course Management System

NestJS + PostgreSQL backend for the online course exam task.

## Features

- JWT auth with access and refresh tokens
- Refresh token stored in an HTTP-only cookie
- Student registration and login
- Admin course CRUD
- Course modules and lessons
- Student enrollment with access checks
- Assignment submission and simple grading
- Results endpoint for submitted assignments
- Docker and docker-compose setup

## Tech Stack

- NestJS
- TypeScript
- PostgreSQL
- TypeORM
- JWT
- Docker

## Quick Start

1. Copy the example environment file:

```bash
cp .env.example .env
```

2. Start the app and database:

```bash
docker-compose up --build
```

3. Or run locally after installing PostgreSQL:

```bash
npm install
npm run start:dev
```

## Default Admin

The app seeds an admin user on startup if it does not already exist.

- Email: `admin@course.local`
- Password: `Admin123!`

## API Routes

- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/refresh`
- `GET /courses`
- `POST /courses`
- `PUT /courses/:id`
- `DELETE /courses/:id`
- `GET /courses/:courseId/modules`
- `POST /courses/:courseId/modules`
- `GET /modules/:moduleId/lessons`
- `POST /modules/:moduleId/lessons`
- `POST /modules/:moduleId/assignment`
- `POST /student-courses/:courseId/enroll`
- `GET /student-courses/me`
- `GET /results`

## Postman

Import `postman/OnlineCourse.postman_collection.json` into Postman and set:

- `baseUrl`
- `accessToken`
- `courseId`
- `moduleId`

## Environment Variables

See `.env.example`.
