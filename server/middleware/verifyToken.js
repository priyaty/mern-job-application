import { StatusCodes } from "http-status-codes";
import jwt from 'jsonwebtoken';

export const verifyToken = (req, res, next) => {
    // console.log('verifytoken', req.cookies.token)
    const token = req.cookies.token;
    
    if(!token) return res.status(StatusCodes.UNAUTHORIZED).json(
        { msg: 'Unauthorized user :(' }
    )

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.decoded = decoded

        next();
    } catch (error) {
        return res.status(StatusCodes.UNAUTHORIZED).json({ msg: 'Unauthorized, invalid token' });
    }
}