// tests/auth.test.js
const request = require("supertest");
const fs = require("fs");
const dbFile = "./database.sqlite";

// clean DB file before tests
beforeAll(() => {
  try { if (fs.existsSync(dbFile)) fs.unlinkSync(dbFile); } catch (e) {}
});

const app = require("../src/app");

describe("Auth - register", () => {
  test("POST /api/auth/register should return token", async () => {
    const payload = { email: "testuser@example.com", password: "password123" };
    const res = await request(app).post("/api/auth/register").send(payload);
    expect([200,201]).toContain(res.statusCode);
    expect(res.body).toHaveProperty("accessToken");
  });
});
