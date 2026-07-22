import userModel from "@/models/user.model";
import userSubscriptionModel from "@/models/userSubscription.model";
import crypto from "crypto";
import { NextResponse } from "next/server";

export async function POST(req){
    try {
        
        const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature
        } = await req.json();

        if(!razorpay_order_id || !razorpay_payment_id || !razorpay_signature){
            return NextResponse.json({
                success: false,
                message: "Payment metadata missing"
            },
            {status: 404}
            )
        }

        const generatedSignature = crypto
        .createHmac(
            "sha256",
            process.env.RAZORPAY_SECRET
        ).update(
            razorpay_order_id + "|" + razorpay_payment_id
        ).digest("hex")

        if(generatedSignature !== razorpay_signature){
            return NextResponse.json({
                success: false,
                message: "Invalid payment signature"
            },
            {status: 400}
            )
        }

        const userSubscription = await userSubscriptionModel.findOne({
            razorpayOrderId: razorpay_order_id
        }).populate("subscriptionId");
        
        if(!userSubscription){
            return NextResponse.json({
                success:false,
                message:"Subscription not found"
            },
            {status: 404}
            );
        }   
    
        await userSubscriptionModel.updateMany(
            {
            userId: userSubscription.userId,
            status: "active"
            },
            {
                status: "expired"
            }
        )

        userSubscription.status = "active";
        userSubscription.razorpayPaymentId = razorpay_payment_id;

        await userSubscription.save();

        await userModel.findByIdAndUpdate(

            userSubscription.userId,
            {
                storageLimit: userSubscription
                .subscriptionId
                .storageLimit
            }
        );

        return NextResponse.json({
            success:true,
            message:"Subscription activated"
        });

    } catch (error) {
        console.error(error)
        return NextResponse.json({
            success: false,
            error: error.message,
            stack: error.stack
        },
            { status: 500 }
        )
    }
}