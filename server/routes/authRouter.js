import { Router } from "express";
import { register, login, logout } from "../controllers/authController.js";
import { validatePasswordChangeInput, validateRegisterInput, validateUpdateUser } from "../middleware/validationMiddleware.js";
import { decryptRequestBody } from "../middleware/decryptionMiddleware.js";
import { changePassword, deleteUser, getCurrentUser, updateUser } from "../controllers/userController.js";
import { verifyToken } from "../middleware/verifyToken.js";

const router = Router();

// router.route('/register').post(validateRegisterInput, register);
router.route('/register').post(decryptRequestBody, validateRegisterInput, register);
router.route('/login').post(login);
router.route('/logout').post(logout);
// router.route('/user-profile/:id').get(getCurrentUser);
router.route('/user-profile').get(verifyToken, getCurrentUser);
router.route('/update-user').put(verifyToken, validateUpdateUser, updateUser);
router.route('/delete-user').delete(verifyToken, deleteUser);
router.route('/change-password/:id').put(decryptRequestBody, validatePasswordChangeInput, changePassword);

export default router;