import fastify from 'fastify';
import * as usersRepository from '../repositories/user_data'
import { Users } from "@/models/users_model";



export async function getUsersService() {
    const data = await usersRepository.findUsers()

    if(!data){
         throw new Error('Erro ao buscar usuários')
    }
    return data
}

export async function getUserByIdService(id: number) {
  if (!id) {
    throw new Error('Dados inválidos para criação do usuário')
  }
  const user = await usersRepository.findUserById(id)

  return user
}


export async function createUserService(user: Users): Promise<Users> {
  if (!user.userName || !user.email) {
    throw new Error('Dados inválidos para criação do usuário')
  }

  await usersRepository.insertUser(user)

  return user
}

export async function validateLoginService(email: string) {
  const user = await usersRepository.findUserByEmail(email)

  if (!user) {
    throw new Error('Usuário inválido')
  }

  return user
}

export async function deleteUserByIdService(id: number) {
  if(id){
    return await usersRepository.deleteUserById(id), {message:'User Deleted'}
  }return {message: "Invalid Id!"}

}

export async function updateUserService(id: number, dados: Users) {
  const user = await usersRepository.findUserById(id)
  if(user){
    return await usersRepository.updateUser(id, dados), {message: 'Usuario atualizado'}
  }
  return {message: "Invalid Id!"}
}