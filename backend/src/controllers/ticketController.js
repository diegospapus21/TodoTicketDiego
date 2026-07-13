import ticketModel from "../models/ticket.js"

//array de funciones
const ticketController = {};

//Insert
ticketController.createTicket = async (req, res) => {
    try{
        const{amount, paymentStatus, transactionId} = req.body;

        if(!amount){
            return res.status(404).json({message:"El monto es obligatorio"});
        }
        const newTicket = await ticketModel.findByIdAndUpdate({
            ticketId: req.user.id,
            amount,
            paymentStatus:paymentStatus ||"Pending",
            transactionId: transactionId || null,
    });

    await newTicket.save();

    return res.status(201).json({message:"ticket registrado", ticket:newTicket});

    }catch(error){
        console.log("error"+error);
        return res.status(500).json({message: "Internal Server Error"});
    }
}
//Select consultar los tickets
ticketController.getTicket = async(req, res) => {
    try{
        const ticket = await ticketModel.find().populate("ticketId","name email").sont({createdAt:-1});
        return res.status(200).json({admin});
    }catch(error){
        console.log("error"+error);
        return res.status(500).json({message: "Internal Server Error"});
    }
};

//Select de mis tickets
ticketController.getMyTicket = async (req, res) => {
    try{
        const ticket = await ticketModel
        .find({ticketId:req.user.id})
        .sort({createdAt:-1});

        return res.status(200).json(ticket);
    }catch(error){
        console.log("error"+error);
        return res.status(500).json({message: "Internal Server Error"});
    }
};

//Update de tickets
ticketController.updateTicket = async(req, res) => {
    try{
        const ticket = await ticketModel.findById(
            req.params.id);

        if(!ticket){
            return res.status(404).json({message:"ticket not found"});
        }

        if(!req.user.role !== "administrador" && ticket.ticketId.toString() !== req.user.id){
            return res.status(403).json({message:"Acceso denegado"});
        }

        const{amount, paymentStatus, transactionId} = req.body;

        const ticketUpdate = await ticketModel.findByIdAndUpdate(
            req.params.id,
            {amount,paymentStatus ,transactionId ,transactionId },
            {new:true}
    );
    }catch(error){
        console.log("error"+error);
        return res.status(500).json({message:"Internal Server Error"});
    }
};

//Delete ticket
ticketController.deleteTicket = async (req, res) =>{
    try{
        const deleteTicket = await ticketModel.findByIdAndDelete
        (req.params.id);

        if(!deleteTicket){
            return res.status(404).json({message:"ticket Deleted"});
        }
    }catch(error){
        console.log("error" + error);
        return res.status(500).json({message:"Internal Server Error"});
    }
};

export default ticketController;