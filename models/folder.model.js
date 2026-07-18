import mongoose from "mongoose";

const FolderSchema = new mongoose.Schema({

    name:{
        type:String,
        required:true
    },

    ownerId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required: true,
        index: true
    },

    parentId: {
        type:mongoose.Schema.Types.ObjectId,
        ref:"Folder",
        default:null
    },

}, {timestamps: true});

FolderSchema.index(
{
    ownerId:1,
    parentId:1,
    name:1
},
{
    unique:true
});

export default mongoose.models.Folder || mongoose.model("Folder", FolderSchema);