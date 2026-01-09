import { FastifyReply, FastifyRequest } from 'fastify';
import jwt from "jsonwebtoken";
import { Users } from '@/models/users_model';


const secret = process.env.SECRET_KEY as string

export async function createToken(user: Users) {
    if (!secret) {
        throw new Error('SECRET_KEY não definida')
    }

    return jwt.sign(
        { id: user.id, email: user.email },
        secret,
        { expiresIn: '1h' }
    )
}

export async function loginAuth(req: any, rep: FastifyReply) {
    const token = req.headers.authorization

    if (!token) {
        return rep.status(401).send({ message: 'Token não enviado' })
    }

    try {
        const decoded = jwt.verify(token, secret)

        req.user = decoded
    } catch {
        return rep.status(401).send({ message: 'Token inválido' })
    }
}