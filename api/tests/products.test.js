import request from 'supertest';
import app from '../src/app'; // Adjust the path if necessary

describe('Products API', () => {
    it('should fetch all products with pagination and sorting', async () => {
        const response = await request(app)
            .get('/products?page=1&limit=10&sort=name')
            .expect('Content-Type', /json/)
            .expect(200);

        expect(response.body).toHaveProperty('products');
        expect(response.body.products).toBeInstanceOf(Array);
    });

    it('should return 400 for invalid pagination parameters', async () => {
        const response = await request(app)
            .get('/products?page=invalid&limit=10')
            .expect(400);

        expect(response.body).toHaveProperty('error');
    });

    it('should return 404 for non-existent product', async () => {
        const response = await request(app)
            .get('/products/99999') // Assuming 99999 does not exist
            .expect(404);

        expect(response.body).toHaveProperty('error');
    });
});