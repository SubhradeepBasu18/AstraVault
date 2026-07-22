import { connectDB } from "@/lib/connectDB";
import subscriptionModel from "@/models/subscription.model";
import { NextResponse } from "next/server";


export async function GET(){

    try{

        await connectDB();

        const plans = await subscriptionModel.find({})
            .sort({
                price:1
            });


        return NextResponse.json({
            success:true,
            plans
        }, {status: 200});


    }catch(error){

        return NextResponse.json({
            success:false,
            message:error.message
        },
        {
            status:500
        });

    }

}