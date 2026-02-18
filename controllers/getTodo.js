const Todo=require("../models/Todo");

exports.getTodo=async(req,res) => {
    try{
        //fetch all items from databse
        const todos= await Todo.find({});
        //send a json response with sucess flagg
        res.status(200).json(
            {
                success:true,
                data:todos,
                message:'entire todo data is fetched'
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

exports.getTodoById=async(req,res) => {
    try{
        //extract(fetch) id basis on id
        const id=req.params.id;
        const todo=await Todo.findById({_id: id});

        //data for given idnot founf
        if(!todo)
        {
            return res.status(404).json({
                success:false,
                message:"No data found wwith given id"
            })
        }

        //data for given id found
        res.status(200).json({
            success:true,
            data:todo,
            message:`Todo ${id} data succesfully fetched`
        })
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