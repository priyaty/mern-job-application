import { StatusCodes } from "http-status-codes";
import User from "../models/UserModel.js"
import { hashPassword } from "../utils/passwordUtils.js";

export const getCurrentUser = async (req, res) => {
    try {
        const user = req.user;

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

        res.status(StatusCodes.OK).json({ msg: 'successful', data: dataToSend, isAuthenticated: true, cookieValue: req.cookies})
        
    } catch(error) {
        res.status(StatusCodes.UNAUTHORIZED).json({ msg: 'Unauthorized', isAuthenticated: false, cookieValue: req.cookies });
    }
}

export const updateUser = async (req, res) => {

    try {
        const userData = req.body;
        const userId = req.user._id;

        const dataToUpdate = userData;
        const userUpdate = await User.findOneAndUpdate({ _id: userId }, dataToUpdate, { new: true } );
        
        res.status(StatusCodes.OK)
        .json({ user: userUpdate, msg: 'User data successfully updated!!!' });
    } catch(error) {
        res.status(StatusCodes.UNAUTHORIZED).json({ msg: 'Unauthorized' });
    }
}

export const deleteUser = async (req, res) => {
    try {
        const userId = req.user._id;

        const response = await User.findOneAndDelete({ _id: userId });
        res.status(StatusCodes.OK).json({ msg: 'Account has been deleted successfully' })

    } catch(error) {
        res.status(StatusCodes.UNAUTHORIZED).json({ msg: 'Unauthorized' });
    }

}

export const changePassword = async (req, res) => {
    
    try {
        const userId = req.user._id;

        const hashedPassword = await hashPassword(req.body.confirmPassword);

        await User.findOneAndUpdate({ _id: userId }, {
            password: hashedPassword
        }, { new: true });
        
        res.status(StatusCodes.OK).json({ msg: 'New Password Updated Successfully!!!' })
    }catch (error) {
        res.status(StatusCodes.BAD_GATEWAY).json({ msg: 'User Not found' });
    }
}