import express, { Request, Response } from 'express';
import { UserStore, User } from '../models/user';
import { verifyAuthToken, generateToken, AuthRequest } from '../middleware/auth';

const store = new UserStore();

const index = async (_req: Request, res: Response): Promise<void> => {
	try {
		const users = await store.index();
		res.json(users);
	} catch (err) {
		res.status(500).json(`Error: ${err}`);
	}
};

const show = async (req: Request, res: Response): Promise<void> => {
	try {
		const user = await store.show(parseInt(req.params.id));
		if (!user) {
			res.status(404).json('User not found');
			return;
		}
		res.json(user);
	} catch (err) {
		res.status(500).json(`Error: ${err}`);
	}
};

const create = async (req: Request, res: Response): Promise<void> => {
	try {
		const user: User = {
			firstname: req.body.firstname,
			lastname: req.body.lastname,
			username: req.body.username,
			password: req.body.password
		};

		const newUser = await store.create(user);
		const token = generateToken({ id: newUser.id as number, username: newUser.username });
		res.json({ user: newUser, token });
	} catch (err) {
		res.status(400).json(`Error: ${err}`);
	}
};

const authenticate = async (req: Request, res: Response): Promise<void> => {
	try {
		const user = await store.authenticate(req.body.username, req.body.password);
		if (!user) {
			res.status(401).json('Invalid username or password');
			return;
		}
		const token = generateToken({ id: user.id as number, username: user.username });
		res.json({ user, token });
	} catch (err) {
		res.status(500).json(`Error: ${err}`);
	}
};

export const usersRoutes = (app: express.Application): void => {
	app.get('/users', verifyAuthToken, index);
	app.get('/users/:id', verifyAuthToken, show);
	app.post('/users', create);
	app.post('/users/authenticate', authenticate);
};
