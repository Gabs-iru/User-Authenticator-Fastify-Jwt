import { loginAuth } from "@/middlewares/user_auth";
import { FastifyInstance } from "fastify";
import * as Services from '../controllers/users_controllers'


export async function putRoutes(app: FastifyInstance) {
    app.put('/me', {preHandler: loginAuth}, Services.updateUser)
}