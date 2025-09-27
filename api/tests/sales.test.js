import request from 'supertest';
import app from '../src/app';

describe('Sales API Endpoints', () => {
    it('should fetch sales data with pagination and sorting', async () => {
        const response = await request(app)
            .get('/sales?page=1&limit=10&sort=createdAt')
            .expect('Content-Type', /json/)
            .expect(200);

        expect(response.body).toHaveProperty('data');
        expect(response.body).toHaveProperty('pagination');
    });

    it('should return 400 for invalid query parameters', async () => {
        const response = await request(app)
            .get('/sales?page=invalid&limit=10')
            .expect(400);

        expect(response.body).toHaveProperty('error');
    });

    it('should return 404 for non-existent sale', async () => {
        const response = await request(app)
            .get('/sales/99999')
            .expect(404);

        expect(response.body).toHaveProperty('error');
    });
});
