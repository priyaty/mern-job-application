import User from "../models/UserModel.js"
import { StatusCodes } from "http-status-codes";
import { createJWT } from '../utils/tokenUtils.js';
import CryptoJS from "crypto-js";
import { hashPassword } from "../utils/passwordUtils.js";

export const getAllUsers = async (req, res) => {
    const users = await User.find({});
    res.status(StatusCodes.OK).json({ msg: 'here are the users', users })
}

export const createUser = async (req, res) => {
    const receivedData = req.body.data;

    const bytes = CryptoJS.AES.decrypt(receivedData, process.env.CRYPTO_KEY);
    const decryptedData = JSON.parse(bytes.toString(CryptoJS.enc.Utf8));

    const checkUser = await User.findOne({ email: decryptedData.email});

    if(checkUser){
        return res.status(StatusCodes.CONFLICT).json({ msg: 'This email already exists' })
    }

    const hashedPassword = await hashPassword(decryptedData.password);
    decryptedData.password = hashedPassword;

    const user = await User.create(decryptedData);
    res.status(StatusCodes.OK).json({ msg: 'Thank you for registering with us!!!', user })
}

export const login = async (req, res) => {
    const user = await User.findOne({ email: req.body.email })

    const isMatch = user && req.body.password === user.password;

    if(!isMatch){
        // throw new Error('Invalid user')
        return res.status(404).json({ msg: 'Invalid user id' })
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
        sameSite: 'Strict',
        // path: '/'
        expires: new Date(Date.now() + oneDay)
    });

    res.status(StatusCodes.OK).json({ msg: 'user logged in successfully', userData: {
        id: user._id,
        role: user.userType
    } })
}

export const logout = (req, res) => {
    res.cookie('token', 'logout', {
        httpOnly: true,
        expires: new Date(Date.now())
    });

    res.status(StatusCodes.OK).json({ msg: 'user logged out successfully' })
} 