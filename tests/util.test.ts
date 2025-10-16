import { prismaClient } from "../src/applications/db";
import bcrypt from "bcryptjs";

export const createOneUser = async () => {
  await prismaClient.user.create({
    data: {
      id: 1,
      first_name: "Gilang",
      last_name: "Ardi",
      email: "test123@test.com",
      password: await bcrypt.hash("123456", 10),
    },
  });
};

export const loginUtil = async () => {
  await prismaClient.user.create({
    data: {
      id: 10,
      first_name: "Gilang",
      last_name: "Ardi",
      email: "gilangardi@test.com",
      password: await bcrypt.hash("123456", 10),
    },
  });
};

export const deleteMany = async () => {
  await prismaClient.task.deleteMany();
  await prismaClient.user.deleteMany();
};

export const createTasks = async () => {
  for (let i = 0; i < 10; i++) {
    await prismaClient.task.create({
      data: {
        title: `Task ${i}`,
        description: `Task ${i} description`,
        status: "PENDING",
        userId: 1,
      },
    });
  }
};

export const createOneTask = async (id: number) => {
  await prismaClient.task.create({
    data: {
      id: id,
      title: "Task 1",
      description: "Task 1 description",
      status: "PENDING",
      userId: 1,
    },
  });
};
