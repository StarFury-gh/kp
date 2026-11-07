import { db } from "../../prisma/db";

type Role = "admin" | "user";

interface User {
  id: number;
  email: string;
  role: Role;
}

export interface UserRepository {
  findByEmail(email: string): Promise<User | undefined>;
  create(u: User): Promise<User>;
}

export class PrismaUserRepository implements UserRepository {
  #prisma;
  constructor() {
    this.#prisma = db;
  }
  findByEmail(email: string): Promise<User | undefined> {
    throw new Error("Method not implemented.");
  }
  create(u: User): Promise<User> {
    throw new Error("Method not implemented.");
  }
}
