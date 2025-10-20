

const mongoose = require('mongoose');

const pasteSchema = new mongoose.Schema({
    title: {
        type: String,
        default:"no tilte",
        trim: true
    },
    data: {
        type: String,
        required: true,
        trim : true,
    },
    catogery: {
        type: String,
        default: "General"
    },
    expiryTime: {
        type:Date,
        default:null,
        expires: 0
    },
    burn: {
        type: Boolean,
        default: false
    },
    link:{
        type:String,
        require:true
    }
    
    
},{timestamps:true},);

const Paste = mongoose.model('Paste', pasteSchema);

module.exports = Paste;
