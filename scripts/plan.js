import { connectDB } from "../lib/connectDB.js";
import subscriptionModel from "../models/subscription.model.js";

console.log(process.env.MONGO_URI);

const plans = [
    {
        subscriptionPlan: "Free",
        storageLimit: {
            value: 5,
            unit: "GB"
        },
        price: 0
    },
    {
        subscriptionPlan: "Plus",
        storageLimit: {
            value: 200,
            unit: "GB"
        },
        price: 499
    },
    {
        subscriptionPlan: "Pro",
        storageLimit: {
            value: 2,
            unit: "TB"
        },
        price: 999
    }
];


const insertPlans = async () => {
    try {
        await connectDB();

        const result = await subscriptionModel.insertMany(plans);

        console.log("Plans inserted successfully", result);

        process.exit(0);

    } catch (error) {
        console.error("Error inserting plans:", error);
        process.exit(1);
    }
};


insertPlans();