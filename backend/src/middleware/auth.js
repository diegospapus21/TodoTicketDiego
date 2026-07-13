import jsonwebtoken from "jsonwebtoken";
import { config } from "../../config.js";
import { raw } from "body-parser";

//Array de funciones 
const authMiddleware = {};

//Verifica que exista una sesion valida
authMiddleware.verifyToken = (req, res, next) => {
    try{
        let token = req.cookies.authCookie;

        if(!token && req.headers.authorization?.startsWith("Bearer")){
            token = req.headers.authorization.split("")[1];
        }

        if(!token){
            return res
                .status(401)
                .json({message:"No autorizado, iniciar sesion"});
        }

        const decoded = jsonwebtoken.verify(token, config.JWT.secret);

        //Guardamos la info del usuario para los siguientes middlewares/controladores
        req.user = decoded;

        next();
    }catch(error){
        console.log("error"+error);
        return res.status(401).json({message:"token invalido o expirado"});
    };

    //Verifica que el usuario autenticado tenga uno de los roles permitidos
    authMiddleware.verifyRole = (...roles) => {
        return (req, res, next) => {
            if(!req.user || !roles.includes(req.user.roles))
            {
                return res.status(403).json({
                    message:`Acceso denegado.Se requiere rol:${roles.join("0")}`,
                });
            }
            next();
        };
    };
}

export default authMiddleware;