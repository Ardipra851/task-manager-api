import request from "supertest";
import app from "../src/applications/app";
import {
  createOneTask,
  createOneUser,
  createTasks,
  deleteMany,
} from "./util.test";
import logger from "../src/applications/logging";
import { prismaClient } from "../src/applications/db";

describe("Create Task", () => {
  beforeEach(createOneUser);
  afterEach(deleteMany);
  it("Should create a task", async () => {
    const login = await request(app).post("/api/auth/login").send({
      email: "test123@test.com",
      password: "123456",
    });
    const response = await request(app)
      .post("/api/tasks")
      .set({
        Authorization: `Bearer ${login.body.token}`,
      })
      .send({
        title: "Task 1",
        description: "Task 1 description",
        status: "PENDING",
      });
    logger.debug(response.body);
    expect(response.status).toBe(201);
    expect(response.body.title).toBe("Task 1");
    expect(response.body.description).toBe("Task 1 description");
    expect(response.body.status).toBe("PENDING");
  });
});

describe("Get all task", () => {
  beforeEach(async () => {
    await createOneUser();
    await createTasks();
  });
  afterEach(deleteMany);
  it("Should create a task", async () => {
    const login = await request(app).post("/api/auth/login").send({
      email: "test123@test.com",
      password: "123456",
    });

    const response = await request(app)
      .get("/api/tasks")
      .set({
        Authorization: `Bearer ${login.body.token}`,
      })
      .send();
    logger.debug(response.body);
    expect(response.status).toBe(200);
  });
});

describe("Get task by Id", () => {
  beforeEach(async () => {
    await createOneUser();
    await createTasks();
  });
  afterEach(deleteMany);
  it("Should get a task", async () => {
    const task = await prismaClient.task.findFirst({
      where: {
        userId: 1,
      },
    });
    const taskId = task?.id;
    const login = await request(app).post("/api/auth/login").send({
      email: "test123@test.com",
      password: "123456",
    });
    const response = await request(app)
      .get(`/api/tasks/${taskId}`)
      .set({
        Authorization: `Bearer ${login.body.token}`,
      })
      .send();
    logger.debug(response.body);
    expect(response.status).toBe(200);
  });
});

describe("Update task by Id", () => {
  beforeEach(async () => {
    await createOneUser();
    await createOneTask(1);
  });
  afterEach(deleteMany);
  it("Should update a task", async () => {
    const login = await request(app).post("/api/auth/login").send({
      email: "test123@test.com",
      password: "123456",
    });
    const response = await request(app)
      .put(`/api/tasks/1`)
      .set({
        Authorization: `Bearer ${login.body.token}`,
      })
      .send({
        title: "Berenang",
        description: "Task 1 description",
        status: "COMPLETED",
      });
    logger.debug(response.body);
    expect(response.status).toBe(200);
  });
});

describe("Delete task by Id", () => {
  beforeEach(async () => {
    await createOneUser();
    await createOneTask(2);
  });
  afterEach(deleteMany);
  it("Should update a task", async () => {
    const login = await request(app).post("/api/auth/login").send({
      email: "test123@test.com",
      password: "123456",
    });
    const response = await request(app)
      .delete(`/api/tasks/2`)
      .set({
        Authorization: `Bearer ${login.body.token}`,
      })
      .send();
    logger.debug(response.body);
    expect(response.status).toBe(200);
  });
});
