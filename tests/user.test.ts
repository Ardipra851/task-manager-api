import request from "supertest";
import app from "../src/applications/app";
import { createOneUser, deleteMany, loginUtil } from "./util.test";
import logger from "../src/applications/logging";

describe("Register User", () => {
  afterEach(deleteMany);
  it("Should register a user", async () => {
    const response = await request(app).post("/api/auth/register").send({
      first_name: "Gilang",
      last_name: "Ardi",
      email: "gilangardi@gmail.com",
      password: "123456",
    });
    logger.debug(response.body);
    expect(response.status).toBe(201);
    expect(response.body.first_name).toBe("Gilang");
    expect(response.body.last_name).toBe("Ardi");
    expect(response.body.email).toBe("gilangardi@gmail.com");
    expect(response.body.token).toBeDefined();
  });
});

describe("Login User", () => {
  beforeEach(loginUtil);
  afterEach(deleteMany);
  it("Should login a user", async () => {
    const response = await request(app).post("/api/auth/login").send({
      email: "gilangardi@test.com",
      password: "123456",
    });
    logger.debug(response.body);
    expect(response.status).toBe(200);
    expect(response.body.first_name).toBe("Gilang");
    expect(response.body.last_name).toBe("Ardi");
    expect(response.body.email).toBe("gilangardi@test.com");
    expect(response.body.token).toBeDefined();
  });
});
