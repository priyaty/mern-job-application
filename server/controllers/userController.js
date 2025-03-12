import { StatusCodes } from "http-status-codes";
import User from "../models/UserModel.js"

export const getCurrentUser = async (req, res) => {
    const user = await User.findOne({ _id: req.params.id });

    if(user){
        const userWithoutPassword = user.toJSON();
        console.log(userWithoutPassword);
        const dataToSend = {
            firstName: userWithoutPassword.firstName,
            lastName: userWithoutPassword.lastName,
            email: userWithoutPassword.email,
            location: userWithoutPassword.location,
            role: userWithoutPassword.role
        }
        res.status(StatusCodes.OK).json({ msg: 'successful', data: dataToSend })
    }else {
        res.status(StatusCodes.BAD_REQUEST).json({ msg: 'invalid user credentails' })
    }
}