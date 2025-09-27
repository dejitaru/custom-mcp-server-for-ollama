# Testing Plan for API

## Overview
This document outlines the testing strategy for the Node.js API project. It includes the types of tests to be conducted, the tools used, and the specific cases that will be tested.

## Testing Tools
- **Jest**: A JavaScript testing framework used for running unit tests.
- **Supertest**: A library for testing HTTP servers in Node.js, used in conjunction with Jest.

## Test Types
1. **Unit Tests**: 
   - Test individual functions in controllers to ensure they return the expected results.
   - Validate the logic for pagination and sorting in the controllers.

2. **Integration Tests**:
   - Test the API endpoints to ensure they respond correctly to requests.
   - Verify that the endpoints interact correctly with the database.

3. **Error Handling Tests**:
   - Test how the API handles invalid input and edge cases.
   - Ensure that appropriate error messages and status codes are returned for different scenarios.

## Success Cases
- **GET /users**: 
  - Test fetching users with valid query parameters for pagination and sorting.
  - Test fetching users without query parameters to ensure default behavior.

- **GET /products**: 
  - Test fetching products with valid query parameters for pagination and sorting.
  - Test fetching products without query parameters to ensure default behavior.

- **GET /sales**: 
  - Test fetching sales data with valid query parameters for pagination and sorting.
  - Test fetching sales data without query parameters to ensure default behavior.

## Error Handling Cases
- **Invalid Query Parameters**: 
  - Test the API's response to invalid pagination or sorting parameters.
  - Ensure that the API returns a 400 Bad Request status code with an appropriate error message.

- **Internal Server Errors**: 
  - Simulate server errors and ensure that the API returns a 500 Internal Server Error status code.

## Edge Cases
- **Empty Database**: 
  - Test the API responses when the database is empty for all endpoints.
  
- **Large Dataset**: 
  - Test the API's performance and response when handling a large number of records.

## Test Execution

**Nota:** Antes de ejecutar los tests, asegúrate de que la base de datos esté correctamente migrada y poblada con el script de seed.

Tests will be executed using the command:
  ```
  npm test
  ```

Ensure that all tests pass before deploying the application to production.