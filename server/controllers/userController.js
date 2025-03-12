import { StatusCodes } from "http-status-codes";
import User from "../models/UserModel.js"

export const getCurrentUser = async (req, res) => {
    const user = await User.findOne({ _id: req.params.id });
    console.log("token", req.cookies)

    if(user){
        const userWithoutPassword = user.toJSON();

        const dataToSend = {
            firstName: userWithoutPassword.firstName,
            lastName: userWithoutPassword.lastName,
            email: userWithoutPassword.email,
            location: userWithoutPassword.location,
            role: userWithoutPassword.role,
            aboutMe: userWithoutPassword.aboutMe
        }
        res.status(StatusCodes.OK).json({ msg: 'successful', data: dataToSend })
    }else {
        res.status(StatusCodes.BAD_REQUEST).json({ msg: 'invalid user credentails' })
    }
}

export const updateUser = async (req, res) => {
    const userData = req.body;
    const userId = req.params.id;
    // const token = req.cookies.token;
    const user = await User.findOne({ _id: req.params.id });

    // TODO: Cookie verification pending

    // console.log("token", req.cookies)

    if(user){
        const dataToUpdate = userData;
        
        const userUpdate = await User.findOneAndUpdate({ _id: userId }, dataToUpdate, { new: true } );
        
        res.status(StatusCodes.OK).json({ user: userUpdate, msg: 'User data successfully updated!!!' });
    }else {
        res.status(StatusCodes.BAD_REQUEST).json({ msg: 'user not found' });
    }
}