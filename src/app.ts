import fastify from "fastify"
import { getRoutes } from "./routes/get"
import { postLogin, postUsers } from "./routes/post"
import { deleteRoute } from "./routes/delete"
import { putRoutes } from "./routes/put"



export default function createApp(){
    const app = fastify()
    
    app.register(getRoutes)
    app.register(postUsers)
    app.register(postLogin)
    app.register(deleteRoute)
    app.register(putRoutes)

    return app
}