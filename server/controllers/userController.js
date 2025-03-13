import { StatusCodes } from "http-status-codes";
import User from "../models/UserModel.js"
import { hashPassword } from "../utils/passwordUtils.js";

export const getCurrentUser = async (req, res) => {
    const user = await User.findOne({ _id: req.params.id });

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
        res.status(StatusCodes.NOT_FOUND).json({ msg: 'invalid user credentails' })
    }
}

export const updateUser = async (req, res) => {
    const userData = req.body;
    const userId = req.params.id;
    const user = await User.findOne({ _id: req.params.id });

    // TODO: Cookie verification pending
    // TODO: If cookie is valid, allow the update else send a error response and logout the user on the client side

    // console.log("token", req.cookies)

    if(user){
        const dataToUpdate = userData;
        
        const userUpdate = await User.findOneAndUpdate({ _id: userId }, dataToUpdate, { new: true } );
        
        res.status(StatusCodes.OK).json({ user: userUpdate, msg: 'User data successfully updated!!!' });
    }else {
        res.status(StatusCodes.NOT_FOUND).json({ msg: 'user not found' });
    }
}

export const deleteUser = async (req, res) => {
    // TODO: cookie verification is mandatory here

    const userId = req.params.id;
    const user = await User.findOne({ _id: userId });

    if(user){
        await User.findOneAndDelete({ _id: userId });
        res.status(StatusCodes.OK).json({ msg: 'Account has been deleted successfully' })
    }else {
        res.status(StatusCodes.NOT_FOUND).json({ msg: 'user not found' });
    }

}

export const changePassword = async (req, res) => {

    const userId = req.params.id;
    
    try {
        const hashedPassword = await hashPassword(req.body.confirmPassword);

        const user = await User.findOneAndUpdate({ _id: userId }, {
            password: hashedPassword
        }, { new: true });
        
        res.status(StatusCodes.OK).json({ msg: 'New Password Updated Successfully!!!' })
    }catch (error) {
        res.status(StatusCodes.BAD_GATEWAY).json({ msg: 'User Not found' });
    }
}