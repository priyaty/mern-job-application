import Job from "../models/JobModel.js";
// import { jobs } from "../server.js";
// import { nanoid } from 'nanoid';

export const getJobs = async (req, res) => {
    // res.status(200).json({ msg: 'here are all the jobs', jobs })
    const jobs = await Job.find({});
    console.log(jobs);
    res.status(200).json({ msg: 'all the jobs', jobs })
}

export const createJob = async (req, res) => {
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