import express from 'express';
import UserController from '../controller/user.controller';
import verifyToken from '../middleware/user.middleware';
const router = express.Router();

router.route('/register').post(UserController.createNewUser)
router.route('/login').post(UserController.logInUser)
router.route('/logout').post(verifyToken, UserController.logOutUser)
router.route('/user').get(verifyToken, UserController.getUserData)

export default router;