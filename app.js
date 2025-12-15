//now i am going to writing the code for the uploading the file in the system 

const express=require('express');
const app=express();
const path=require('path');
const filehandling=require('./routes/filehandling');



app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.set('view engine','ejs');
app.set('views',path.join(__dirname,'views'))



app.get('/',(req,res)=>{
  res.render('basir');
})

app.use('/',filehandling);
app.use('/allupload',express.static(path.join(__dirname,'allupload')));


const PORT=7000;

app.listen(PORT,()=>{
  console.log(`this is the link http://localhost:${PORT}`);
})