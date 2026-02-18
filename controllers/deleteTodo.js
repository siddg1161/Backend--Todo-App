//import th e model
const Todo=require("../models/Todo");

//define route Handler
exports.deleteTodo=async(req,res) => {
    try{
        const id= req.params.id;
        
        const todo= await Todo.findByIdAndDelete(
            {_id:id}
        )

        res.json(
            {
                success:true,
                message:'data deleted sccesfully'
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