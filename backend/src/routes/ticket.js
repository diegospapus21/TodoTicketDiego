import express from "express";
import ticketController from "../controllers/ticketController.js";

import authMiddleware from "../middleware/auth.js";

const router = express.Router();

router
    .route("/")
    .get(authMiddleware.verifyToken,
        authMiddleware.verifyRole("Administrador"),
        ticketController.getTicket
    );

router.route("/me").get(authMiddleware,
    verifyToken, adminController.getMyTicket);

router
    .route("/:id")
    .put(authMiddleware.verifyToken,ticketController.updateTicket)
    .delete(authMiddleware.verifyToke,authMiddleware.verifyRole("administrador"),
    ticketController.deleteTicket);
    
export default router;