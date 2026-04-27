const mongoose = require('mongoose');

const locationsSchema=new mongoose.Schema({
      id:Number,
      name:String
});

const location=mongoose.model('locations',locationsSchema)

module.exports=location;
