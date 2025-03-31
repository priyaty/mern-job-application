import { StatusCodes } from "http-status-codes";
import Job from "../models/JobModel.js";


export const validatetotalJobs = async (req, res, next) => {
    const totalJobs = await Job.countDocuments({});

    if (totalJobs >= 100) {
        return res.status(StatusCodes.BAD_REQUEST).json({ msg: 'Total Jobs limit exceeded. You cannot add any more jobs.' });
    }

    next();
}