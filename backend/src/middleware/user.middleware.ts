import asyncHandler from "../utils/asyncHandler";
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import ApiError from "../utils/ApiError";
import { getUserById } from "../services/user.services";

declare global {
  namespace Express {
    interface Request {
      user?: any;
    }
  }
}

const verifyToken = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {

    const authHeader = req.header("Authorization");
     const token = req.cookies?.accessToken || (authHeader ? authHeader.replace("Bearer ", "") : null);
     
    if(!token) {
        throw new ApiError(401, "Unauthorized")
    }

    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET!)
    if(!decoded) {
        throw new ApiError(401, "Invalid access token")
    }
    const user = await getUserById((decoded as any).id)
    if(!user) {
        throw new ApiError(401, "Invalid access token")
    }
    (req as any).user = user
    next()
})

export default verifyToken;