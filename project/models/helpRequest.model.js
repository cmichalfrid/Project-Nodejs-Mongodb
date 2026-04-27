const mongoose = require('mongoose');


const helpRequestSchema=new mongoose.Schema({
    _id:Number,
    locationId:{ type: mongoose.Schema.Types.ObjectId, ref: 'locations' },
    desc:String,
    phone:String,
    statusId:{ type: mongoose.Schema.Types.ObjectId, ref: 'status' },
    numPeople:Number,
    priorityId:{ type: mongoose.Schema.Types.ObjectId, ref: 'priority' },
    volunteerId:{ type: mongoose.Schema.Types.ObjectId, ref: 'volunteers' }
});

const helpRequest=mongoose.model('helpRequest',helpRequestSchema)

module.exports=helpRequest;
