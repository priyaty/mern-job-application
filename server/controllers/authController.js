import User from "../models/UserModel.js";
import { StatusCodes } from "http-status-codes";
import { createJWT } from "../utils/tokenUtils.js";
import { comparePassword, hashPassword } from "../utils/passwordUtils.js";

export const register = async (req, res) => {
  const receivedData = req.body;
  const checkUser = await User.findOne({ email: receivedData.email });

  const totalUsers = await User.countDocuments();

  if (checkUser) {
    return res
      .status(StatusCodes.CONFLICT)
      .json({ msg: "This email already exists" });
  }

  const hashedPassword = await hashPassword(receivedData.password);
  receivedData.password = hashedPassword;

  let userData = { ...receivedData, aboutMe: "" };

  if (totalUsers === 0) {
    userData = { ...receivedData, userType: "admin", aboutMe: "" };
  }

  const user = await User.create(userData);
  res
    .status(StatusCodes.OK)
    .json({ msg: "Thank you for registering with us!!!", user });
};

export const login = async (req, res) => {
  const user = await User.findOne({ email: req.body.email });

  try {
    const isMatch =
      user && (await comparePassword(req.body.password, user.password));

    if (!isMatch) {
      // throw new Error('Invalid user')
      return res.status(StatusCodes.NOT_FOUND).json({ msg: "Invalid User. Please try again." });
    }

    // create token
    // create token validity duration
    // create cookie to be sent to the client

    const accessToken = createJWT({ userId: user._id, type: user.userType });
    const refreshToken = createJWT({ userId: user._id, type: user.userType }, '1d');

    // const oneDay = 60 * 60 * 24 * 1000;

    res.cookie("token", accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", // Set to false for localhost
      // secure: true,           // only for render
      maxAge: 900000,
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      // sameSite: "none",           // only for render
      path: '/',
      // domain: ".onrender.com"  // Allow subdomains to share the cookie
    });

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", // Set to false for localhost
      // secure: true,           // only for render
      maxAge: 604800000,
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      // sameSite: "none",           // only for render
      path: '/',
      // domain: ".onrender.com"  // Allow subdomains to share the cookie
    });

    res.status(StatusCodes.OK).json({
      msg: "user logged in successfully",
    });
  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ message: 'Login Error' })
  }
};

export const logout = (req, res) => {
  res.clearCookie('token', { path: '/' });
  res.clearCookie('refreshToken', { path: '/' });

  res.status(StatusCodes.OK).json({ msg: "user logged out successfully" });
};
