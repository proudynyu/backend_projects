import { Elysia } from "elysia";

import { UserController } from "./controllers";

import { ElysiaValidator, UserService } from "./services"

const userService = new UserService()
const validator = new ElysiaValidator()

const userController = new UserController(
    userService,
    validator
)

const app = new Elysia()
    .get('/', (context) => console.log(context))
    .get("/user/:id?", (context) => {
        return userController.handle(context)
    })
    .put("/user/:id?", (context) => {
        return userController.handle(context)
    })
    .delete("/user/:id?", (context) => {
        return userController.handle(context)
    })
    .listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
