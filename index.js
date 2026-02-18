const express= require('express');
const app= express();

require("dotenv").config(); // to get port

const PORT=process.env.PORT || 4000;

//middleware to parse json object body
app.use(express.json());

//import routes from toodo api
const todoRoutes= require('./routes/todos');

//mount the todo APIS route
app.use("/api/v1",todoRoutes);

//start server
app.listen(PORT, () => {
  console.log(`server started sucessfully at ${PORT}`);
});

//connect to db
const dbConnect= require("./config/database");
dbConnect();

//default route
app.get("/",(req,res) =>{
    res.send(`<h1>This is homePage baby</h1>`);
})