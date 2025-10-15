import express from 'express';
import {Register,Login} from '../Controller/userController.js'
const router = express.Router();

// Behaves as a child Route or Sub Application they apply after /api/v1/books/ or /api/v1/books/:id

router.route("/register")
.post(Register)

router.route("/login")
.post(Login)

export default router