import nodemailer from "nodemailer";
import crypto from "crypto";
import jsonwebtoken from "jsonwebtoken";
import bcryptjs from "bcryptjs";

import clientModel from "../models/cliente.js";
import { config } from "../../config.js";
import HTMLVerificationEmail from "../utils/sendMailVerification.js";
import { from } from "node:stream/iter";

//array de funciones
const registerController = {};

//1- Solicitar datosy encriptar codigo de verificacion
registerController.register = async (req, res) => {
    const {name, email, password, role } = req.body;

    try{
        const exitsClient = await clientModel.findOne({email});

        if(existsClient){
            return res.status(400).json({message:"El correo ya esta registrado"});
        }

        //Encriptar las contraseñas 
        const passwordHashed = await bcryptjs.hash(password, 10);

        //Generar un codigo aleatorio
        const randomCode = crypto.randomBytes(3).toString("hex");

        //Guardamos en un token temporal toda la informacion del registro
        const token = jsonwebtoken.sign(
            {
                randomCode,
                name,
                email,
                password: passwordHashed,
                role:role === "administrador" ? "administrador":"cliente",
            },
            config.JWT.secret,
            {expiresIn:"15m"}
        );

        res.cookie("registrationCookie",token, {maxAge: 15 * 60 * 1000});

        //Enviamos el codigo aleatorio por correo electronico
        const transporter = nodemailer.createTransport({
            service:"gmail",
            auth:{
                user:config.email.user_email,
                pass: config.email.user_password, 
            },
        });

        const mailOptions = {
            from: config.email.user_email,
            to:email,
            subject:"Verificacion de cuenta - Todo Ticket",
            html:HTMLVerificationEmail(randomCode)
        };

        transporter.sendMail(mailOptions, (error)=>{
            if(error){
                console.log("error"+error);
                return res.status(500).json({message:"Error sending email"});
            }
            return res.status(200).json({message:"Email Sent"});
        });
    }catch(error){
        console.log("error"+error);
        return res.status(500).json({message:"Internal Server Error"});
    }
};

//#2- Verificar el codigo que se envio y crear el usuario en la DB
registerController.verifyCode = async (req, res) => {
    try{
        const {verificationCodeRequest} = req.body;

        const token = req.cookies.registrationCookie;

        if(!token){
            return res.status(400).json({message:"Regsitro expirado, intenta de nuevo"});
        }

        const decoded = jsonwebtoken.verify(token, config.JWT.secret);
        const {randomCode:storedCode, name, email, password, role} = decoded;

        if(verificationCodeRequest !== storedCode){
            return res.status(400).json({message: "Invalid Code"});
        }

        const newClient = new clientModel({
            name, 
            email,
            password,
            role,
            isVerified:true,
            loginAttempts:0,
            timeOut: null,
        });

        await newClient.save();
        res.clearCookie("registrationCookie");
        
        return res.status(200).json({message:"Cuenta registrada y verificada"});
    }catch(error){
        console.log("error"+error);
        return res.status(500).json({message:"Internal Server Error"});
    }
};

export default registerController;