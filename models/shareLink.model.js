import mongoose from "mongoose";

const ShareLinkSchema = new mongoose.Schema({

    fileId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "File",
        required: true
    },
    
    ownerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    token: {
        type: String,
        required: true,
        unique: true // mongo creates Index when unique is turned true
    },

    permission: {
        type: String,
        enum: ["view", "download"],
        default: "view"
    },

    expiresAt: {
        type: Date,
        default: null
    },

    isActive: {
        type: Boolean,
        default: true
    }
}, {timestamps: true})

export default mongoose.models.ShareLink || mongoose.model("ShareLink", ShareLinkSchema);