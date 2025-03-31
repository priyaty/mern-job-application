import { StatusCodes } from "http-status-codes";
import Job from "../models/JobModel.js";


export const validatetotalJobs = async (req, res, next) => {
    const totalJobs = await Job.countDocuments({});

    if (totalJobs > 15) {
        return res.status(StatusCodes.BAD_REQUEST).json({ msg: 'Total jobs limit exceeded' });
    }

    next();
}