import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

export const getEmail = async (email: string) => { 
    return await prisma.user.findUnique({ 
        where: {email} 
    }) 
};

export const createUser = async (username: string, email: string, password: string) => {
    return await prisma.user.create({
        data: {
            username,
            email,
            password: await bcrypt.hash(password, 10)
        }
    })
};

export const saveRefreshToken = async (userId: string, refreshToken: string) => {
    return await prisma.user.update({
        where: {id: userId},
        data: {refreshToken}
    })
}

export const removeRefreshToken = async (userId: string) => {
    return await prisma.user.update({
        where: {id: userId},
        data: {refreshToken: null}
    })
}

export const getUserById = async (id: string) => {
    return await prisma.user.findUnique({
        where: {id:id}
    })
}

