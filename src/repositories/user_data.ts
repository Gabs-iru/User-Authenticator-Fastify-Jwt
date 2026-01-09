import { Users } from "@/models/users_model";

export const getUsers: Users[] = [{
    id: 1,
    userName: "Gabriel",
    email: "g@gmail"
}]

export const findUsers = async (): Promise<Users[]> => {
    return getUsers
}

export const findUserById = async (id: number)=>{
    return getUsers.find(u => u.id === id)
}

export const insertUser = async (userData: Users) => {
    const user: Users = {
        id: getUsers.length + 1,
        userName: userData.userName,
        email: userData.email
    }
    getUsers.push(user)
    return user
}

export async function findUserByEmail(email: string) {
    return getUsers.find(u => u.email === email) || null
}

export async function deleteUserById(id: number) {
    const index = getUsers.findIndex(u => u.id === id)

    if(index !== -1) getUsers.splice(index, 1)
}

export async function updateUser(id: number, user: Users) {
    const index = getUsers.findIndex(p => p.id === id)

    if(index === -1)return null

    getUsers[index] = {
        ...getUsers[index],
        ...user
    }

    return getUsers[index]
}
