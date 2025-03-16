import { StatusCodes } from "http-status-codes";

export const verifyAdmin = (req, res, next) => {

    if(req.userType !== 'admin') {
        return res.status(StatusCodes.FORBIDDEN).json({ msg: 'Access denied' })
    }

    next();
}