import request from 'supertest';
import app from '../src/app.js';
import mongoose from 'mongoose';
import { connectDB } from '../src/db.js';
import { User } from '../src/models/User.js';

beforeAll(async () => {
  process.env.MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/curvvtech_test';
  await connectDB();
  await User.deleteMany({});
});

afterAll(async () => {
  await mongoose.connection.close();
});

describe('Auth', () => {
  it('should signup and login', async () => {
    const signup = await request(app).post('/auth/signup').send({
      name: 'John Doe', email: 'john@example.com', password: 'SecurePass123', role: 'user'
    });
    expect(signup.statusCode).toBe(200);
    const login = await request(app).post('/auth/login').send({
      email: 'john@example.com', password: 'SecurePass123'
    });
    expect(login.statusCode).toBe(200);
    expect(login.body.success).toBe(true);
    expect(login.body.token).toBeTruthy();
  });
});
