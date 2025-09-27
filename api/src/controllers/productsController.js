import db from '../db/config.js';

export const getProducts = async (req, res) => {
    const { page = 1, limit = 10, sort = 'id', order = 'asc' } = req.query;
    const offset = (page - 1) * limit;

    try {
        const validSortFields = ['id', 'name', 'price', 'created_at', 'createdAt'];
        const sortField = sort === 'createdAt' ? 'created_at' : sort;
        if (!validSortFields.includes(sort)) {
            return res.status(400).set('Content-Type', 'application/json').json({ error: 'Invalid sort field' });
        }
        const dbInstance = await db;
        const products = await dbInstance.all(`SELECT * FROM products ORDER BY ${sortField} ${order} LIMIT ? OFFSET ?`, [limit, offset]);
        const totalProducts = await dbInstance.get('SELECT COUNT(*) as count FROM products');
        res.json({
            total: totalProducts.count,
            page: parseInt(page),
            limit: parseInt(limit),
            products: products.map(p => ({
                id: p.id,
                name: p.name,
                price: p.price,
                stock: p.stock,
                created_at: p.created_at
            }))
        });
    } catch (error) {
        console.error('getProducts error:', error);
        res.status(500).set('Content-Type', 'application/json').json({ message: 'Internal server error', details: error.message });
    }
};

export const getProductById = async (req, res) => {
    const { id } = req.params;

    try {
        const dbInstance = await db;
        const product = await dbInstance.get('SELECT * FROM products WHERE id = ?', [id]);
        if (!product) {
            return res.status(404).set('Content-Type', 'application/json').json({ error: 'Product not found' });
        }
        res.set('Content-Type', 'application/json').json({ product: {
            id: product.id,
            name: product.name,
            price: product.price,
            stock: product.stock,
            created_at: product.created_at
        }});
    } catch (error) {
        console.error('getProductById error:', error);
        res.status(500).set('Content-Type', 'application/json').json({ error: 'Internal server error', details: error.message });
    }
};