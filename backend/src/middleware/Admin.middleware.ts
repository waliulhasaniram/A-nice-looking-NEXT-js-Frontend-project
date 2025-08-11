import { NextFunction, Request, Response } from "express";
import ApiError from "../utils/ApiError";

const AdminMiddleware = (req: Request, res: Response, next: NextFunction) => {
    try {
        // Check if user exists in request
        if (!req.user) {
            throw new ApiError(401, "User not authenticated");
        }

        // Check if user has admin role
        if (req.user.role !== 'ADMIN') {
            throw new ApiError(403, "Access forbidden - Admin privileges required");
        }

        next();
    } catch (error) {
        // Pass error to express error handler instead of throwing
        if (error instanceof ApiError) {
            next(error);
        } else {
            next(new ApiError(500, "Internal server error in admin middleware"));
        }
    }
};

export default AdminMiddleware;