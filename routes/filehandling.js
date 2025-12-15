//here i am going to handle  the all uploaded file simply
const express=require('express');
const filehandling=express.Router();
const upload=require('./allfile');

//here i am going to puting the restriction 
filehandling.post('/submitfile', upload.single('file'),  (req,res)=>{
  res.send(req.file);
})

module.exports=filehandling;

//i need to  put the same name as the what i 