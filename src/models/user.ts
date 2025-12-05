import bcrypt from 'bcrypt';
import client from '../database';

export type User = {
	id?: number;
	firstname: string;
	lastname: string;
	username: string;
	password: string;
	created_at?: Date;
};

const pepper = process.env.BCRYPT_PASSWORD || 'your-secret-pepper';
const saltRounds = parseInt(process.env.SALT_ROUNDS || '10');

export class UserStore {
	async index(): Promise<User[]> {
		try {
			const conn = await client.connect();
			const sql = 'SELECT id, firstname, lastname, username, created_at FROM users';
			const result = await conn.query(sql);
			conn.release();
			return result.rows;
		} catch (err) {
			throw new Error(`Could not get users. Error: ${err}`);
		}
	}

	async show(id: number): Promise<User> {
		try {
			const conn = await client.connect();
			const sql = 'SELECT id, firstname, lastname, username, created_at FROM users WHERE id=($1)';
			const result = await conn.query(sql, [id]);
			conn.release();
			return result.rows[0];
		} catch (err) {
			throw new Error(`Could not find user ${id}. Error: ${err}`);
		}
	}

	async create(user: User): Promise<User> {
		try {
			const conn = await client.connect();
			const sql = 'INSERT INTO users (firstname, lastname, username, password) VALUES($1, $2, $3, $4) RETURNING id, firstname, lastname, username, created_at';
			const hash = bcrypt.hashSync(user.password + pepper, saltRounds);
			const result = await conn.query(sql, [user.firstname, user.lastname, user.username, hash]);
			const createdUser = result.rows[0];
			conn.release();
			return createdUser;
		} catch (err) {
			throw new Error(`Could not add new user ${user.username}. Error: ${err}`);
		}
	}

	async authenticate(username: string, password: string): Promise<User | null> {
		try {
			const conn = await client.connect();
			const sql = 'SELECT * FROM users WHERE username=($1)';
			const result = await conn.query(sql, [username]);
			conn.release();

			if (result.rows.length) {
				const user = result.rows[0];
				if (bcrypt.compareSync(password + pepper, user.password)) {
					return {
						id: user.id,
						firstname: user.firstname,
						lastname: user.lastname,
						username: user.username,
						password: '',
						created_at: user.created_at
					};
				}
			}
			return null;
		} catch (err) {
			throw new Error(`Could not authenticate user ${username}. Error: ${err}`);
		}
	}

	async delete(id: number): Promise<User> {
		try {
			const conn = await client.connect();
			const sql = 'DELETE FROM users WHERE id=($1) RETURNING id, firstname, lastname, username, created_at';
			const result = await conn.query(sql, [id]);
			const deletedUser = result.rows[0];
			conn.release();
			return deletedUser;
		} catch (err) {
			throw new Error(`Could not delete user ${id}. Error: ${err}`);
		}
	}
}
