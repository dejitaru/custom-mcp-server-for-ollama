import express from 'express';
import { getSales, getSaleById } from '../controllers/salesController.js';

const router = express.Router();

// GET /sales - Fetch all sales with pagination and sorting
router.get('/', (req, res, next) => {
	const { page, limit, sort, order } = req.query;
	if ((page && isNaN(page)) || (limit && isNaN(limit))) {
		return res.status(400).set('Content-Type', 'application/json').json({ error: 'Invalid query parameters' });
	}
	return getSales(req, res, next);
});

// GET /sales/:id - Fetch a specific sale by ID
router.get('/:id', getSaleById);

export default router;