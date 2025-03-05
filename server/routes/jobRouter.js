import { Router } from "express";
import { getJobs, createJob } from "../controllers/jobController.js";

const jobRouter = Router();

jobRouter.route('/').get(getJobs).post(createJob);

export default jobRouter;