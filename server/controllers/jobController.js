import { StatusCodes } from "http-status-codes";
import Job from "../models/JobModel.js";
// import { jobs } from "../server.js";
// import { nanoid } from 'nanoid';

export const getJobs = async (req, res) => {
    // const jobs = await Job.find({});
    // res.status(200).json({ msg: 'all the jobs', jobs })

    try {
        const page = parseInt(req.query.page) || 1;
        const limit = 4;
        const skip = (page - 1) * limit;

        const items = await Job.find().skip(skip).limit(limit);
        const nextItems = await Job.find().skip(skip + limit).limit(1);

        const hasMore = nextItems.length > 0;
        
        res.status(StatusCodes.OK).json({ msg: 'here are the jobs requested', jobs: items, hasMore })
    } catch (error) {
        res.status(StatusCodes.BAD_REQUEST).json({ msg: 'Server Error!!!' })
    }
}

export const createJob = async (req, res) => {
    // TODO: cookie verification is mandatory here. Check if the token is valid when this request is made.
    // Only admin can create a job
    const job = await Job.create(req.body)
    res.status(200).json({ msg: 'Job is successfully added!!!', job })


    // res.status(200).json({ msg: 'data is added'})

    // const { companyName, role } = req.body;
    // if(!companyName || !role){
    //     return res.status(400).json({ msg: 'Incompleted data' })
    // }

    // const id = nanoid(10);
    // const job = { id, companyName, role };
    // jobs.push(job);
    // res.status(200).json({ msg: 'data is added', jobs })
}

export const getSingleJob = async (req, res) => {
    // TODO: cookie verification is mandatory here. Check if the token is valid when this request is made.
    const singleJob = await Job.findOne({ _id: req.params.id });

    // NOTE: Make sure that only an admin can get these jobs since these will be modified
    if(singleJob) {
        const jobDataToSend = {
            companyName: singleJob.companyName,
            role: singleJob.role,
            location: singleJob.location,
            locationType: singleJob.locationType,
            employmentType: singleJob.employmentType,
            seniorityLevel: singleJob.seniorityLevel,
            salary: singleJob.salary,
            topSkills: singleJob.topSkills
        }

        res.status(StatusCodes.OK).json({ msg: 'successful', job: jobDataToSend })
    }else {
        res.status(StatusCodes.NOT_FOUND).json({ msg: 'job not found' });
    }
}

export const updateJob = async (req, res) => {
    // TODO: cookie verification is mandatory here. Check if the token is valid when this request is made.
    // Only admin can update a job

    const jobId = req.params.id;

    const singleJob = await Job.findOne({ _id: jobId });

    if(singleJob) {
        const dataToUpdate = req.body;
        const jobUpdate = await Job.findOneAndUpdate({ _id: jobId }, dataToUpdate, { new: true });

        res.status(StatusCodes.OK).json({ msg: 'Job is successfully updated!!!', job: jobUpdate })
    }else {
        res.status(StatusCodes.NOT_FOUND).json({ msg: 'job not found' })
    }
}

export const deleteJob = async (req, res) => {
    // TODO: cookie verification is mandatory here. Check if the token is valid when this request is made.
    // Only admin can delete a job

    const jobId = req.params.id;
    const job = await Job.findOne({ _id: jobId });

    if(job) {
        await Job.findOneAndDelete({ _id: jobId });
        res.status(StatusCodes.OK).json({ msg: 'Job deleted successfully!!!' })
    }else {
        res.status(StatusCodes.NOT_FOUND).json({ msg: 'Job to delete not found.' })
    }
}