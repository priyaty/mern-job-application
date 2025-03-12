import { Router } from "express";
import { getJobs, createJob, getSingleJob, updateJob } from "../controllers/jobController.js";
import { validateNewJobInput } from "../middleware/validationMiddleware.js";

const jobRouter = Router();

jobRouter.route('/').get(getJobs).post(validateNewJobInput, createJob);
jobRouter.route('/:id').get(getSingleJob).put(updateJob)
// delete the job, GET single job
// modify an existing job, GET single job

export default jobRouter;