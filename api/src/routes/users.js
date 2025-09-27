import express from 'express';
import { getUsers, getUserById } from '../controllers/usersController.js';

const router = express.Router();

router.get('/', (req, res, next) => {
	const { page, limit, sort, order } = req.query;
	if ((page && isNaN(page)) || (limit && isNaN(limit))) {
		return res.status(400).json({ error: 'Invalid query parameters' });
	}
	return getUsers(req, res, next);
});

router.get('/:id', getUserById);

export default router;