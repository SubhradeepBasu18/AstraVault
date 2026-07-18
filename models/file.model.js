import mongoose from "mongoose";

const FileSchema = new mongoose.Schema({

    ownerId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        index:true,
        required: true
    },

    filename:{
        type:String,
        required:true
    },

    originalName:String,

    mimeType:String,

    size:{
        type:Number,
        required:true
    },

    s3Key:{
        type:String,
        required:true,
        unique:true
    },

    s3Url:String,

    folderId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Folder",
        default:null
    },

    status:{
        type:String,
        enum:[
            "active",
            "trash"
        ],
        default:"active"
    },

    isDeleted: {
        type: Boolean,
        default: false
    },

    deletedAt: {
        type: Date,
        default: null
    }

}, {timestamps: true});

FileSchema.index({
    ownerId:1,
    folderId:1
});

export default mongoose.models.File || mongoose.model("File", FileSchema);