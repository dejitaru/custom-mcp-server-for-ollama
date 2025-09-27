import request from 'supertest';
import app from '../src/app';

describe('User API Endpoints', () => {
    let userId;

    beforeAll(async () => {
        // Obtener un usuario existente desde la API
        const response = await request(app)
            .get('/users?page=1&limit=1')
            .expect(200);
        userId = response.body.users[0]?.id;
    });

    it('should fetch all users with pagination and sorting', async () => {
        const response = await request(app)
            .get('/users?page=1&limit=10&sort=name')
            .expect('Content-Type', /json/)
            .expect(200);

        expect(response.body).toHaveProperty('users');
        expect(response.body.users).toBeInstanceOf(Array);
    });

    it('should fetch a single user by ID', async () => {
        const response = await request(app)
            .get(`/users/${userId}`)
            .expect('Content-Type', /json/)
            .expect(200);

        expect(response.body).toHaveProperty('user');
        expect(response.body.user.id).toBe(userId);
    });

    it('should return 404 for a non-existent user', async () => {
        const response = await request(app)
            .get('/users/999999')
            .expect(404);

        expect(response.body).toHaveProperty('error', 'User not found');
    });

    it('should handle invalid query parameters', async () => {
        const response = await request(app)
            .get('/users?page=invalid&limit=invalid')
            .expect(400);

        expect(response.body).toHaveProperty('error');
    });
});
