import client from '../database';
import { Product } from './product';

export type Order = {
	id?: number;
	user_id: number;
	status: string;
	created_at?: Date;
};

export type OrderProduct = {
	id?: number;
	order_id: number;
	product_id: number;
	quantity: number;
};

export class OrderStore {
	async index(): Promise<Order[]> {
		try {
			const conn = await client.connect();
			const sql = 'SELECT * FROM orders';
			const result = await conn.query(sql);
			conn.release();
			return result.rows;
		} catch (err) {
			throw new Error(`Could not get orders. Error: ${err}`);
		}
	}

	async show(id: number): Promise<Order> {
		try {
			const conn = await client.connect();
			const sql = 'SELECT * FROM orders WHERE id=($1)';
			const result = await conn.query(sql, [id]);
			conn.release();
			return result.rows[0];
		} catch (err) {
			throw new Error(`Could not find order ${id}. Error: ${err}`);
		}
	}

	async create(order: Order): Promise<Order> {
		try {
			const conn = await client.connect();
			const sql = 'INSERT INTO orders (user_id, status) VALUES($1, $2) RETURNING *';
			const result = await conn.query(sql, [order.user_id, order.status || 'active']);
			const createdOrder = result.rows[0];
			conn.release();
			return createdOrder;
		} catch (err) {
			throw new Error(`Could not add new order. Error: ${err}`);
		}
	}

	async getOrdersByUser(userId: number): Promise<Order[]> {
		try {
			const conn = await client.connect();
			const sql = 'SELECT * FROM orders WHERE user_id=($1)';
			const result = await conn.query(sql, [userId]);
			conn.release();
			return result.rows;
		} catch (err) {
			throw new Error(`Could not get orders for user ${userId}. Error: ${err}`);
		}
	}

	async addProduct(orderId: number, productId: number, quantity: number): Promise<OrderProduct> {
		try {
			const conn = await client.connect();
			const sql = 'INSERT INTO order_products (order_id, product_id, quantity) VALUES($1, $2, $3) RETURNING *';
			const result = await conn.query(sql, [orderId, productId, quantity]);
			const orderProduct = result.rows[0];
			conn.release();
			return orderProduct;
		} catch (err) {
			throw new Error(`Could not add product ${productId} to order ${orderId}. Error: ${err}`);
		}
	}

	async getOrderProducts(orderId: number): Promise<Array<OrderProduct & { product: Product }>> {
		try {
			const conn = await client.connect();
			const sql = `
				SELECT op.*, p.id as product_id, p.name, p.price, p.category
				FROM order_products op
				INNER JOIN products p ON op.product_id = p.id
				WHERE op.order_id=($1)
			`;
			const result = await conn.query(sql, [orderId]);
			conn.release();
			return result.rows.map(row => ({
				id: row.id,
				order_id: row.order_id,
				product_id: row.product_id,
				quantity: row.quantity,
				product: {
					id: row.product_id,
					name: row.name,
					price: parseFloat(row.price),
					category: row.category
				}
			}));
		} catch (err) {
			throw new Error(`Could not get products for order ${orderId}. Error: ${err}`);
		}
	}

	async delete(id: number): Promise<Order> {
		try {
			const conn = await client.connect();
			const sql = 'DELETE FROM orders WHERE id=($1) RETURNING *';
			const result = await conn.query(sql, [id]);
			const deletedOrder = result.rows[0];
			conn.release();
			return deletedOrder;
		} catch (err) {
			throw new Error(`Could not delete order ${id}. Error: ${err}`);
		}
	}
}
