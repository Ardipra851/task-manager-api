import { User } from "@prisma/client";

export type UserResponse = {
  first_name: string;
  last_name?: string;
  email: string;
  token?: string;
};

export type UserRequest = {
  first_name: string;
  last_name?: string | "";
  email: string;
  password: string;
};

export function toUserResponse(user: User): UserResponse {
  return {
    first_name: user.first_name,
    last_name: user.last_name || "",
    email: user.email,
  };
}
