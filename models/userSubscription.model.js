import mongoose from "mongoose";
import subscriptionModel from "./subscription.model";

const UserSubscriptionSchema = new mongoose.Schema({

    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },

    subscriptionId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Subscription",
        required:true
    },

    status:{
        type:String,
        enum:["active","expired","cancelled"],
        default:"active"
    },

    startedAt:{
        type:Date,
        default:Date.now
    },

    expiresAt:{
        type:Date
    }

},
{
    timestamps:true
});


export default mongoose.models.UserSubscription || mongoose.model("UserSubscription", UserSubscriptionSchema);