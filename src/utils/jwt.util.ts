import jwt from "jsonwebtoken";
export interface Payload {
  id: number;
}
export class JWT {
  static sign(payload: Payload) {
    return jwt.sign(payload, process.env.JWT_SECRET as string, {
      expiresIn: "7d",
    });
  }

  static verify(token: string): Payload {
    return jwt.verify(token, process.env.JWT_SECRET as string) as Payload;
  }
}
