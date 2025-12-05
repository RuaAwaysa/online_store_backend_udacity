import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

const secret = process.env.JWT_SECRET || 'your-secret-key';

export interface AuthRequest extends Request {
	user?: {
		id: number;
		username: string;
	};
}

export const verifyAuthToken = (req: AuthRequest, res: Response, next: NextFunction): void => {
	try {
		const authorizationHeader = req.headers.authorization;
		if (!authorizationHeader) {
			res.status(401).json('Access denied, no token provided');
			return;
		}

		const token = authorizationHeader.split(' ')[1];
		const decoded = jwt.verify(token, secret) as { id: number; username: string };
		req.user = decoded;
		next();
	} catch (err) {
		res.status(401).json('Invalid token');
	}
};

export const generateToken = (user: { id: number; username: string }): string => {
	return jwt.sign(user, secret);
};
