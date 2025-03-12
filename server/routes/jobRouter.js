import { Router } from "express";
import { getJobs, createJob, getSingleJob, updateJob, deleteJob } from "../controllers/jobController.js";
import { validateJobInput } from "../middleware/validationMiddleware.js";

const jobRouter = Router();

jobRouter.route('/').get(getJobs).post(validateJobInput, createJob);
jobRouter.route('/:id').get(getSingleJob).put(validateJobInput, updateJob).delete(deleteJob)
// delete the job, GET single job
// modify an existing job, GET single job

export default jobRouter;