const mongoose = require('mongoose');

const prioritySchema=new mongoose.Schema({
      id:Number,
      name:String
});

const priority=mongoose.model('locations',prioritySchema)

module.exports=priority;
