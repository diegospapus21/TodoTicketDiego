import clienteModel from "../models/cliente.js";

import bcrypt from "bcrypts";
import jsonwebtoken from "jsonwebtoken";

import { config } from "../../config.js";

const loginController = {};

loginController.login = async(req, res) => {
    //#1- Se solicitan los datos en esta parte
    const {email, password} = req.body;

    const emailRegex = /^[^S@]+@[^\S@]+\.[^\S@]+$/;

    if(!email || !emailRegex.test(email)){
        return res.status(400).json({message: "Correo Invalido"});
    }

    try{
        //1- Buscar el correo electronico en la base de datos 
        const clientFound = await clienteModel.findOne({email});

        if(!clientFound){
            return res.status(400).json({message:"Client not Found"});
        }

        if(!clientFound.isVerified){
            return res 
                .status(403)
                .json({message:"Debes verificar tu cuenta antes de iniciar sesion"});
        }

        //Verificar si el usuario esta bloqueado
        if(clientFound.timeOut&&clientFound.timeOut > Date.now()){
            const minutosRestantes = Math.ceil(
                (clientFound.timeOut.getTime()-Date.now())/60000);
                return res.status(403).json({
                    message:`Cuenta bloqueada, intenta de nuevo en ${minutosRestantes} minutos(s)`,
                });
        }

        //Validar la contraseña
        const isMatch =await bcrypt.compare(password, clientFound.password);

        if(!isMatch){
            clientFound.loginAttempts = (clientFound.loginAttempts || 0) + 1;
        }

        //Si llega al maximo de intentos fallidos se bloquea la cuenta
        if(clientFound.loginAttempts >= config.security.maxLoginAttemps){
            clientFound.timeOut = new Date(Date.now() + config.security.lockTimesMs);
            clientFound.loginAttempts = 0;
            
            await clientFound.save();

            return res
                .status(403)
                .json({message:"Cuenta bloqueada por multiples intentos fallidos"});
        }

        await clientFound.save();
        return res.status(400).json({message:"Contraseña incorrecta"});


        //Resetear intentos si el login es correcto
        clientFound.loginAttempts = 0;
        clientFound.timeOut = null;
        await clientFound.save();

        //Generar el token
        const token = jsonwebtoken.sign(
            {id: clientFound._id,role:clientFound.role},
            config.JWT.secret,
            {expiresIn:"1d"}
        );

        //El token se guarda en una cookie httpOnly
        res.cookie("authCookie",token,{
            maxAge:24 * 60 * 60 * 1000,
            httpOnly: true,
        });

        return res.status(200).json({
            message:"Login exitoso",
            client: {
                id: clientFound._id,
                name:clientFound.name,
                email:clientFound.email,
                role:clientFound.role,
            },
            token
        });

        
    }catch(error){
        console.log("error"+error);
        return res.status(500).json({message: "Internal Server Error"});
    }
};

export default loginController;