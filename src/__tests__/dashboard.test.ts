import request from "supertest";
import app from "../app";

describe("Dashboard Module", () => {
  let adminToken = "";
  let analystToken = "";
  let viewerToken = "";

  beforeAll(async () => {
    // 1. Setup Admin
    const adminEmail = `admin_dash_${Date.now()}@example.com`;
    await request(app).post("/api/auth/register").send({
      username: "Admin Dash",
      email: adminEmail,
      password: "password123",
      role: "ADMIN",
    });
    const adminLogin = await request(app).post("/api/auth/login").send({
      email: adminEmail,
      password: "password123",
    });
    adminToken = adminLogin.body.data.token;

    // 2. Setup Analyst
    const analystEmail = `analyst_dash_${Date.now()}@example.com`;
    await request(app).post("/api/auth/register").send({
      username: "Analyst Dash",
      email: analystEmail,
      password: "password123",
      role: "ANALYST",
    });
    const analystLogin = await request(app).post("/api/auth/login").send({
      email: analystEmail,
      password: "password123",
    });
    analystToken = analystLogin.body.data.token;

    // 3. Setup Viewer
    const viewerEmail = `viewer_dash_${Date.now()}@example.com`;
    await request(app).post("/api/auth/register").send({
      username: "Viewer Dash",
      email: viewerEmail,
      password: "password123",
      role: "VIEWER",
    });
    const viewerLogin = await request(app).post("/api/auth/login").send({
      email: viewerEmail,
      password: "password123",
    });
    viewerToken = viewerLogin.body.data.token;
  });

  it("Get summary as ADMIN → 200", async () => {
    const res = await request(app)
      .get("/api/dashboard/summary")
      .set("Authorization", `Bearer ${adminToken}`);
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
  });

  it("Get summary as ANALYST → 200", async () => {
    const res = await request(app)
      .get("/api/dashboard/summary")
      .set("Authorization", `Bearer ${analystToken}`);
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
  });

  it("Get summary as VIEWER → 403", async () => {
    const res = await request(app)
      .get("/api/dashboard/summary")
      .set("Authorization", `Bearer ${viewerToken}`);
    expect(res.status).toBe(403);
  });

  it("Get trends → 200", async () => {
    const res = await request(app)
      .get("/api/dashboard/trends")
      .set("Authorization", `Bearer ${adminToken}`);
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
  });
});
