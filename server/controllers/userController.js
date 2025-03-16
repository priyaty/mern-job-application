import { StatusCodes } from "http-status-codes";
import User from "../models/UserModel.js"
import { hashPassword } from "../utils/passwordUtils.js";

export const getCurrentUser = async (req, res) => {
    try {
        const user = await User.findOne({ _id: req.decoded.userId });
        if (!user) return res.status(StatusCodes.NOT_FOUND).json({ message: 'User not found' });

        const dataToSend = {
            userData: {
                id: user._id,
                userType: user.userType
            },
            profileData: {
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                location: user.location,
                role: user.role,
                aboutMe: user.aboutMe
            }
        }

        res.status(StatusCodes.OK).json({ msg: 'successful', data: dataToSend })
        
    } catch(error) {
        res.status(StatusCodes.UNAUTHORIZED).json({ msg: 'Unauthorized' });
    }
}

export const updateUser = async (req, res) => {

    // TODO: Cookie verification pending
    // TODO: If cookie is valid, allow the update else send a error response and logout the user on the client side

    try {
        const userId = req.decoded.userId;
        const userData = req.body;

        const user = await User.findOne({ _id: userId });
        if(!user) return res.status(StatusCodes.NOT_FOUND).json({ msg: 'user not found' });

        const dataToUpdate = userData;
        const userUpdate = await User.findOneAndUpdate({ _id: userId }, dataToUpdate, { new: true } );
        
        res.status(StatusCodes.OK)
        .json({ user: userUpdate, msg: 'User data successfully updated!!!' });
    } catch(error) {
        res.status(StatusCodes.UNAUTHORIZED).json({ msg: 'Unauthorized' });
    }
}

export const deleteUser = async (req, res) => {
    // TODO: cookie verification is mandatory here

    // const userId = req.params.id;
    // const user = await User.findOne({ _id: userId });

    // if(user){
    //     await User.findOneAndDelete({ _id: userId });
    //     res.status(StatusCodes.OK).json({ msg: 'Account has been deleted successfully' })
    // }else {
    //     res.status(StatusCodes.NOT_FOUND).json({ msg: 'user not found' });
    // }

    try {
        const userId = req.decoded.userId;

        const user = await User.findOne({ _id: userId });

        if(!user) return res.status(StatusCodes.NOT_FOUND).json({ msg: 'user not found' });

        await User.findOneAndDelete({ _id: userId });
        res.status(StatusCodes.OK).json({ msg: 'Account has been deleted successfully' })

    } catch(error) {
        res.status(StatusCodes.UNAUTHORIZED).json({ msg: 'Unauthorized' });
    }

}

export const changePassword = async (req, res) => {

    const userId = req.params.id;
    
    try {
        const hashedPassword = await hashPassword(req.body.confirmPassword);

        await User.findOneAndUpdate({ _id: userId }, {
            password: hashedPassword
        }, { new: true });
        
        res.status(StatusCodes.OK).json({ msg: 'New Password Updated Successfully!!!' })
    }catch (error) {
        res.status(StatusCodes.BAD_GATEWAY).json({ msg: 'User Not found' });
    }
}