import supertest from 'supertest';
import app from '../server';
import { UserStore, User } from '../models/user';
import client from '../database';

const request = supertest(app);
const store = new UserStore();

describe('Users Handler', () => {
	let token: string;
	let userId: number;

	beforeEach(async () => {
		const conn = await client.connect();
		await conn.query('DELETE FROM order_products');
		await conn.query('DELETE FROM orders');
		await conn.query('DELETE FROM users');
		await conn.query('ALTER SEQUENCE users_id_seq RESTART WITH 1');
		conn.release();

		// Create a user and get token
		const user: User = {
			firstname: 'John',
			lastname: 'Doe',
			username: 'johndoe',
			password: 'password123'
		};
		const created = await store.create(user);
		userId = created.id as number;

		const authResponse = await request
			.post('/users/authenticate')
			.send({ username: 'johndoe', password: 'password123' });
		token = authResponse.body.token;
	});

	it('POST /users should create a new user and return a token', async () => {
		const response = await request
			.post('/users')
			.send({
				firstname: 'Jane',
				lastname: 'Smith',
				username: 'janesmith',
				password: 'password456'
			});

		expect(response.status).toBe(200);
		expect(response.body.user.username).toBe('janesmith');
		expect(response.body.token).toBeDefined();
	});

	it('POST /users/authenticate should authenticate user and return token', async () => {
		const response = await request
			.post('/users/authenticate')
			.send({ username: 'johndoe', password: 'password123' });

		expect(response.status).toBe(200);
		expect(response.body.user.username).toBe('johndoe');
		expect(response.body.token).toBeDefined();
	});

	it('POST /users/authenticate should reject invalid credentials', async () => {
		const response = await request
			.post('/users/authenticate')
			.send({ username: 'johndoe', password: 'wrongpassword' });

		expect(response.status).toBe(401);
	});

	it('GET /users should require authentication', async () => {
		const response = await request.get('/users');
		expect(response.status).toBe(401);
	});

	it('GET /users should return list of users with valid token', async () => {
		const response = await request
			.get('/users')
			.set('Authorization', `Bearer ${token}`);

		expect(response.status).toBe(200);
		expect(Array.isArray(response.body)).toBe(true);
	});

	it('GET /users/:id should return user with valid token', async () => {
		const response = await request
			.get(`/users/${userId}`)
			.set('Authorization', `Bearer ${token}`);

		expect(response.status).toBe(200);
		expect(response.body.id).toBe(userId);
		expect(response.body.username).toBe('johndoe');
	});
});
