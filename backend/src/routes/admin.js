import express from "express";
import adminController from "../controllers/adminController.js";

import authMiddleware from "../middleware/auth.js";
import { verify } from "node:crypto";

const router = express.Router();

router
    .route("/")
    .get(authMiddleware.verifyToken,
        authMiddleware.verifyRole("Administrador"),
        adminController.getAdmin
    );

router.route("/me").get(authMiddleware,
    verifyToken, adminController.getMyProfile);

router
    .route("/:id")
    .put(authMiddleware.verifyToken,adminController.updateAdmin)
    .delete(authMiddleware.verifyToke,authMiddleware.verifyRole("administrador"),
    adminController.deleteAdmin);
    
export default router;