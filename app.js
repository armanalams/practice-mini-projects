const express=require('express');
const app=express();
app.use(express.urlencoded({ extended: true }));
const port=8080;
require("dotenv").config();
const mongoose=require('mongoose');

main().catch(err => console.log(err));

async function main() {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("mongo connected successfuly");
    
}


const User = require('./models/user');


app.set('view engine','ejs');


app.get("/login",(req,res)=>{
    res.render("loginForm");
    console.log("Home page working");
})

app.post("/login",async(req,res)=>{
    let{email,password}=req.body;
    let user= await User.findOne({email:email});
    console.log(user);
    if(!user){
         return console.log("email not found");
       
  
    }

      if(user.password!==password){
       return console.log("incorrect password")
    }

     res.send("Login successfully!");
    
    
});


app.get("/signup",(req,res)=>{
    res.render("signup");
   
})

app.post("/signup", async(req,res)=>{
  let {name,email,password}= req.body;
  const newUser= new User({
  });
  console.log(req.body);
   newUser.name=name;
    newUser.email=email;
    newUser.password=password;

    await newUser.save();
    console.log(newUser);
    res.send("Account Creataed Successfully");
    
    


 
})




app.listen(port,()=>{
    console.log(`Server Working on http://localhost:${port}`);
})

