const express=require("express");
const path=require("path");
const connectDB=require("./config/db");
const bookRoute=require("./routes/bookRoute");


const dotenv=require("dotenv");
dotenv.config();
const methodOverride = require("method-override");
app.use(methodOverride("_method"));

const app=express();

// middleware
app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));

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