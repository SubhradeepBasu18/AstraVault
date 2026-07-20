import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({

    clerkId:{
        type:String,
        required:true,
        unique:true,
        index: true
    },

    email:{
        type:String,
        required:true,
        unique: true
    },

    name:String,

    avatar:String,

    storageUsed:{
        type:Number,
        default:0
    },

    // storageLimit:{
    //     type:Number,
    //     default:5*1024*1024*1024
    // },

}, {timestamps: true});


export default mongoose.models.User || mongoose.model("User", UserSchema);