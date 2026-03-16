import { UserEntity } from "../dto/user.dto";

export abstract class UserRepository {
    abstract getUsers(): Promise<UserEntity[]>;
    abstract getUserById(id: string): Promise<UserEntity>;
    abstract getListOfUsers(ids: string[]): Promise<UserEntity[]>;
    abstract updateUserById(id: string): Promise<UserEntity>
    abstract deleteUserById(id: string): Promise< { msg: string; status: string }>
}
