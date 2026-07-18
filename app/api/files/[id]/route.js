import { connectDB } from "@/lib/connectDB";
import { s3Client } from "@/lib/s3";
import fileModel from "@/models/file.model";
import userModel from "@/models/user.model";
import { GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

// Get the S3 pre-signed url to read object from bucket
export async function GET(req, {params}){

    try {
        const {id} = await params;
        const {userId} = await auth();
    
        if(!userId){
                return NextResponse.json({
                    succes: false,
                    message: "User is not authenticated"
                },
                {status: 401}
                )
        }
    
        await connectDB();
    
        // find _id using clerk userId
        const user = await userModel.findOne({
            clerkId: userId
        });
    
        if(!user){
            return NextResponse.json({
                succes: false,
                message: "User not found"
            },
            {status: 404}
            )
        }
    
        const file = await fileModel.findOne({
            _id: id,
            ownerId: user._id
        })
    
        if(!file){
            return NextResponse.json(
                {
                    message:"File not found"
                },
                {
                    status:404
                }
            )
        }
    
        const url = await getSignedUrl(
            s3Client,
            new GetObjectCommand({
                Bucket: process.env.AWS_BUCKET_NAME,
                Key: file.s3Key,
    
                ResponseContentDisposition: `attachment; filename=${file.filename}`
            }),
            {expiresIn: 3600}
        )
    
        return NextResponse.json({
            success:true,
            url
        });
    } catch (error) {
        console.error(error);

        return NextResponse.json(
            {
                success: false,
                message: "Internal Server Error"
            },
            { status: 500 }
        );
    }

}

// Temporary delete file (mark isDeleted flag true)
export async function DELETE(req, {params}){

    try {
        const {id} = await params;
        const {userId} = await auth();

        if(!userId){
                return NextResponse.json({
                    succes: false,
                    message: "User is not authenticated"
                },
                {status: 401}
                )
        }

        await connectDB();

        // find _id using clerk userId
        const user = await userModel.findOne({
            clerkId: userId
        });

        if(!user){
            return NextResponse.json({
                succes: false,
                message: "User not found"
            },
            {status: 404}
            )
        }

        const result = await fileModel.updateOne(
            {
                _id: id,
                ownerId: user._id,
                isDeleted: false
            },
            {
                $set: {
                    isDeleted: true,
                    deletedAt: new Date()
                }
            }
        )

        if(result.matchedCount === 0){
            return NextResponse.json({
                success: false,
                message: "File not found"
            }, {status: 404})
        }

        return NextResponse.json({
                succes: true,
                message: "Moved to Trash successfully",
            },
            {status: 200}
        )


    } catch (error) {
        console.error(error)
        return NextResponse.json({
                succes: false,
                message: "Internal Server Error",
                error
            },
            {status: 500}
        )
    }


}