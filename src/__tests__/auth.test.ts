import request from "supertest";
import app from "../app";

describe("Auth Module", () => {
  const uniqueEmail = `test_${Date.now()}@example.com`;
  const registerData = {
    username: "Test User",
    email: uniqueEmail,
    password: "password123",
  };

  it("Register with valid data → 201", async () => {
    const res = await request(app)
      .post("/api/auth/register")
      .send(registerData);
    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
  });

  it("Register with duplicate email → 409", async () => {
    const res = await request(app)
      .post("/api/auth/register")
      .send(registerData);
    expect(res.status).toBe(409);
  });

  it("Register with invalid data → 400", async () => {
    const res = await request(app).post("/api/auth/register").send({
      username: "T", // too short
      password: "123", // too short
    });
    expect(res.status).toBe(400);
  });

  it("Login with valid credentials → 200 + token", async () => {
    const res = await request(app).post("/api/auth/login").send({
      email: registerData.email,
      password: registerData.password,
    });
    expect(res.status).toBe(200);
    expect(res.body.data).toHaveProperty("token");
  });

  it("Login with wrong password → 401", async () => {
    const res = await request(app).post("/api/auth/login").send({
      email: registerData.email,
      password: "wrong_password",
    });
    expect(res.status).toBe(401);
  });

  it("Login with non-existent email → 401", async () => {
    const res = await request(app).post("/api/auth/login").send({
      email: "doesnotexist@example.com",
      password: "password123",
    });
    expect(res.status).toBe(401);
  });
});
