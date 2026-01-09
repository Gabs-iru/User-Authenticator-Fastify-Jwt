import { FastifyReply, FastifyRequest } from 'fastify'

export async function isAuth(
  req: FastifyRequest,
  rep: FastifyReply
) {
  const auth = req.headers['token']

  if (!auth || auth !== 'teste') {
    return rep.status(401).send({ message: 'Unauthorized' })
  }
}