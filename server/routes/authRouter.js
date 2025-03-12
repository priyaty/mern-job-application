import { Router } from "express";
import { register, login, logout } from "../controllers/authController.js";
import { validateRegisterInput } from "../middleware/validationMiddleware.js";
import { decryptRequestBody } from "../middleware/decryptionMiddleware.js";
import { getCurrentUser } from "../controllers/userController.js";

const router = Router();

// router.route('/register').post(validateRegisterInput, register);
router.route('/register').post(decryptRequestBody, validateRegisterInput, register);
router.route('/login').post(login);
router.route('/logout').post(logout);
router.route('/user-profile/:id').get(getCurrentUser);

export default router;