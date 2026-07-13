import { urlencoded } from "body-parser";
import ticketModel from "../models/ticket.js"
import { config } from "node:process";
import { error } from "node:console";
import { format } from "node:path";

//array de funciones
const wompiController = {};

//Insert
wompiController.generarToken = async (req, res) => {
    try{
        const response = await fetch("https://id.wompi.sv/connect/token",{
            method:"POST",
            headers:{
                "Content-Type":"application|x-www-form-urlencoded",
            },
            body:new URLSearchParams({
                grant_type:config.wompi.grant_type,
                audience:config.wompi.audience,
                client_id:config.wompi.client_id,
                client_secret:config.wompi.client_secret,
            }),
        });

        if(!response.ok){
            const error = await response.text();
            return res.status(500).json({});
        }

        const data = await response.json();
        return res.status(200).json(data);
    }catch(error){
        console.log("error"+error);
        return res.status(500).json({message: "Internal Server Error"});
    }
}
//Select consultar los tickets
wompiController.getTicket = async(req, res) => {
    try{
        const ticket = await ticketModel.find().populate("ticketId","name email").sont({createdAt:-1});
        return res.status(200).json({admin});
    }catch(error){
        console.log("error"+error);
        return res.status(500).json({message: "Internal Server Error"});
    }
};

//Select de mis tickets
wompiController.paymentStatus = async (req, res) => {
    try{
         if(!token||!FormData){
            return res.status(200).json(ticket);
         }
        return res.status(400).json({message:"Faltan datos"});
        const response = await fetch(
            "https://api.wompi.sv/TransaccionCompra/TokenizadoSin3Ds",
            {
                method:"POST",
                headers:{
                    "Content-Type":"application/json",
                    Authorization:`Bearer${token}`,
                },
                body:JSON.stringify(FormData),
            }
        );

        if(!response.ok){
            const error = await response.text();
            return res.status(500).json({});
        }

        const data = await response.json();
        return res.status(200).json(data);
    }catch(error){
        console.log("error"+error);
        return res.status(500).json({message: "Internal Server Error"});
    }
};

//Realizar transaccion
wompiController.paymentReal = async (req, res) => {
    try{
        const{token, FormData} = req.body;

        if(!token|| FormData){
            return res.status(400).json({message:"Faltan datos para la transaccion"});
        }

        const response = await fetch("https://api.wompi.sv/TransaccionCompra/3Ds",{
            method: "POST",
            headers:{
                "Content-Type":"application/json",
                Authorization:`Bearer${token}`,
            },
            body:JSON.stringify(FormData),
        });
        
        if(!response.ok){
            const error = await response.text();
            return res.status(200).json(data);
        }
    }catch(error){
        console.log("error"+error);
        return res.status(500).json({message: "Internal Server Error"});
    }
}



export default wompiController;