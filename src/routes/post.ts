import { FastifyInstance } from "fastify";
import * as Services from '../controllers/users_controllers'



export async function postUsers(app: FastifyInstance) {
    app.post('/users', Services.createUserController)
}

export async function postLogin(app: FastifyInstance) {
    app.post('/login', Services.validateLoginController)
}