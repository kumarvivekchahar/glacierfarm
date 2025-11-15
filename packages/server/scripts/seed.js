import dotenv from 'dotenv';
dotenv.config();
import { connectDb } from '../src/utils/db.js';
import { Item } from '../src/models/item.js';

async function run() {
  const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/mern_minimal';
  await connectDb(uri);
  const count = await Item.countDocuments();
  if (count === 0) {
    await Item.insertMany([
      { name: 'First Item', description: 'Example 1' },
      { name: 'Second Item', description: 'Example 2' },
      { name: 'Third Item', description: 'Example 3' }
    ]);
    console.log('Seeded 3 items.');
  } else {
    console.log('Items already present, skipping seed.');
  }
  process.exit(0);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});










