import dotenv from 'dotenv';
dotenv.config();
import { connectDb } from './utils/db.js';
import app from './app.js';

const port = process.env.PORT || 3000;

async function start() {
  await connectDb(process.env.MONGO_URI || 'mongodb://localhost:27017/mern_minimal');
  app.listen(port, () => {
    console.log(`Server listening on http://localhost:${port}`);
  });
}

start().catch((err) => {
  console.error('Failed to start server', err);
  process.exit(1);
});










