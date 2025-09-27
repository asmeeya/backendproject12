//import express  from "express";
const express=require("express")
let server=express();

server.get("/health",(req,res)=>{
    res.json("Ok Running");
})


 server.get("/home",(request,response)=>{
    response.sendFile("./home.html",{ root:__dirname});
 });
  server.get("/",(request,response)=>{
    response.sendFile("./abc.html",{ root:__dirname});
 });
 

 server.get("/chicken",(request,response)=>{
    response.sendFile("./margherita-pizza.html",{ root:__dirname});
 });

 server.get("/cheese",(request,response)=>{
    response.sendFile("./cheeseburger.html",{ root:__dirname});
 });

 server.get("/nodle",(request,response)=>{
    response.sendFile("./spaghetti-carbonara.html",{ root:__dirname});
 });

server.listen(4000,()=>{
    console.log("Server started on port 4000")
})