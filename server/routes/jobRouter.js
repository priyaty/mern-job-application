import { Router } from "express";
import {
  getJobs,
  createJob,
  getSingleJob,
  updateJob,
  deleteJob,
} from "../controllers/jobController.js";
import { validateJobInput } from "../middleware/validationMiddleware.js";
import { verifyToken } from "../middleware/verifyToken.js";
import { verifyUser } from "../middleware/verifyUser.js";
import { verifyAdmin } from "../middleware/verifyAdmin.js";
import { validatetotalJobs } from "../middleware/validateTotalJobs.js";

const jobRouter = Router();

jobRouter
  .route("/")
  .get(getJobs)
  .post(validatetotalJobs, verifyToken, verifyUser, verifyAdmin, validateJobInput, createJob);
jobRouter
  .route("/:id")
  .get(verifyToken, verifyUser, verifyAdmin, getSingleJob)
  .put(verifyToken, verifyUser, verifyAdmin, validateJobInput, updateJob)
  .delete(verifyToken, verifyUser, verifyAdmin, deleteJob);

export default jobRouter;
