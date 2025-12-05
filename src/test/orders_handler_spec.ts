import supertest from 'supertest';
import app from '../server';
import { OrderStore, Order } from '../models/order';
import { UserStore, User } from '../models/user';
import { ProductStore, Product } from '../models/product';
import client from '../database';

const request = supertest(app);
const orderStore = new OrderStore();
const userStore = new UserStore();
const productStore = new ProductStore();

describe('Orders Handler', () => {
	let token: string;
	let userId: number;
	let productId: number;
	let orderId: number;

	beforeEach(async () => {
		const conn = await client.connect();
		await conn.query('DELETE FROM order_products');
		await conn.query('DELETE FROM orders');
		await conn.query('DELETE FROM products');
		await conn.query('DELETE FROM users');
		await conn.query('ALTER SEQUENCE orders_id_seq RESTART WITH 1');
		conn.release();

		// Create a user and get token
		const user: User = {
			firstname: 'John',
			lastname: 'Doe',
			username: 'johndoe',
			password: 'password123'
		};
		const createdUser = await userStore.create(user);
		userId = createdUser.id as number;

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
		const createdProduct = await productStore.create(product);
		productId = createdProduct.id as number;

		// Create a test order
		const order: Order = {
			user_id: userId,
			status: 'active'
		};
		const createdOrder = await orderStore.create(order);
		orderId = createdOrder.id as number;
	});

	it('GET /orders should require authentication', async () => {
		const response = await request.get('/orders');
		expect(response.status).toBe(401);
	});

	it('GET /orders should return list of orders with valid token', async () => {
		const response = await request
			.get('/orders')
			.set('Authorization', `Bearer ${token}`);

		expect(response.status).toBe(200);
		expect(Array.isArray(response.body)).toBe(true);
	});

	it('GET /orders/:id should return order with valid token', async () => {
		const response = await request
			.get(`/orders/${orderId}`)
			.set('Authorization', `Bearer ${token}`);

		expect(response.status).toBe(200);
		expect(response.body.id).toBe(orderId);
	});

	it('POST /orders should create order with valid token', async () => {
		const response = await request
			.post('/orders')
			.set('Authorization', `Bearer ${token}`)
			.send({
				user_id: userId,
				status: 'active'
			});

		expect(response.status).toBe(200);
		expect(response.body.user_id).toBe(userId);
		expect(response.body.status).toBe('active');
	});

	it('GET /orders/users/:user_id should return user orders', async () => {
		const response = await request
			.get(`/orders/users/${userId}`)
			.set('Authorization', `Bearer ${token}`);

		expect(response.status).toBe(200);
		expect(Array.isArray(response.body)).toBe(true);
		expect(response.body.length).toBeGreaterThan(0);
	});

	it('POST /orders/:id/products should add product to order', async () => {
		const response = await request
			.post(`/orders/${orderId}/products`)
			.set('Authorization', `Bearer ${token}`)
			.send({
				product_id: productId,
				quantity: 2
			});

		expect(response.status).toBe(200);
		expect(response.body.order_id).toBe(orderId);
		expect(response.body.product_id).toBe(productId);
		expect(response.body.quantity).toBe(2);
	});

	it('GET /order-products/:order_id should return order products', async () => {
		// First add a product to the order
		await request
			.post(`/orders/${orderId}/products`)
			.set('Authorization', `Bearer ${token}`)
			.send({
				product_id: productId,
				quantity: 2
			});

		const response = await request
			.get(`/order-products/${orderId}`)
			.set('Authorization', `Bearer ${token}`);

		expect(response.status).toBe(200);
		expect(Array.isArray(response.body)).toBe(true);
		expect(response.body.length).toBe(1);
		expect(response.body[0].product.name).toBe('Test Product');
	});
});
