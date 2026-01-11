
const mongoose = require('mongoose');

mongoose.connect('mongodb+srv://ihsansanoof:dbSanoof@cluster0.4ecfbuq.mongodb.net/?appName=Cluster0')
  .then(() =>{
   console.log('Connected!')})
   .catch((err)=>{
    console.log(err)
   })