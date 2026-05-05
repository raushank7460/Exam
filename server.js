const express=require("express");
const connectDB=require("./config/db");
const bookRoute=require("./routes/bookRoute");

const dotenv=require("dotenv");
dotenv.config();

const app=express();

// middleware
app.use(express.json());
app.use(express.urlencoded({extended:true}));

// database

connectDB();

// router
app.get("/",(req,res)=>{
    res.send("API IS working...");

});

app.use("/api",bookRoute);

//

const port=process.env.PORT||7000;
app.listen(port,()=>{
    console.log(`server is running at ${port}`);
    
})