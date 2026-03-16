import { ValidatorRepository } from "../repositories/validator.repository";

export class ZodValidator implements ValidatorRepository {
    validateUserUpdateBody(body: unknown): boolean {
        console.log('TODO: create the validator', { body })
        return true
    }
}

export const zodValidator = new ZodValidator()
