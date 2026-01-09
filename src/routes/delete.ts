import { loginAuth } from "@/middlewares/user_auth";
import { FastifyInstance } from "fastify";
import * as Services from '../controllers/users_controllers'



export async function deleteRoute(app: FastifyInstance) {
    app.delete('/users/:id', { preHandler: loginAuth }, Services.deleteUserController)
}