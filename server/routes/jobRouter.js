import { Router } from "express";
import { getJobs, createJob, getSingleJob, updateJob, deleteJob } from "../controllers/jobController.js";
import { validateJobInput } from "../middleware/validationMiddleware.js";
import { verifyToken } from "../middleware/verifyToken.js";
import { verifyAdmin } from "../middleware/verifyAdmin.js";

const jobRouter = Router();

jobRouter.route('/').get(getJobs).post(verifyToken, verifyAdmin, validateJobInput, createJob);
jobRouter.route('/:id').get(getSingleJob).put(verifyToken, verifyAdmin, validateJobInput, updateJob).delete(deleteJob)

export default jobRouter;