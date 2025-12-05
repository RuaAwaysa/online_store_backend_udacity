import express, { Request, Response } from 'express';
import { OrderStore, Order } from '../models/order';
import { verifyAuthToken, AuthRequest } from '../middleware/auth';

const store = new OrderStore();

const index = async (_req: Request, res: Response): Promise<void> => {
	try {
		const orders = await store.index();
		res.json(orders);
	} catch (err) {
		res.status(500).json(`Error: ${err}`);
	}
};

const show = async (req: Request, res: Response): Promise<void> => {
	try {
		const order = await store.show(parseInt(req.params.id));
		if (!order) {
			res.status(404).json('Order not found');
			return;
		}
		res.json(order);
	} catch (err) {
		res.status(500).json(`Error: ${err}`);
	}
};

const create = async (req: Request, res: Response): Promise<void> => {
	try {
		const order: Order = {
			user_id: req.body.user_id,
			status: req.body.status || 'active'
		};

		const newOrder = await store.create(order);
		res.json(newOrder);
	} catch (err) {
		res.status(400).json(`Error: ${err}`);
	}
};

const getOrdersByUser = async (req: Request, res: Response): Promise<void> => {
	try {
		const orders = await store.getOrdersByUser(parseInt(req.params.user_id));
		res.json(orders);
	} catch (err) {
		res.status(500).json(`Error: ${err}`);
	}
};

const addProduct = async (req: Request, res: Response): Promise<void> => {
	try {
		const orderId = parseInt(req.params.id);
		const productId = req.body.product_id;
		const quantity = parseInt(req.body.quantity);

		const orderProduct = await store.addProduct(orderId, productId, quantity);
		res.json(orderProduct);
	} catch (err) {
		res.status(400).json(`Error: ${err}`);
	}
};

const getOrderProducts = async (req: Request, res: Response): Promise<void> => {
	try {
		const orderProducts = await store.getOrderProducts(parseInt(req.params.order_id));
		res.json(orderProducts);
	} catch (err) {
		res.status(500).json(`Error: ${err}`);
	}
};

export const ordersRoutes = (app: express.Application): void => {
	app.get('/orders', verifyAuthToken, index);
	app.get('/orders/:id', verifyAuthToken, show);
	app.post('/orders', verifyAuthToken, create);
	app.get('/orders/users/:user_id', verifyAuthToken, getOrdersByUser);
	app.post('/orders/:id/products', verifyAuthToken, addProduct);
	app.get('/order-products/:order_id', verifyAuthToken, getOrderProducts);
};
