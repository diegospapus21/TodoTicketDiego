import express from "express"
import cookieParser from "cookie-parser"
import cors from "cors";

import registerController from "./src/controllers/registerController.js";
import loginController from "./src/controllers/loginController.js";
import logoutController from "./src/controllers/logoutController.js";
import wompiController from "./src/controllers/wompiController.js";
import adminController from "./src/controllers/clienteController.js";
import clienteController from "./src/controllers/clienteController.js";

const app = express();
app.use(cors({
    origin:["http://localhost:5173", "http://localhost:5174"],
    credentials:true,
})
);

app.use(express.json())

app.use("/api/register",registerController);
app.use("/api/login",loginController);
app.use("/api/logout",logoutController);
app.use("/api/wompi",wompiController);
app.use("/api/client",clienteController);
app.use("/api/admin",adminController);

export default app;
