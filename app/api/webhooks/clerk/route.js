import mongoose from "mongoose";
import { connectDB } from "@/lib/connectDB";
import subscriptionModel from "@/models/subscription.model";
import userModel from "@/models/user.model";
import userSubscriptionModel from "@/models/userSubscription.model";
import { headers } from "next/headers";
import { Webhook } from "svix";

export async function POST(request) {

    const body = await request.text();
    const headerPayload = await headers();

    const svixHeaders = {
        "svix-id": headerPayload.get("svix-id"),
        "svix-timestamp": headerPayload.get("svix-timestamp"),
        "svix-signature": headerPayload.get("svix-signature"),
    };


    const wh = new Webhook(
        process.env.CLERK_WEBHOOK_SECRET
    );


    let event;

    try {

        event = wh.verify(
            body,
            svixHeaders
        );

    } catch (error) {

        return Response.json(
            {
                success:false,
                message:"Invalid webhook"
            },
            {
                status:400
            }
        );
    }


    if(event.type === "user.created") {

        try {

            const clerkUser = event.data;


            await connectDB();


            // Prevent duplicate webhook processing
            const existingUser = await userModel.findOne({
                clerkId: clerkUser.id
            });


            if(existingUser){

                return Response.json({
                    success:true,
                    message:"User already exists"
                });
            }


            // Find default Free plan
            const freePlan = await subscriptionModel.findOne({
                subscriptionPlan:"Free"
            });


            if(!freePlan){

                return Response.json(
                    {
                        success:false,
                        message:"Free subscription plan not found"
                    },
                    {
                        status:500
                    }
                );
            }



            const session = await mongoose.startSession();

            try {

                // Start transaction
                session.startTransaction();

                // Create User
                const createdUser = await userModel.create(
                    [
                        {
                            clerkId: clerkUser.id,

                            email:
                            clerkUser.email_addresses[0]
                            .email_address,

                            name:
                            `${clerkUser.first_name || ""} ${clerkUser.last_name || ""}`
                            .trim(),

                            avatar:
                            clerkUser.image_url
                        }
                    ],
                    {
                        session
                    }
                );


                // Create default subscription
                await userSubscriptionModel.create(
                    [
                        {
                            userId: createdUser[0]._id,

                            subscriptionId: freePlan._id,

                            status:"active",

                            startedAt:new Date()
                        }
                    ],
                    {
                        session
                    }
                );


                await session.commitTransaction();


            } catch(error){

                await session.abortTransaction();

                throw error;

            } finally {

                session.endSession();

            }

        } catch(error){

            console.error(
                "Webhook error:",
                error
            );


            return Response.json(
                {
                    success:false,
                    message:"Failed creating user"
                },
                {
                    status:500
                }
            );
        }
    }


    return Response.json({
        success:true
    });

}