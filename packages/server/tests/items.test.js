import dotenv from 'dotenv';
dotenv.config();
import request from 'supertest';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import app from '../src/app.js';
import { connectDb } from '../src/utils/db.js';
import { Item } from '../src/models/item.js';

let mongoServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  await connectDb(uri);
});

afterAll(async () => {
  await mongoose.disconnect();
  if (mongoServer) await mongoServer.stop();
});

beforeEach(async () => {
  await Item.deleteMany({});
});

test('POST /api/items creates an item', async () => {
  const res = await request(app).post('/api/items').send({ name: 'A', description: 'B' });
  expect(res.status).toBe(201);
  expect(res.body._id).toBeDefined();
  expect(res.body.name).toBe('A');
});

test('GET /api/items lists items', async () => {
  await Item.create({ name: 'X' });
  const res = await request(app).get('/api/items');
  expect(res.status).toBe(200);
  expect(Array.isArray(res.body)).toBe(true);
  expect(res.body.length).toBe(1);
});

test('GET /api/items/:id returns one item', async () => {
  const created = await Item.create({ name: 'One' });
  const res = await request(app).get(`/api/items/${created._id}`);
  expect(res.status).toBe(200);
  expect(res.body.name).toBe('One');
});

test('PUT /api/items/:id updates item', async () => {
  const created = await Item.create({ name: 'Old' });
  const res = await request(app).put(`/api/items/${created._id}`).send({ name: 'New', description: '' });
  expect(res.status).toBe(200);
  expect(res.body.name).toBe('New');
});

test('DELETE /api/items/:id deletes item', async () => {
  const created = await Item.create({ name: 'Del' });
  const res = await request(app).delete(`/api/items/${created._id}`);
  expect(res.status).toBe(200);
  const count = await Item.countDocuments();
  expect(count).toBe(0);
});










