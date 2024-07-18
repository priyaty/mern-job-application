import { Router } from "express";
import { getJobs, postJob } from "../controllers/authController.js";

const authRouter = Router();

authRouter.route('/').get(getJobs).post(postJob);

export default authRouter;