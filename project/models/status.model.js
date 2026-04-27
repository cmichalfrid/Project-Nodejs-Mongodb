const mongoose = require('mongoose');

const statusSchema=new mongoose.Schema({
      id:Number,
      name:String
});

const status=mongoose.model('locations',statusSchema)

module.exports=status;
