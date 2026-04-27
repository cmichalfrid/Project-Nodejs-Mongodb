require('dotenv').config();
const express=require('express');
const VolunteersRepo=require('./repositories/VolunteersRepo.js');
const HelpRequestRepo=require('./repositories/HelpRequestRepo.js');
const HelpRequest = require('./models/helpRequest.model.js');
const app=express();

const host=process.env.HOST;
const port=process.env.PORT||3000;

app.use(express.json());
//שליפת כל המתנדבים
app.get('/volunteers',async (req,res)=>{
    let result=await VolunteersRepo.getAll({});
    res.json(result);
    })
//שליפת כל בקשות העזרה
app.get('/helpRequest',async (req,res)=>{
    let result=await HelpRequestRepo.getAll({});
        res.json(result);
    })
   // בקשות מסוננות
    app.get('/helpRequest/:id',async (req,res)=>{
        const { status } = req.query; 
  
        let filteredItems = items;
          filteredItems = items.filter(item => item.status === status);
        
      
        res.json(filteredItems);
        })
app.listen(3000, () => {
    console.log(`Server is running on http://${host}:${port}`);
});

