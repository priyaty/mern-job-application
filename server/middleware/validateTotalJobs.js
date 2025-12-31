import { StatusCodes } from "http-status-codes";
import Job from "../models/JobModel.js";
import User from "../models/UserModel.js";


export const validatetotalJobs = async (req, res, next) => {
    const totalJobs = await Job.countDocuments({});

    if (totalJobs >= 100) {
        return res.status(StatusCodes.BAD_REQUEST).json({ msg: 'Total Jobs limit exceeded. You cannot add any more jobs.' });
    }

    next();
}

export const validatetotalUsers = async (req, res, next) => {
    const totalUsers = await User.countDocuments({});

    if (totalUsers >= 20) {
        return res.status(StatusCodes.BAD_REQUEST).json({ msg: 'Total Users limit exceeded. You cannot add any more users. Please delete any existing accounts to proceed.' });
    }

    next();
}