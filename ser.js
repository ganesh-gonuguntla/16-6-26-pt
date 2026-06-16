require("dotenv").config();
const express=require("express")
const app=require("./src/app");
const {connectDB}=require("./src/config/db")
const startServer=async ()=>{
    try{
        await connectDB();
        app.listen(process.env.PORT,()=>{
            console.log(`server is running http://localhost:${process.env.PORT}`)
        })
    }
    catch(error){
        console.log(error);
    }
};
startServer();