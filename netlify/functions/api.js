import express from 'express';
import cors from 'cors';
import serverless from 'serverless-http';
import connectToDatabase from './src/utils/db.js';

import usersRouter from './src/routes/users.js';
import storageUnitsRouter from './src/routes/storageUnits.js';
import ordersRouter from './src/routes/orders.js';
import productsRouter from './src/routes/products.js';

const app = express();

app.use(cors());
app.use(express.json());

// Connect to the database before handling requests
app.use(async (req, res, next) => {
  await connectToDatabase();
  next();
});

app.use('/.netlify/functions/api/users', usersRouter);
app.use('/.netlify/functions/api/storage-units', storageUnitsRouter);
app.use('/.netlify/functions/api/orders', ordersRouter);
app.use('/.netlify/functions/api/products', productsRouter);

export const handler = serverless(app);
