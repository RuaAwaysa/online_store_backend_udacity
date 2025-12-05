import express, { Request, Response } from 'express';
import { ProductStore, Product } from '../models/product';
import { verifyAuthToken } from '../middleware/auth';

const store = new ProductStore();

const index = async (_req: Request, res: Response): Promise<void> => {
	try {
		const products = await store.index();
		res.json(products);
	} catch (err) {
		res.status(500).json(`Error: ${err}`);
	}
};

const show = async (req: Request, res: Response): Promise<void> => {
	try {
		const product = await store.show(parseInt(req.params.id));
		if (!product) {
			res.status(404).json('Product not found');
			return;
		}
		res.json(product);
	} catch (err) {
		res.status(500).json(`Error: ${err}`);
	}
};

const create = async (req: Request, res: Response): Promise<void> => {
	try {
		const product: Product = {
			name: req.body.name,
			price: req.body.price,
			category: req.body.category
		};

		const newProduct = await store.create(product);
		res.json(newProduct);
	} catch (err) {
		res.status(400).json(`Error: ${err}`);
	}
};

const update = async (req: Request, res: Response): Promise<void> => {
	try {
		const product: Product = {
			name: req.body.name,
			price: req.body.price,
			category: req.body.category
		};

		const updated = await store.update(parseInt(req.params.id), product);
		if (!updated) {
			res.status(404).json('Product not found');
			return;
		}
		res.json(updated);
	} catch (err) {
		res.status(400).json(`Error: ${err}`);
	}
};

const destroy = async (req: Request, res: Response): Promise<void> => {
	try {
		const deleted = await store.delete(parseInt(req.params.id));
		if (!deleted) {
			res.status(404).json('Product not found');
			return;
		}
		res.json(deleted);
	} catch (err) {
		res.status(500).json(`Error: ${err}`);
	}
};

export const productsRoutes = (app: express.Application): void => {
	app.get('/products', index);
	app.get('/products/:id', show);
	app.post('/products', verifyAuthToken, create);
	app.put('/products/:id', verifyAuthToken, update);
	app.delete('/products/:id', verifyAuthToken, destroy);
};
