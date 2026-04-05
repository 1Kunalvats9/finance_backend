import request from "supertest";
import app from "../app";

describe("Users Module", () => {
  let adminToken = "";
  let viewerToken = "";
  let targetUserId = "";

  beforeAll(async () => {
    // 1. Setup Admin
    const adminEmail = `admin_${Date.now()}@example.com`;
    await request(app).post("/api/auth/register").send({
      username: "Admin User",
      email: adminEmail,
      password: "password123",
      role: "ADMIN",
    });
    const adminLogin = await request(app).post("/api/auth/login").send({
      email: adminEmail,
      password: "password123",
    });
    adminToken = adminLogin.body.data.token;

    // 2. Setup Viewer (target user)
    const viewerEmail = `viewer_${Date.now()}@example.com`;
    await request(app).post("/api/auth/register").send({
      username: "Viewer User",
      email: viewerEmail,
      password: "password123",
      role: "VIEWER",
    });
    const viewerLogin = await request(app).post("/api/auth/login").send({
      email: viewerEmail,
      password: "password123",
    });
    viewerToken = viewerLogin.body.data.token;
    targetUserId = viewerLogin.body.data.user.id;
  });

  it("Get all users as ADMIN → 200", async () => {
    const res = await request(app)
      .get("/api/users")
      .set("Authorization", `Bearer ${adminToken}`);
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.data)).toBe(true);
  });

  it("Get all users as VIEWER → 403", async () => {
    const res = await request(app)
      .get("/api/users")
      .set("Authorization", `Bearer ${viewerToken}`);
    expect(res.status).toBe(403);
  });

  it("Get all users without token → 401", async () => {
    const res = await request(app).get("/api/users");
    expect(res.status).toBe(401);
  });

  it("Get user by id → 200", async () => {
    const res = await request(app)
      .get(`/api/users/${targetUserId}`)
      .set("Authorization", `Bearer ${adminToken}`);
    expect(res.status).toBe(200);
    expect(res.body.data.id).toBe(targetUserId);
  });

  it("Get user by invalid id → 404", async () => {
    const res = await request(app)
      .get("/api/users/invalid-id-12345")
      .set("Authorization", `Bearer ${adminToken}`);
    expect(res.status).toBe(404);
  });

  it("Update user status → 200", async () => {
    const res = await request(app)
      .patch(`/api/users/${targetUserId}/status`)
      .set("Authorization", `Bearer ${adminToken}`)
      .send({ status: "INACTIVE" });
    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe("INACTIVE");
  });

  it("Update user role → 200", async () => {
    const res = await request(app)
      .patch(`/api/users/${targetUserId}/role`)
      .set("Authorization", `Bearer ${adminToken}`)
      .send({ role: "ANALYST" });
    expect(res.status).toBe(200);
    expect(res.body.data.role).toBe("ANALYST");
  });
});
