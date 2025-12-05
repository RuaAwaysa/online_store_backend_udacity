import { OrderStore, Order } from '../models/order';
import { UserStore, User } from '../models/user';
import { ProductStore, Product } from '../models/product';
import client from '../database';

const store = new OrderStore();
const userStore = new UserStore();
const productStore = new ProductStore();

describe('Order Model', () => {
	let testUser: User;
	let testProduct: Product;

	beforeEach(async () => {
		const conn = await client.connect();
		await conn.query('DELETE FROM order_products');
		await conn.query('DELETE FROM orders');
		await conn.query('DELETE FROM products');
		await conn.query('DELETE FROM users');
		await conn.query('ALTER SEQUENCE orders_id_seq RESTART WITH 1');
		await conn.query('ALTER SEQUENCE order_products_id_seq RESTART WITH 1');
		conn.release();

		// Create a test user
		testUser = await userStore.create({
			firstname: 'John',
			lastname: 'Doe',
			username: 'johndoe',
			password: 'password123'
		});

		// Create a test product
		testProduct = await productStore.create({
			name: 'Test Product',
			price: 29.99,
			category: 'Electronics'
		});
	});

	it('should have an index method', () => {
		expect(store.index).toBeDefined();
	});

	it('should have a show method', () => {
		expect(store.show).toBeDefined();
	});

	it('should have a create method', () => {
		expect(store.create).toBeDefined();
	});

	it('should have a getOrdersByUser method', () => {
		expect(store.getOrdersByUser).toBeDefined();
	});

	it('should have an addProduct method', () => {
		expect(store.addProduct).toBeDefined();
	});

	it('create method should add an order', async () => {
		const order: Order = {
			user_id: testUser.id as number,
			status: 'active'
		};

		const result = await store.create(order);
		expect(result.user_id).toBe(testUser.id as number);
		expect(result.status).toBe('active');
	});

	it('getOrdersByUser method should return orders for a user', async () => {
		const order: Order = {
			user_id: testUser.id as number,
			status: 'active'
		};

		await store.create(order);
		const result = await store.getOrdersByUser(testUser.id as number);

		expect(result.length).toBe(1);
		expect(result[0].user_id).toBe(testUser.id as number);
	});

	it('addProduct method should add a product to an order', async () => {
		const order: Order = {
			user_id: testUser.id as number,
			status: 'active'
		};

		const createdOrder = await store.create(order);
		const orderProduct = await store.addProduct(
			createdOrder.id as number,
			testProduct.id as number,
			2
		);

		expect(orderProduct.order_id).toBe(createdOrder.id as number);
		expect(orderProduct.product_id).toBe(testProduct.id as number);
		expect(orderProduct.quantity).toBe(2);
	});

	it('getOrderProducts method should return products in an order', async () => {
		const order: Order = {
			user_id: testUser.id as number,
			status: 'active'
		};

		const createdOrder = await store.create(order);
		await store.addProduct(
			createdOrder.id as number,
			testProduct.id as number,
			2
		);

		const result = await store.getOrderProducts(createdOrder.id as number);
		expect(result.length).toBe(1);
		expect(result[0].product.name).toBe('Test Product');
		expect(result[0].quantity).toBe(2);
	});
});
