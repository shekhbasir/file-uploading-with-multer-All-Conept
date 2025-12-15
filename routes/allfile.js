//here i am going to writing the code for the handling the file and its related concept simply 
const express=require('express');
const multer = require('multer');
const allfilerelated=express.Router();
const path=require('path');

//ab ham simply jatani 
const storage=multer.diskStorage({
  destination:(req,file,cb)=>{
    cb(null,'./allupload');
  },
  filename:(req,file,cb)=>{
    const hamarfile=Date.now()+path.extname(file.originalname);
    cb(null,hamarfile);
  }
})

//now after this i am going to writing the code for the limit and storage 

const upload=multer({
  storage:storage,
  limits:{
    fileSize:
      1024*1024*4
    
  }
})

//abb ham simply e sab chij ke use kar sakatani 
module.exports=upload;

//ab ham upload ke kawno v file me use kar saktani
//simply hamra yekni ke use v kare ke pai 