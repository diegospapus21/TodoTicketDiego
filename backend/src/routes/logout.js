import express from "express";
import loginController from "../controllers/loginController.js";

import authMiddleware from "../middleware/auth.js";
import logoutController from "../controllers/logoutController";

const router = express.Router();

router.route("/").post(authMiddleware.verifyToken, logoutController.logout);

export default router;