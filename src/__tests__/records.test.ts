import request from "supertest";
import app from "../app";

describe("Records Module", () => {
  let adminToken = "";
  let viewerToken = "";
  let recordId = "";

  beforeAll(async () => {
    // 1. Setup Admin
    const adminEmail = `admin_rec_${Date.now()}@example.com`;
    await request(app).post("/api/auth/register").send({
      username: "Admin Rec",
      email: adminEmail,
      password: "password123",
      role: "ADMIN",
    });
    const adminLogin = await request(app).post("/api/auth/login").send({
      email: adminEmail,
      password: "password123",
    });
    adminToken = adminLogin.body.data.token;

    // 2. Setup Viewer
    const viewerEmail = `viewer_rec_${Date.now()}@example.com`;
    await request(app).post("/api/auth/register").send({
      username: "Viewer Rec",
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

  it("Create record as ADMIN → 201", async () => {
    const res = await request(app)
      .post("/api/records")
      .set("Authorization", `Bearer ${adminToken}`)
      .send({
        amount: 1500.5,
        type: "INCOME",
        category: "Salary",
        date: new Date().toISOString(),
        notes: "Monthly salary",
      });
    expect(res.status).toBe(201);
    recordId = res.body.data.id;
  });

  it("Create record as VIEWER → 403", async () => {
    const res = await request(app)
      .post("/api/records")
      .set("Authorization", `Bearer ${viewerToken}`)
      .send({
        amount: 50,
        type: "EXPENSE",
        category: "Food",
        date: new Date().toISOString(),
      });
    expect(res.status).toBe(403);
  });

  it("Get all records → 200", async () => {
    const res = await request(app)
      .get("/api/records")
      .set("Authorization", `Bearer ${adminToken}`);
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.data)).toBe(true);
  });

  it("Get all records with filters → 200", async () => {
    const res = await request(app)
      .get("/api/records?type=INCOME&category=Salary")
      .set("Authorization", `Bearer ${adminToken}`);
    expect(res.status).toBe(200);
  });

  it("Get record by id → 200", async () => {
    const res = await request(app)
      .get(`/api/records/${recordId}`)
      .set("Authorization", `Bearer ${adminToken}`);
    expect(res.status).toBe(200);
    expect(res.body.data.id).toBe(recordId);
  });

  it("Get record by invalid id → 404", async () => {
    const res = await request(app)
      .get("/api/records/invalid_record_id")
      .set("Authorization", `Bearer ${adminToken}`);
    expect(res.status).toBe(404);
  });

  it("Update record → 200", async () => {
    const res = await request(app)
      .patch(`/api/records/${recordId}`)
      .set("Authorization", `Bearer ${adminToken}`)
      .send({ amount: 2000.0 });
    expect(res.status).toBe(200);
    expect(res.body.data.amount).toBe(2000.0);
  });

  it("Delete record → 200", async () => {
    const res = await request(app)
      .delete(`/api/records/${recordId}`)
      .set("Authorization", `Bearer ${adminToken}`);
    expect(res.status).toBe(200);
  });

  it("Verify deleted record not returned → 404", async () => {
    const res = await request(app)
      .get(`/api/records/${recordId}`)
      .set("Authorization", `Bearer ${adminToken}`);
    expect(res.status).toBe(404);
  });
});
