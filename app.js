const express=require('express');
const app=express();
const port=8080;


app.set('view engine','ejs');


app.get("/login",(req,res)=>{
    res.render("loginForm");
    
    console.log("Home page working");
})


app.get("/signup",(req,res)=>{
    res.render("signup");
})


app.listen(port,()=>{
    console.log(`Server Working on http://localhost:${port}`);
})

