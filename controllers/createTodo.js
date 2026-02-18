//import th e model
const Todo=require("../models/Todo");

//define route Handler
exports.createTodo=async(req,res) => {
    try{
        //extract title and desc from request ki body
        const{title,description}=req.body;
        //create a new todo object and inset in DB
        const todo= await Todo.create({title,description});
        //send a json response with sucess flagg
        res.status(200).json(
            {
                success:true,
                data:todo,
                message:'entry created succesfully'
            }
        );
    }
    catch(err)
    {
       console.error(err);
       console.log(err);
       res.status(500)
       .json ({
         success:false,
         data:"internal server error",
         message:err.message,
       })
    }
}