import { Router } from "express";

import { UserController } from "./user_controller";
import { PrismaUserRepository } from "./user.repository";

const userRouter = Router();
const prismaRepository = new PrismaUserRepository();
const controller = new UserController(prismaRepository);

userRouter.post("/login", (req, res) => {
  // login user
});

userRouter.post("/register", (req, res) => {
  // register user
});

userRouter.get("/auth", (req, res) => {
  // get Authorization header, parse, return payload
});
