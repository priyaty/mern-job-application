import { Router } from "express";
import { getJobs, createJob } from "../controllers/jobController.js";
import { validateNewJobInput } from "../middleware/validationMiddleware.js";

const jobRouter = Router();

jobRouter.route('/').get(getJobs).post(validateNewJobInput, createJob);
// delete the job, GET single job
// modify an existing job, GET single job

export default jobRouter;