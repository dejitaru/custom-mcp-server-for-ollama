import db from '../db/config.js';

export const getSales = async (req, res) => {
    const { page = 1, limit = 10, sort = 'date', order = 'asc' } = req.query;
    const offset = (page - 1) * limit;

    try {
        const validSortFields = ['id', 'user_id', 'product_id', 'quantity', 'created_at', 'createdAt'];
        const sortField = sort === 'createdAt' ? 'created_at' : sort;
        if (!validSortFields.includes(sort)) {
            return res.status(400).set('Content-Type', 'application/json').json({ error: 'Invalid sort field' });
        }
        const dbInstance = await db;
        const sales = await dbInstance.all(`SELECT * FROM sales ORDER BY ${sortField} ${order} LIMIT ? OFFSET ?`, [limit, offset]);
        const totalSales = await dbInstance.get('SELECT COUNT(*) as count FROM sales');
        res.set('Content-Type', 'application/json').json({
            data: sales.map(s => ({
                id: s.id,
                user_id: s.user_id,
                product_id: s.product_id,
                quantity: s.quantity,
                total_price: s.total_price,
                created_at: s.created_at
            })),
            pagination: {
                total: totalSales.count,
                page: parseInt(page),
                limit: parseInt(limit)
            }
        });
    } catch (error) {
        console.error('getSales error:', error);
        res.status(500).set('Content-Type', 'application/json').json({ error: 'Internal Server Error', details: error.message });
    }
};
export const getSaleById = async (req, res) => {
    const { id } = req.params;
    try {
        const dbInstance = await db;
        const sale = await dbInstance.get('SELECT * FROM sales WHERE id = ?', [id]);
        if (!sale) {
            return res.status(404).set('Content-Type', 'application/json').json({ error: 'Sale not found' });
        }
        res.set('Content-Type', 'application/json').json({ sale: {
            id: sale.id,
            user_id: sale.user_id,
            product_id: sale.product_id,
            quantity: sale.quantity,
            total_price: sale.total_price,
            created_at: sale.created_at
        }});
    } catch (error) {
        console.error('getSaleById error:', error);
        res.status(500).set('Content-Type', 'application/json').json({ error: 'Internal Server Error', details: error.message });
    }
};