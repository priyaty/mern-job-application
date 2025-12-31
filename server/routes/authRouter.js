import { Router } from "express";
import { register, login, logout } from "../controllers/authController.js";
import { validateLoginInput, validatePasswordChangeInput, validateRegisterInput, validateUpdateUser } from "../middleware/validationMiddleware.js";
import { decryptRequestBody } from "../middleware/decryptionMiddleware.js";
import { changePassword, deleteUser, getCurrentUser, updateUser } from "../controllers/userController.js";
import { verifyToken } from "../middleware/verifyToken.js";
import { verifyUser } from "../middleware/verifyUser.js";
import { validatetotalUsers } from "../middleware/validateTotalJobs.js";

const router = Router();

router.route('/register').post(validatetotalUsers, decryptRequestBody, validateRegisterInput, register);
router.route('/login').post(decryptRequestBody, validateLoginInput, login);
router.route('/logout').post(logout);
router.route('/user-profile').get(verifyToken, verifyUser, getCurrentUser);
router.route('/update-user').put(verifyToken, verifyUser, validateUpdateUser, updateUser);
router.route('/delete-user').delete(verifyToken, verifyUser, deleteUser);
router.route('/change-password').put(verifyToken, verifyUser, decryptRequestBody, validatePasswordChangeInput, changePassword);

router.route('/verify').post(verifyToken, verifyUser, getCurrentUser);

export default router;