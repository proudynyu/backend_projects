import type { Context } from 'elysia'

import { UserRepository } from "../repositories/user.repository";
import { userService } from "../services/user.service";

export class UserController {
    constructor(
        private userRepository: UserRepository
    ) {}

    public async handle(context: Context) {
        // TODO: add authorization validation service
        // TODO: add validation for params and for body request in case of update
        const request = context.request
        const params = context.params
        const method = request.method

        if (params && params.id) {
            switch (method) {
                case 'GET': 
                    return this.userRepository.getUserById(params.id)
                case 'PUT': {
                    const body = context.body
                    // TODO: add body validation and return error if no body
                    if (!body) return null
                    return this.userRepository.updateUserById(params.id)
                }
                case 'DELETE':
                    return this.userRepository.deleteUserById(params.id)
            }
        }

        return this.userRepository.getUsers()
    }
}

export const userController = new UserController(
    userService
)
