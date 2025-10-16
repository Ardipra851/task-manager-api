import { prismaClient } from "../applications/db";
import { ResponseError } from "../errors/response.error";
import {
  toUserResponse,
  UserRequest,
  UserResponse,
} from "../models/user.model";
import { JWT } from "../utils/jwt.util";
import { UserValidation } from "../validations/user.validation";
import { Validation } from "../validations/validate";
import bcrypt from "bcryptjs";

/**
 * Service untuk user
 * Register, login
 */
export class UserService {
  static async register(request: UserRequest): Promise<UserResponse> {
    // Validasi request data
    const registerRequest = Validation.validate(
      UserValidation.REGISTER,
      request
    );
    // Cek apakah email sudah terdaftar
    const emailExists = await prismaClient.user.count({
      where: {
        email: registerRequest.email,
      },
    });
    if (emailExists > 0) {
      throw new ResponseError(400, "Email already exists");
    }
    // Lakukan hasing password
    const hashingPassword = await bcrypt.hash(registerRequest.password, 10);
    // Simpan data registerRequest ke database
    const user = await prismaClient.user.create({
      data: { ...registerRequest, password: hashingPassword },
    });

    // Buat token
    const token = JWT.sign({ id: user.id });

    return {
      ...toUserResponse(user),
      token,
    };
  }

  static async login(request: UserRequest): Promise<UserResponse> {
    // Validasi request data
    const loginRequest = Validation.validate(UserValidation.LOGIN, request);
    // Periksa email apakah terdaftar
    const email = await prismaClient.user.findUnique({
      where: {
        email: loginRequest.email,
      },
    });
    if (!email) {
      throw new ResponseError(403, "Email or password is incorrect");
    }

    // Periksa apakah password sama
    const isPasswordMatch = await bcrypt.compare(
      loginRequest.password,
      email.password
    );
    if (!isPasswordMatch) {
      throw new ResponseError(403, "Email or password is incorrect");
    }

    // Buat token
    const token = JWT.sign({ id: email.id });

    return {
      ...toUserResponse(email),
      token,
    };
  }
}
