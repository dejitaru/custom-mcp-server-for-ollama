import sqlite3 from 'sqlite3';
import fs from 'fs';

const db = new sqlite3.Database('./database.sqlite');

// Cargar datos del archivo JSON
const seedData = JSON.parse(fs.readFileSync('./.docs/seed-data.json', 'utf-8'));

const seedDatabase = () => {
    db.serialize(() => {
        console.log('Seeding database...');

        // Insertar usuarios
        seedData.users.forEach(user => {
            db.run(`INSERT INTO users (name, email, created_at) VALUES (?, ?, ?)`, 
                [user.name, user.email, user.created_at],
                function(err) {
                    if (err) console.error('Error inserting user:', err.message);
                    else console.log(`✓ User inserted: ${user.name}`);
                }
            );
        });

        // Insertar productos
        seedData.products.forEach(product => {
            db.run(`INSERT INTO products (name, price, stock, created_at) VALUES (?, ?, ?, ?)`, 
                [product.name, product.price, product.stock, product.created_at],
                function(err) {
                    if (err) console.error('Error inserting product:', err.message);
                    else console.log(`✓ Product inserted: ${product.name}`);
                }
            );
        });

        // Insertar ventas
        seedData.sales.forEach(sale => {
            db.run(`INSERT INTO sales (user_id, product_id, quantity, total_price, created_at) VALUES (?, ?, ?, ?, ?)`, 
                [sale.user_id, sale.product_id, sale.quantity, sale.total_price, sale.created_at],
                function(err) {
                    if (err) console.error('Error inserting sale:', err.message);
                    else console.log(`✓ Sale inserted`);
                }
            );
        });
    });

    db.close(() => {
        console.log('Database seeding completed!');
    });
};

seedDatabase();