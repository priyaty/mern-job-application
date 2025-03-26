import { StatusCodes } from "http-status-codes";
import jwt from 'jsonwebtoken';
import { createJWT } from "../utils/tokenUtils.js";

export const verifyToken = (req, res, next) => {

    const { token, refreshToken } = req.cookies;

    const jwtSecret = process.env.JWT_SECRET;

    try {
        const decoded = jwt.verify(token, jwtSecret);

        req.decoded = decoded;

        next();
    } catch {
        try {
            const decodedRefresh = jwt.verify(refreshToken, jwtSecret);
            const newAccessToken = createJWT(decodedRefresh, jwtSecret);

            res.cookie('token', newAccessToken, {
                httpnly: true,
                maxAge: 900000,
                path: '/'
            });

            req.decoded = decodedRefresh;
        } catch {
            res.clearCookie('token', { path: '/' });
            res.clearCookie('refreshToken', { path: '/' });

            return res.status(StatusCodes.UNAUTHORIZED).json({ isAuthenticated: false, cookieReceived: req.cookies })
        }
    }
}