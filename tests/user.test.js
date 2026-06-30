const request = require('supertest');
const app = require('../src/app');
const mongoose = require('mongoose');

describe('User API', () => {
  beforeAll(async () => {
    await mongoose.connect('mongodb://localhost:27017/testdb', { useNewUrlParser: true, useUnifiedTopology: true });
  });

  afterAll(async () => {
    await mongoose.connection.close();
  });

  it('should create a new user', async () => {
    const res = await request(app)
     .post('/users')
     .send({
        name: 'John Doe',
        email: 'johndoe@example.com'
      });
    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('name', 'John Doe');
  });

  it('should get all users', async () => {
    const res = await request(app).get('/users');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('should update a user', async () => {
    const user = await request(app)
     .post('/users')
     .send({
        name: 'Jane Doe',
        email: 'janedoe@example.com'
      });
    const userId = user.body._id;
    const res = await request(app)
     .put(`/users/${userId}`)
     .send({
        name: 'Jane Updated'
      });
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('name', 'Jane Updated');
  });

  it('should delete a user', async () => {
    const user = await request(app)
     .post('/users')
     .send({
        name: 'Delete Me',
        email: 'deleteme@example.com'
      });
    const userId = user.body._id;
    const res = await request(app).delete(`/users/${userId}`);
    expect(res.statusCode).toBe(204);
  });
});