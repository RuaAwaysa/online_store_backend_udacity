import supertest from 'supertest';
import app from '../server';
import { ProductStore, Product } from '../models/product';
import { UserStore, User } from '../models/user';
import client from '../database';

const request = supertest(app);
const productStore = new ProductStore();
const userStore = new UserStore();

describe('Products Handler', () => {
	let token: string;
	let productId: number;

	beforeEach(async () => {
		const conn = await client.connect();
		await conn.query('DELETE FROM order_products');
		await conn.query('DELETE FROM orders');
		await conn.query('DELETE FROM products');
		await conn.query('DELETE FROM users');
		await conn.query('ALTER SEQUENCE products_id_seq RESTART WITH 1');
		conn.release();

		// Create a user and get token
		const user: User = {
			firstname: 'John',
			lastname: 'Doe',
			username: 'johndoe',
			password: 'password123'
		};
		await userStore.create(user);

		const authResponse = await request
			.post('/users/authenticate')
			.send({ username: 'johndoe', password: 'password123' });
		token = authResponse.body.token;

		// Create a test product
		const product: Product = {
			name: 'Test Product',
			price: 29.99,
			category: 'Electronics'
		};
		const created = await productStore.create(product);
		productId = created.id as number;
	});

	it('GET /products should return list of products', async () => {
		const response = await request.get('/products');
		expect(response.status).toBe(200);
		expect(Array.isArray(response.body)).toBe(true);
	});

	it('GET /products/:id should return a product', async () => {
		const response = await request.get(`/products/${productId}`);
		expect(response.status).toBe(200);
		expect(response.body.id).toBe(productId);
		expect(response.body.name).toBe('Test Product');
	});

	it('POST /products should require authentication', async () => {
		const response = await request
			.post('/products')
			.send({
				name: 'New Product',
				price: 39.99,
				category: 'Electronics'
			});
		expect(response.status).toBe(401);
	});

	it('POST /products should create product with valid token', async () => {
		const response = await request
			.post('/products')
			.set('Authorization', `Bearer ${token}`)
			.send({
				name: 'New Product',
				price: 39.99,
				category: 'Electronics'
			});

		expect(response.status).toBe(200);
		expect(response.body.name).toBe('New Product');
		expect(parseFloat(response.body.price.toString())).toBe(39.99);
	});

	it('PUT /products/:id should require authentication', async () => {
		const response = await request
			.put(`/products/${productId}`)
			.send({
				name: 'Updated Product',
				price: 49.99,
				category: 'Electronics'
			});
		expect(response.status).toBe(401);
	});

	it('PUT /products/:id should update product with valid token', async () => {
		const response = await request
			.put(`/products/${productId}`)
			.set('Authorization', `Bearer ${token}`)
			.send({
				name: 'Updated Product',
				price: 49.99,
				category: 'Electronics'
			});

		expect(response.status).toBe(200);
		expect(response.body.name).toBe('Updated Product');
		expect(parseFloat(response.body.price.toString())).toBe(49.99);
	});

	it('DELETE /products/:id should require authentication', async () => {
		const response = await request.delete(`/products/${productId}`);
		expect(response.status).toBe(401);
	});

	it('DELETE /products/:id should delete product with valid token', async () => {
		const response = await request
			.delete(`/products/${productId}`)
			.set('Authorization', `Bearer ${token}`);

		expect(response.status).toBe(200);
		expect(response.body.id).toBe(productId);
	});
});
