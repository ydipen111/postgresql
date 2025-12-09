import express from 'express';
import { llogin, login } from '../controller/authController.js';


const router = express.Router();

router.route('/routes').post(login);
router.route('/login').get(llogin);

export default router;
