# Project Documentation Overview

## Purpose
This repository contains documentation files that describe the API project to be built. These files are designed to be clear for both technical and non-technical stakeholders.

## Files Overview
- **.docs/prd-api-node-express.md**: High-level product requirements describing what the API must do and why.
- **.docs/tech-stack.md**: Defines the technologies and tools to be used for implementation.
- **.docs/tests-plan.md**: Describes how the API will be tested, including success cases, error handling, and edge cases.
- **.docs/seed-data.md**: Contains example data to populate the database for development and testing.

## Recommended Review Order
1. **.docs/prd-api-node-express.md** – Understand the goals and functionality of the API.
2. **.docs/tech-stack.md** – Review the selected technology stack.
3. **.docs/tests-plan.md** – Confirm how the solution will be validated.
4. **s.docs/eed-data.md** – Review sample data that will be used for development and testing.

## PROMPT FOR LLM MODEL
You are a senior Node.js developer. I will provide you with the product requirements, tech stack, test plan, and seed data for a project. Your task is to generate a production-ready Node.js project using Express and SQLite following modern JavaScript standards.

Steps you must follow:

Read and understand the PRD and tech stack.

Generate a folder structure with separate files for routes, controllers, and database configuration.

Implement database schema and setup scripts.

Implement the GET /users, GET /products, and GET /sales endpoints with pagination and sorting support.

Implement error handling for internal server errors and invalid query parameters.

Implement a separate seed script to populate the database with the provided sample data.

Generate a test suite using Jest or Vitest with Supertest that covers the test plan.

Provide clear instructions in the README for how to install dependencies, run migrations, seed the database, start the server, and run tests.

I will provide you the following documentation files:

.docs/prd-api-node-express.md

.docs/tech-stack.md

.docs/tests-plan.md

.docs/seed-data.md

Please confirm understanding and then generate the code step by step.