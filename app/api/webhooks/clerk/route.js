import { connectDB } from "@/lib/connectDB";
import userModel from "@/models/user.model.js";
import { headers } from "next/headers";
import { Webhook } from "svix";

export async function POST(request){

    const body = await request.text()
    const headerPayload = await headers()

    const svixHeaders = {
        "svix-id":
        headerPayload.get("svix-id"),

        "svix-timestamp":
        headerPayload.get("svix-timestamp"),

        "svix-signature":
        headerPayload.get("svix-signature"),
    }

    const wh = new Webhook(
        process.env.CLERK_WEBHOOK_SECRET
    );

    let event;
    try {
        event = wh.verify(
            body,
            svixHeaders
        )
    } catch (error) {
        return Response.json(
            {
                error:"Invalid webhook"
            },
            {
                status:400
            }
        );
    }

    if(event.type==="user.created"){

        const user = event.data;


        await connectDB()


        await userModel.create({

            clerkId:user.id,

            email: user.email_addresses[0].email_address,

            firstName: user.first_name,

            lastName: user.last_name,

            imageUrl: user.image_url
        });
    }

    return Response.json({
        success:true
    });

}