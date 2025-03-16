import { Router } from "express";
import { register, login, logout } from "../controllers/authController.js";
import { validateLoginInput, validatePasswordChangeInput, validateRegisterInput, validateUpdateUser } from "../middleware/validationMiddleware.js";
import { decryptRequestBody } from "../middleware/decryptionMiddleware.js";
import { changePassword, deleteUser, getCurrentUser, updateUser } from "../controllers/userController.js";
import { verifyToken } from "../middleware/verifyToken.js";

const router = Router();

router.route('/register').post(decryptRequestBody, validateRegisterInput, register);
router.route('/login').post(validateLoginInput, login);
router.route('/logout').post(logout);
router.route('/user-profile').get(verifyToken, getCurrentUser);
router.route('/update-user').put(verifyToken, validateUpdateUser, updateUser);
router.route('/delete-user').delete(verifyToken, deleteUser);
router.route('/change-password').put(verifyToken, decryptRequestBody, validatePasswordChangeInput, changePassword);

export default router;