import { auth } from "@clerk/nextjs/server";
import { razorpay } from "@/lib/razorpay";
import subscriptionModel from "@/models/subscription.model";
import userSubscriptionModel from "@/models/userSubscription.model";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/connectDB";
import userModel from "@/models/user.model";


export async function POST(req) {

    try {

        const { userId } = await auth();

        const { subscriptionId } = await req.json();

        await connectDB();
        // find _id using clerk userId
        const user = await userModel.findOne({
            clerkId: userId
        });

        if (!user) {
            return NextResponse.json({
                succes: false,
                message: "User not found"
            },
                { status: 404 }
            )
        }
        const subscription = await subscriptionModel.findById(subscriptionId);

        const order = await razorpay.orders.create({
            amount: subscription.price*100,
            currency: "INR",
            receipt: `order_${Date.now()}`
        });

        const user_Id = user._id

        await userSubscriptionModel.create({
            userId: user_Id,
            subscriptionId,
            razorpayOrderId: order.id,
            status: "created"
        });

        return NextResponse.json({
            success: true,
            order
        },
            { status: 201 }
        )

    }
    catch (err) {

        return NextResponse.json({
            success: false,
            err
        },
            { status: 500 }
        )

    }


}