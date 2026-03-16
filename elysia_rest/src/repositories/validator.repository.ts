export abstract class ValidatorRepository {
    abstract validateUserUpdateBody(body: unknown): boolean
}
