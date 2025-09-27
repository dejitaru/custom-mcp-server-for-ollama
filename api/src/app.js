import express from 'express';
import bodyParser from 'body-parser';
import usersRoutes from './routes/users.js';
import productsRoutes from './routes/products.js';
import salesRoutes from './routes/sales.js';

const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use('/users', usersRoutes);
app.use('/products', productsRoutes);
app.use('/sales', salesRoutes);

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).set('Content-Type', 'application/json').json({ error: 'Internal Server Error' });
});

export default app;