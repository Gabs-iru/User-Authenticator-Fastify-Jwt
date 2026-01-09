import fastify from "fastify"
import { getRoutes } from "./routes/get"
import { postLogin, postUsers } from "./routes/post"
import { deleteRoute } from "./routes/delete"
import createApp from "./app"

const port: number = Number(process.env.PORT) || 3333

const server = createApp()

server.listen({ port: port }).then(() => {
    console.log(`O servidor iniciou na porta: ${port}`)
})