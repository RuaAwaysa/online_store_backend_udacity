import client from '../database';

export type Product = {
	id?: number;
	name: string;
	price: number;
	category?: string;
	created_at?: Date;
};

export class ProductStore {
	async index(): Promise<Product[]> {
		try {
			const conn = await client.connect();
			const sql = 'SELECT * FROM products';
			const result = await conn.query(sql);
			conn.release();
			return result.rows;
		} catch (err) {
			throw new Error(`Could not get products. Error: ${err}`);
		}
	}

	async show(id: number): Promise<Product> {
		try {
			const conn = await client.connect();
			const sql = 'SELECT * FROM products WHERE id=($1)';
			const result = await conn.query(sql, [id]);
			conn.release();
			return result.rows[0];
		} catch (err) {
			throw new Error(`Could not find product ${id}. Error: ${err}`);
		}
	}

	async create(product: Product): Promise<Product> {
		try {
			const conn = await client.connect();
			const sql = 'INSERT INTO products (name, price, category) VALUES($1, $2, $3) RETURNING *';
			const result = await conn.query(sql, [product.name, product.price, product.category]);
			const createdProduct = result.rows[0];
			conn.release();
			return createdProduct;
		} catch (err) {
			throw new Error(`Could not add new product ${product.name}. Error: ${err}`);
		}
	}

	async delete(id: number): Promise<Product> {
		try {
			const conn = await client.connect();
			const sql = 'DELETE FROM products WHERE id=($1) RETURNING *';
			const result = await conn.query(sql, [id]);
			const deletedProduct = result.rows[0];
			conn.release();
			return deletedProduct;
		} catch (err) {
			throw new Error(`Could not delete product ${id}. Error: ${err}`);
		}
	}

	async update(id: number, product: Product): Promise<Product> {
		try {
			const conn = await client.connect();
			const sql = 'UPDATE products SET name=$1, price=$2, category=$3 WHERE id=$4 RETURNING *';
			const result = await conn.query(sql, [product.name, product.price, product.category, id]);
			const updatedProduct = result.rows[0];
			conn.release();
			return updatedProduct;
		} catch (err) {
			throw new Error(`Could not update product ${id}. Error: ${err}`);
		}
	}
}
