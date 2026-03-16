import { CONSTANTS, MsgRespose } from "../utils/constants"
import { UserEntity } from "../dto/user.dto"
import { UserRepository } from "../repositories/user.repository"

export class UserService implements UserRepository {
    constructor() {}

    public async getListOfUsers(ids: string[]): Promise<UserEntity[]> {
        console.log({ ids })
        return [{
            id: "1",
            email: "john@doe.com",
            name: "Joe Doe"
        }]
    }

    public async getUsers(): Promise<UserEntity[]> {
        return [{
            id: "1",
            email: "john@doe.com",
            name: "Joe Doe"
        }]
    }

    public async getUserById(id: string): Promise<UserEntity> {
        return {
            id,
            email: "john@doe.com",
            name: "Joe Doe"
        }
    }

    public async updateUserById(id: string): Promise<UserEntity> {
        return {
            id,
            email: "john@doe.com",
            name: "Joe Doe"
        }
    }

    public async deleteUserById(id: string): Promise<MsgRespose> {
        return {
            msg: "User was deleted: " + id,
            status: CONSTANTS.status.success
        }
    }
}

export const userService = new UserService()
