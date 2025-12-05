import { UserStore, User } from '../models/user';
import client from '../database';

const store = new UserStore();

describe('User Model', () => {
	beforeEach(async () => {
		// Clean up users table before each test
		const conn = await client.connect();
		await conn.query('DELETE FROM users');
		await conn.query('ALTER SEQUENCE users_id_seq RESTART WITH 1');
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

	it('should have an authenticate method', () => {
		expect(store.authenticate).toBeDefined();
	});

	it('create method should add a user', async () => {
		const user: User = {
			firstname: 'John',
			lastname: 'Doe',
			username: 'johndoe',
			password: 'password123'
		};

		const result = await store.create(user);
		expect(result.username).toBe('johndoe');
		expect(result.firstname).toBe('John');
		expect(result.lastname).toBe('Doe');
		expect(result.password).toBeUndefined();
	});

	it('index method should return a list of users', async () => {
		const user1: User = {
			firstname: 'John',
			lastname: 'Doe',
			username: 'johndoe',
			password: 'password123'
		};
		const user2: User = {
			firstname: 'Jane',
			lastname: 'Smith',
			username: 'janesmith',
			password: 'password456'
		};

		await store.create(user1);
		await store.create(user2);

		const result = await store.index();
		expect(result.length).toBe(2);
		expect(result[0].username).toBe('johndoe');
		expect(result[1].username).toBe('janesmith');
	});

	it('show method should return the correct user', async () => {
		const user: User = {
			firstname: 'John',
			lastname: 'Doe',
			username: 'johndoe',
			password: 'password123'
		};

		const created = await store.create(user);
		const result = await store.show(created.id as number);

		expect(result.username).toBe('johndoe');
		expect(result.firstname).toBe('John');
	});

	it('authenticate method should return user with correct password', async () => {
		const user: User = {
			firstname: 'John',
			lastname: 'Doe',
			username: 'johndoe',
			password: 'password123'
		};

		await store.create(user);
		const result = await store.authenticate('johndoe', 'password123');

		expect(result).not.toBeNull();
		expect(result?.username).toBe('johndoe');
	});

	it('authenticate method should return null with incorrect password', async () => {
		const user: User = {
			firstname: 'John',
			lastname: 'Doe',
			username: 'johndoe',
			password: 'password123'
		};

		await store.create(user);
		const result = await store.authenticate('johndoe', 'wrongpassword');

		expect(result).toBeNull();
	});
});
