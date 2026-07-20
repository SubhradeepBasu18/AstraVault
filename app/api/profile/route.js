import { connectDB } from "@/lib/connectDB";
import userModel from "@/models/user.model";
import userSubscriptionModel from "@/models/userSubscription.model";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function GET() {
    try {

        const { userId } = await auth();

        if (!userId) {
            return NextResponse.json({
                succes: false,
                message: "User is not authenticated"
            },
                { status: 401 }
            )
        }

        await connectDB()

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

        const currentPlan = await userSubscriptionModel.findOne({
            userId: user._id,
            status: "active"
        }).populate({
            path: "subscriptionId",
            select: "subscriptionPlan storageLimit price"
        }).lean()

        if (!currentPlan) {

            console.error(
                "User has no active subscription",
                user._id
            );

            return NextResponse.json({
                success: false,
                message: "Subscription not configured"
            },
                {
                    status: 500
                })
        }

        return NextResponse.json({
            success: true,
            data: {
                user: {
                    name: user.name,
                    email: user.email,
                    avatar: user.avatar,
                    storageUsed: user.storageUsed
                },

                subscription: currentPlan
            }
        })

    } catch (error) {
        console.error(error.message)
        return NextResponse.json(
            {
                success: false,
                message: "Internal server error"
            },
            {
                status: 500
            }
        );
    }
}