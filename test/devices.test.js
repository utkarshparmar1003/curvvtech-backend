import request from 'supertest';
import app from '../src/app.js';
import mongoose from 'mongoose';
import { connectDB } from '../src/db.js';
import { User } from '../src/models/User.js';
import { Device } from '../src/models/Device.js';

let token = '';

beforeAll(async () => {
  process.env.MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/curvvtech_test';
  await connectDB();
  await User.deleteMany({});
  await Device.deleteMany({});

  await request(app).post('/auth/signup').send({
    name: 'Alice', email: 'alice@example.com', password: 'Password123', role: 'user'
  });
  const login = await request(app).post('/auth/login').send({
    email: 'alice@example.com', password: 'Password123'
  });
  token = login.body.token;
});

afterAll(async () => {
  await mongoose.connection.close();
});

describe('Devices', () => {
  it('should create and list devices', async () => {
    const created = await request(app).post('/devices')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Living Room Light', type: 'light', status: 'active' });
    expect(created.statusCode).toBe(201);
    expect(created.body.device).toBeTruthy();

    const list = await request(app).get('/devices')
      .set('Authorization', `Bearer ${token}`);
    expect(list.statusCode).toBe(200);
    expect(Array.isArray(list.body.items)).toBe(true);
  });
});
