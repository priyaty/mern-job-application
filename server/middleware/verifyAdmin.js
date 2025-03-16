import { StatusCodes } from "http-status-codes";

export const verifyAdmin = (req, res, next) => {

    if(req.user.userType !== 'admin') {
        return res.status(StatusCodes.FORBIDDEN).json({ msg: 'Access denied' })
    }

    next();
}