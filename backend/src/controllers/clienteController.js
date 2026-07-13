import adminModel from "../models/admin.js";

//Array de funciones 
const adminController = {};

//Select (solo adminstrador)
adminController.getAdmin = async(req, res) => {
    try{
        const admin = await adminModel.find().select("-password");
        return res.status(200).json({admin});
    }catch(error){
        console.log("error"+error);
        return res.status(500).json({message: "Internal Server Error"});
    }
};

//Select perfil propio
adminController.getMyProfile = async (req, res) => {
    try{
        const admin = await adminModel.findById(req.user.id).select("-password");

        if(!admin){
            return res.status(404).json({message:"Admin not found"});
        }
        return res.status(200).json(admin);
    }catch(error){
        console.log("error"+error);
        return res.status(500).json({message: "Internal Server Error"});
    }
};

//Update 
adminController.updateAdmin = async(req, res) => {
    try{
        if(req.user.role !== "administrador" && req.user.id !== req.params.id){
            return res.status(403).json({message: "Acceso denegado"});
        }

        let{name, email}= req.body;

        name = name?.trim();
        email = email?.trim();

        const adminUpdate = await adminModel.findByIdAndUpdate(
            req.params.id,
            {name, email},
            {new:true}
        ).select("-params");

        if(!adminUpdate){
            return res.status(404).json({message:"Admin not found"});
        }
        return res.status(200).json({message:"Admin update",admin:adminUpdate});
    }catch(error){
        console.log("error"+error);
        return res.status(500).json({message:"Internal Server Error"});
    }
};

//Delete
adminController.deletecliente = async (req, res) =>{
    try{
        const deleteAdmin = await adminModel.findByIdAndDelete
        (req.params.id);

        if(!deleteAdmin){
            return res.status(404).json({message:"Admin Deleted"});
        }
    }catch(error){
        console.log("error" + error);
        return res.status(500).json({message:"Internal Server Error"});
    }
};

export default adminController;