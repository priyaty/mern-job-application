import { Router } from "express";
import { register, login, logout, verifyUser } from "../controllers/authController.js";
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
router.route('/user-profile').get(getCurrentUser);
router.route('/update-user/:id').put(validateUpdateUser, updateUser);
router.route('/delete-user/:id').delete(deleteUser);
router.route('/change-password/:id').put(decryptRequestBody, validatePasswordChangeInput, changePassword);
router.route('/verify-token', verifyToken, verifyUser)
// router.route('/change-password/:id').put(decryptRequestBody, changePassword)

export default router;


// router.get('/verify-token', verifyToken, (req, res) => {
//     res.status(200).json({ message: 'Token is valid' });
// });