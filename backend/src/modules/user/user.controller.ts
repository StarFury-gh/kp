import type { RegisterUserDTO, LoginUserDTO } from "./user.model";
import { UserService } from "./user.service";

export class UserController {
  #service: UserService;
  constructor(service: UserService) {
    this.#service = service;
  }

  async register(body: RegisterUserDTO) {}
  async login(body: LoginUserDTO) {}
}
