import jwt from "jsonwebtoken";
import type { JwtPayload } from "jsonwebtoken";
import type { Request, Response, NextFunction } from "express";

export const AuthMiddleware = (req: Request, res: Response, next: NextFunction) => {
    
    const token = req.cookies.token;          

    if (!token) {
        return res.status(401).json({ message: "No token provided" });
    }

    try {
        const decoded = jwt.verify(token, "SECRET_KEY") as JwtPayload;
        req.user = { id: decoded.id };

        next();
    } catch (err) {
        return res.status(401).json({ message: "Invalid token" });
    }
};
