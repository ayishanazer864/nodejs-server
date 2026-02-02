const express=require('express')
const app=express()//calling express

app.get('/home',(req,res)=>{
    res.send("this is home page")
})
app.get('/profile',(req,res)=>{
    res.send("this is profile page")
})
app.listen(3000,()=>{
    console.log("the port is running 3000");
})