import { ProductStore, Product } from '../models/product';
import client from '../database';

const store = new ProductStore();

describe('Product Model', () => {
	beforeEach(async () => {
		const conn = await client.connect();
		await conn.query('DELETE FROM products');
		await conn.query('ALTER SEQUENCE products_id_seq RESTART WITH 1');
		conn.release();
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

	it('should have an update method', () => {
		expect(store.update).toBeDefined();
	});

	it('should have a delete method', () => {
		expect(store.delete).toBeDefined();
	});

	it('create method should add a product', async () => {
		const product: Product = {
			name: 'Test Product',
			price: 29.99,
			category: 'Electronics'
		};

		const result = await store.create(product);
		expect(result.name).toBe('Test Product');
		expect(parseFloat(result.price.toString())).toBe(29.99);
		expect(result.category).toBe('Electronics');
	});

	it('index method should return a list of products', async () => {
		const product1: Product = {
			name: 'Product 1',
			price: 10.99,
			category: 'Category 1'
		};
		const product2: Product = {
			name: 'Product 2',
			price: 20.99,
			category: 'Category 2'
		};

		await store.create(product1);
		await store.create(product2);

		const result = await store.index();
		expect(result.length).toBe(2);
	});

	it('show method should return the correct product', async () => {
		const product: Product = {
			name: 'Test Product',
			price: 29.99,
			category: 'Electronics'
		};

		const created = await store.create(product);
		const result = await store.show(created.id as number);

		expect(result.name).toBe('Test Product');
		expect(parseFloat(result.price.toString())).toBe(29.99);
	});

	it('update method should update the product', async () => {
		const product: Product = {
			name: 'Test Product',
			price: 29.99,
			category: 'Electronics'
		};

		const created = await store.create(product);
		const updatedProduct: Product = {
			name: 'Updated Product',
			price: 39.99,
			category: 'Updated Category'
		};

		const result = await store.update(created.id as number, updatedProduct);
		expect(result.name).toBe('Updated Product');
		expect(parseFloat(result.price.toString())).toBe(39.99);
		expect(result.category).toBe('Updated Category');
	});

	it('delete method should remove the product', async () => {
		const product: Product = {
			name: 'Test Product',
			price: 29.99,
			category: 'Electronics'
		};

		const created = await store.create(product);
		await store.delete(created.id as number);

		const result = await store.index();
		expect(result.length).toBe(0);
	});
});
