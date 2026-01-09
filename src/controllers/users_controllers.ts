import { FastifyReply, FastifyRequest } from "fastify"
import * as services from '../services/user_services'
import { Users } from "@/models/users_model"
import { createToken } from "@/middlewares/user_auth"


export async function createUserController(req: FastifyRequest<{ Body: Users }>, rep: FastifyReply) {
    const user: Users = req.body

    const postUser = await services.createUserService(user)
    rep.status(201).send(postUser)
}

export async function getUsersController(req: any, rep: FastifyReply) {
    const user = req.body
    const httpResponse = await services.getUsersService()

    rep.status(200).send(httpResponse)
}

export async function getUsersByIdController(req: any, rep: FastifyReply){
  const id = parseInt(req.params.id)
  const user = await services.getUserByIdService(id)

  rep.status(200).send(user)
}


export async function validateLoginController(req: FastifyRequest<{ Body: Users }>, rep: FastifyReply) {
    const user = await services.validateLoginService(req.body.email)

    if (!user) {
    return rep.status(401).send({ message: 'Usuário inválido' })
    }
    const token = await createToken(user)
    
    rep.status(200).send({token})
    
}

export async function deleteUserController(
  req: FastifyRequest,
  rep: FastifyReply
) {
  const { id } = req.params as { id: string }

  const numericId = Number(id)
  if (isNaN(numericId)) {
    return rep.status(400).send({ message: 'ID inválido' })
  }

  const result = await services.deleteUserByIdService(numericId)
  return rep.send(result)
}

export async function getMeControlller(req: any, rep:FastifyReply) {
  const userId = req.user.id
  
  const user = await services.getUserByIdService(userId)

  rep.send(user)
}

export async function updateUser(req: any, rep:FastifyReply){
  const userId = req.user.id
  const user = req.body

  const userAtt = services.updateUserService(userId, user)

  rep.send(userAtt)
}