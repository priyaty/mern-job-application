import { jobs } from "../server.js";
import { nanoid } from 'nanoid';

export const getJobs = async (req, res) => {
    res.status(200).json({ msg: 'here are all the jobs', jobs })
}

export const postJob = async (req, res) => {
    const { company, position } = req.body;
    if(!company || !position){
        return res.status(400).json({ msg: 'Incompleted data' })
    }

    const id = nanoid(10);
    const job = { id, company, position };
    jobs.push(job);
    res.status(200).json({ msg: 'data is added', jobs })
}