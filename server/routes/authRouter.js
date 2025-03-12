import { Router } from "express";
import { register, login, logout } from "../controllers/authController.js";
import { validateRegisterInput, validateUpdateUser } from "../middleware/validationMiddleware.js";
import { decryptRequestBody } from "../middleware/decryptionMiddleware.js";
import { getCurrentUser, updateUser } from "../controllers/userController.js";

const router = Router();

// router.route('/register').post(validateRegisterInput, register);
router.route('/register').post(decryptRequestBody, validateRegisterInput, register);
router.route('/login').post(login);
router.route('/logout').post(logout);
router.route('/user-profile/:id').get(getCurrentUser);
router.route('/update-user/:id').put(validateUpdateUser, updateUser);

export default router;