import express from 'express';
import { login } from '../controller/authController.js';


const router = express.Router();

router.route('/routes').post(login);

export default router;
