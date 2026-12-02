# Node.js User API — Express, Sequelize & SQL Database

A beginner backend project that exposes user-related API routes using **Node.js and Express**. Sequelize is used as the ORM for database connectivity and model synchronization.

## Current functionality

- Express HTTP server
- JSON request parsing
- User routes mounted under `/api/users`
- Sequelize database connection
- User model with mobile number and password fields
- Database authentication and model synchronization at startup
- Basic root endpoint for checking whether the server is running

## Technology

- Node.js
- Express
- Sequelize
- SQL database configured in `Config/db.js`

## Project structure

```text
.
├── Config/
│   └── db.js
├── Controller/
├── Models/
│   └── UserModel.js
├── Routes/
│   └── UserRoute.js
├── Server.js
└── package.json
```

## Requirements

- Node.js
- npm
- A supported SQL database configured for Sequelize

## Setup

```bash
git clone https://github.com/Cody-Abhi/Backend-zep.git
cd Backend-zep
npm install
```

Configure the database connection in `Config/db.js` using your local database settings. Do not commit database passwords or other credentials.

Start the server:

```bash
npm start
```

The server listens on port 8000 by default.

## Routes

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/` | Basic server status response |
| API routes | `/api/users` | User endpoints defined in `Routes/UserRoute.js` |

See the route and controller files for the exact supported HTTP methods and request payloads.

## Security and production notes

- The current user model stores a password field. Passwords must be securely hashed before storage; never store plaintext passwords.
- Replace the permissive CORS policy with an explicit allowlist before deployment.
- Move database credentials into environment variables.
- Add request validation, authentication, authorization, rate limiting and automated tests before production use.
- The current package test script is a placeholder and does not run a test suite.

## Contributing

Keep route, controller and model responsibilities separate. Include validation and tests when adding or changing endpoints.
