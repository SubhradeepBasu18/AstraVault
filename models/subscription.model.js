import mongoose from "mongoose";

const SubscriptionSchema = new mongoose.Schema(
    {
        subscriptionPlan: {
            type: String,
            enum: ["Free", "Plus", "Pro"],
            required: true,
            unique: true
        },

        storageLimit: {
            value: {
                type: Number,
                required: true
            },

            unit: {
                type: String,
                enum: ["KB", "MB", "GB", "TB"],
                required: true
            }
        },

        price: {
            type: Number,
            default: 0
        }

    },
    {
        timestamps: true
    });


export default mongoose.models.Subscription || mongoose.model("Subscription", SubscriptionSchema);