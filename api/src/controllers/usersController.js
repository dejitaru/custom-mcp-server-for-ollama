import db from '../db/config.js';

export const getUsers = async (req, res) => {
    const { page = 1, limit = 10, sort = 'id', order = 'asc' } = req.query;
    const offset = (page - 1) * limit;

    try {
        const validSortFields = ['id', 'name', 'email', 'created_at', 'createdAt'];
        const sortField = sort === 'createdAt' ? 'created_at' : sort;
        if (!validSortFields.includes(sort)) {
            return res.status(400).set('Content-Type', 'application/json').json({ error: 'Invalid sort field' });
        }
        const dbInstance = await db;
        const users = await dbInstance.all(`SELECT * FROM users ORDER BY ${sortField} ${order} LIMIT ? OFFSET ?`, [limit, offset]);
        const totalUsers = await dbInstance.get('SELECT COUNT(*) as count FROM users');
        res.json({
            total: totalUsers.count,
            page: parseInt(page),
            limit: parseInt(limit),
            users: users.map(u => ({
                id: u.id,
                name: u.name,
                email: u.email,
                created_at: u.created_at
            }))
        });
    } catch (error) {
        console.error('getUsers error:', error);
        res.status(500).set('Content-Type', 'application/json').json({ error: 'Internal Server Error', details: error.message });
    }
};

export const getUserById = async (req, res) => {
    const { id } = req.params;

    try {
        const dbInstance = await db;
        const user = await dbInstance.get('SELECT * FROM users WHERE id = ?', [id]);
        if (!user) {
            return res.status(404).set('Content-Type', 'application/json').json({ error: 'User not found' });
        }
        res.set('Content-Type', 'application/json').json({ user: {
            id: user.id,
            name: user.name,
            email: user.email,
            created_at: user.created_at
        }});
    } catch (error) {
        console.error('getUserById error:', error);
        res.status(500).set('Content-Type', 'application/json').json({ error: 'Internal Server Error', details: error.message });
    }
};