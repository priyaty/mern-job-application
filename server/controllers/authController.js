import User from "../models/UserModel.js"
import { StatusCodes } from "http-status-codes";
import { createJWT } from '../utils/tokenUtils.js';
import { comparePassword, hashPassword } from "../utils/passwordUtils.js";

// export const getAllUsers = async (req, res) => {
//     const users = await User.find({});
//     res.status(StatusCodes.OK).json({ msg: 'here are the users', users })
// }

export const register = async (req, res) => {
    const receivedData = req.body;
    const checkUser = await User.findOne({ email: receivedData.email});

    const totalUsers = await User.countDocuments();

    if(checkUser){
        return res.status(StatusCodes.CONFLICT).json({ msg: 'This email already exists' })
    }

    const hashedPassword = await hashPassword(receivedData.password);
    receivedData.password = hashedPassword;

    let userData = {...receivedData, aboutMe: ""};

    if(totalUsers === 0) {
        userData = {...receivedData, userType: 'admin', aboutMe: ""}
    }

    const user = await User.create(userData);
    res.status(StatusCodes.OK).json({ msg: 'Thank you for registering with us!!!', user })
}

export const login = async (req, res) => {
    const user = await User.findOne({ email: req.body.email })

    const isMatch =
      user && (await comparePassword(req.body.password, user.password));

    if(!isMatch){
        // throw new Error('Invalid user')
        return res.status(404).json({ msg: 'Invalid User. Please try again.' })
    }

    // create token
    // create token validity duration
    // create cookie to be sent to the client

    const token = createJWT({ userId: user._id, type: user.userType });
    const oneDay = 60 * 60 * 24 * 1000;
    // res.cookie('token', token, {
    //     httpOnly: true,
    //     secure: process.env.NODE_ENV === 'production',
    //     // sameSite: 'Strict',
    //     expires: new Date(Date.now() + oneDay)
    // })
    res.cookie('token', token, {
        httpOnly: true,
        secure: false, // Set to false for localhost
        sameSite: 'Lax',
        path: '/',
        // maxAge: 24 * 60 * 60 * 1000
        expires: new Date(Date.now() + oneDay)
    });

    console.log("🚀 Cookie Set:", res.getHeaders()["set-cookie"]);

    const userWithoutPassword = user.toJSON();

    const profileDataToSend = {
        id: userWithoutPassword._id,
        firstName: userWithoutPassword.firstName,
        lastName: userWithoutPassword.lastName,
        email: userWithoutPassword.email,
        location: userWithoutPassword.location,
        role: userWithoutPassword.role,
        aboutMe: userWithoutPassword.aboutMe
    }
    
    res.status(StatusCodes.OK).json({ msg: 'user logged in successfully', data: {
        userData: {
            id: user._id,
            userType: user.userType,
        },
        profileData: profileDataToSend
    }})
}

export const logout = (req, res) => {
    res.cookie('token', 'logout', {
        httpOnly: true,
        expires: new Date(Date.now())
    });

    res.status(StatusCodes.OK).json({ msg: 'user logged out successfully' })
} 