# Backend on any Nodejs Typescript PostrgreSQL Sequelize

A brief and clear description of what this project does, its purpose, and the problem it solves.

## Features

- User authentication (JWT).
- User registration and login.
- Password hashing with bcrypt.
- RESTful API architecture.
- Database management with Sequelize.
- Input validation and error handling.
- Protected routes and role-based authorization.

## Tech Stack

**Backend:**

- Node.js
- Express.js
- TypeScript
- Sequelize ORM
- PostgreSQL
- JWT
- Bcrypt

**Development Tools:**

- Docker
- Postman
- ESLint
- Prettier

## Prerequisites

Before getting started, make sure you have installed:

- Node.js (LTS)
- npm
- Docker and Docker Compose
- Git

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/username/project-name.git
```

### 2. Navigate to the project directory

```bash
cd project-name
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory:

```env
PORT=5000
NODE_ENV=development

DB_HOST=localhost
DB_PORT=5432
DB_NAME=my_database
DB_USER=postgres
DB_PASSWORD=your_password

JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1d
```

### 5. Start the database

If you use Docker Compose:

```bash
docker compose up -d
```

### 6. Run the application

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm run build
npm start
```

## API Documentation

Base URL:

```text
http://localhost:5000/api
```

### Authentication

| Method | Endpoint         | Description         | Authentication |
| ------ | ---------------- | ------------------- | -------------- |
| POST   | `/auth/register` | Register a new user | No             |
| POST   | `/auth/login`    | Authenticate a user | No             |
| GET    | `/auth/me`       | Get current user    | Yes            |

### Users

| Method | Endpoint     | Description    | Authentication |
| ------ | ------------ | -------------- | -------------- |
| GET    | `/users`     | Get all users  | Yes            |
| GET    | `/users/:id` | Get user by ID | Yes            |
| PUT    | `/users/:id` | Update user    | Yes            |
| DELETE | `/users/:id` | Delete user    | Yes            |

## Project Structure

```text
project-name/
│
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── types/
│   ├── utils/
│   ├── app.ts
│   └── server.ts
│
├── .env.example
├── .gitignore
├── docker-compose.yml
├── package.json
├── tsconfig.json
└── README.md
```

## Available Scripts

| Command         | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start development server |
| `npm run build` | Compile TypeScript       |
| `npm start`     | Start production server  |
| `npm test`      | Run tests                |

## Testing

Run the test suite:

```bash
npm test
```

You can also import the provided Postman collection to test the API endpoints.

## Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Commit your changes.
4. Push your branch.
5. Open a Pull Request.

## License

This project is licensed under the MIT License.
