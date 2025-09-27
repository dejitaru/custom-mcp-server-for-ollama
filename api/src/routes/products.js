import express from 'express';
import { getProducts, getProductById } from '../controllers/productsController.js';

const router = express.Router();

router.get('/', (req, res, next) => {
	const { page, limit, sort, order } = req.query;
	if ((page && isNaN(page)) || (limit && isNaN(limit))) {
		return res.status(400).json({ error: 'Invalid query parameters' });
	}
	return getProducts(req, res, next);
});

router.get('/:id', getProductById);

export default router;