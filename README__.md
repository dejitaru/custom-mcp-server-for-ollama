# Instrucciones para desarrollo y pruebas

## Migrar la base de datos

Ejecuta el script de migración para crear la estructura correcta:

```sh
node src/db/migrate.js
```

## Poblar la base de datos (seed)

Ejecuta el script de seed para insertar datos de ejemplo:

```sh
node seed/seed.js
```

El archivo de datos debe estar en `.docs/seed-data.json` y tener formato JSON válido.

## Ejecutar los tests

```sh
npm test
```

Todos los tests deben pasar si la base de datos está correctamente migrada y poblada.
# Agentic Project

## Overview
This project is a RESTful API built using Node.js, Express, and SQLite. It provides endpoints for managing users, products, and sales, with support for pagination and sorting. The API is designed to be production-ready, following modern JavaScript standards.

## Folder Structure
```
agentic-project
├── src
│   ├── controllers        # Contains controller files for handling requests
│   ├── db                 # Contains database configuration and migration scripts
│   ├── routes             # Contains route definitions for the API
│   ├── app.js             # Initializes the Express application
│   └── server.js          # Entry point for starting the server
├── seed                   # Contains the seed script for populating the database
├── tests                  # Contains unit tests for the API endpoints
├── .docs                  # Contains documentation files
├── package.json           # Project metadata and dependencies
├── .env                  # Environment variables for configuration
└── README.md              # Project documentation
```

## Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   cd agentic-project
   ```

2. Install dependencies:
   ```
   npm install
   ```

## Database Setup
1. Run migrations to set up the database schema:
   ```
   npm run migrate
   ```

2. Seed the database with sample data:
   ```
   npm run seed
   ```

## Running the Server
Start the server:
```
npm start
```
The server will listen on the port specified in the `.env` file.

## Testing
Run the test suite to ensure all endpoints are functioning correctly:
```
npm test
```

## API Endpoints
- **GET /users**: Fetch a list of users with pagination and sorting.
- **GET /products**: Fetch a list of products with pagination and sorting.
- **GET /sales**: Fetch a list of sales with pagination and sorting.

## Error Handling
The API includes error handling for internal server errors and invalid query parameters, returning appropriate HTTP status codes and messages.

## Documentation
For detailed documentation on product requirements, technology stack, testing strategy, and seed data, refer to the files in the `.docs` directory.