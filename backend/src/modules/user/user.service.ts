import { type UserRepository } from "./user.repository";

import type { RegisterUserDTO, LoginUserDTO } from "./user.model";

export class UserService {
  #repo: UserRepository;
  constructor(repository: UserRepository) {
    this.#repo = repository;
  }
  async register(body: RegisterUserDTO) {}
  async login(body: LoginUserDTO) {}
}
