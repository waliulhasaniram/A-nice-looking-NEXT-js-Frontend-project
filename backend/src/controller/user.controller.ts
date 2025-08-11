import { Request, Response } from 'express';
import asyncHandler from '../utils/asyncHandler';
import ApiResponse from '../utils/ApiResponse';
import ApiError from '../utils/ApiError';
import { getEmail, createUser, getUserById, saveRefreshToken, removeRefreshToken } from '../services/user.services';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const createNewUser = asyncHandler(async (req: Request, res: Response) => {
    const {username, email, password} = req.body;
    if(!username || !email || !password) {
        throw new ApiError(400, "All fields are required")
    }
    const existingUser = await getEmail(email);
    if(existingUser) {
        throw new ApiError(409, "Email already exists")
    }
    const user = await createUser(username, email, password);
    if(!user){
        throw new ApiError(500, "Something went wrong, can't create user")
    }
    return res.status(201).json(new ApiResponse(201, user, "User created successfully"))
})

const logInUser = asyncHandler(async (req: Request, res: Response) => {
    const {email, password} = req.body
    const userExists = await getEmail(email);
    if(!userExists){
        throw new ApiError(404, "User not found")
    }
    const passwordMatch = await bcrypt.compare(password, userExists.password);
    if(!passwordMatch){
        throw new ApiError(401, "Invalid password")
    }
    const accessToken = jwt.sign({ id: String(userExists.id) }, process.env.ACCESS_TOKEN_SECRET as string, {expiresIn: '1d'})
    const refreshToken = jwt.sign({ id: String(userExists.id) }, process.env.REFRESH_TOKEN_SECRET as string, {expiresIn: '10d'})

    userExists.refreshToken = refreshToken;
    await saveRefreshToken(userExists.id, refreshToken);

    const option = {
        httpOnly: true,
        secure: true
    }

    return res.cookie('accessToken', accessToken, option)
    .cookie('refreshToken', refreshToken, option)
    .status(200).json(new ApiResponse(200, {accessToken, refreshToken}, "this is logIn user"))
})

const getUserData = asyncHandler(async (req: Request, res: Response) => {
    const userId = req.user.id;
    const user = await getUserById(userId);
    if(!user){
        throw new ApiError(404, "User not found")
    }
    return res.status(200).json(new ApiResponse(200, user, "User data fetched successfully"))
})

const logOutUser = asyncHandler(async (req: Request, res: Response) => {
    const userId = req.user.id;
    await removeRefreshToken(userId);

    res.clearCookie('accessToken');
    res.clearCookie('refreshToken');
    res.status(200).json(new ApiResponse(200, {}, "logout successful"))
})

const UserController = {createNewUser, logInUser, logOutUser, getUserData}

export default UserController;
