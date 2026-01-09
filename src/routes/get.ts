import { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import { loginAuth } from "@/middlewares/user_auth";
import * as Services from '../controllers/users_controllers'



export async function getRoutes(app: FastifyInstance) {
    app.get('/', (req, res) => {
        return { message: "Faça login para acessar a pagina!" }
    })

    app.get('/users', { preHandler: loginAuth }, Services.getUsersController)

    app.get('/users/:id', { preHandler: loginAuth }, Services.getUsersByIdController)
    
    app.get('/me', { preHandler: loginAuth }, Services.getMeControlller)

}


