import { connectDB } from "@/lib/connectDB";
import { s3Client } from "@/lib/s3";
import fileModel from "@/models/file.model";
import userModel from "@/models/user.model";
import { HeadObjectCommand } from "@aws-sdk/client-s3";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

// Get all files owned by a user
export async function GET(){
    
    // Take clerk userId
    const {userId} = await auth()

    console.log(userId);
    

    if(!userId){
        return NextResponse.json({
            succes: false,
            message: "User is not authenticated"
        },
        {status: 401}
        )
    }

    await connectDB()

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
    // return all files metadata (when user opens a file, the id is used to fetch it from s3)
    const files = await fileModel.find({
        ownerId: user._id,
        isDeleted: false
    }).select(
        "filename size mimeType s3Key folderId createdAt updatedAt"
    );

    return NextResponse.json({
            success: true,
            message: "All files fetched successfully",
            data: files
        },
        {status: 200}
        )

}

// Upload file metadata to DB
export async function POST(req) {

    try {

        // Get logged-in Clerk user
        const { userId } = await auth();

        if (!userId) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Unauthorized"
                },
                {
                    status: 401
                }
            );
        }

        const {
            filename,
            originalName,
            mimeType,
            key,
            folderId
        } = await req.json();

        if (!filename || !key) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Missing required fields"
                },
                {
                    status: 400
                }
            );
        }

        await connectDB();

        console.log("ClerkID: ", userId);
        

        // Find internal MongoDB user
        const user = await userModel.findOne({
            clerkId: userId
        });

        if (!user) {
            return NextResponse.json(
                {
                    success: false,
                    message: "User not found"
                },
                {
                    status: 404
                }
            );
        }

        // Verify that upload actually completed in S3

        let s3Object;

        try {

            s3Object = await s3Client.send(
                new HeadObjectCommand({
                    Bucket: process.env.AWS_BUCKET_NAME,
                    Key: key
                })
            );

        } catch (error) {

            return NextResponse.json(
                {
                    success: false,
                    message: "File not found in S3"
                },
                {
                    status: 400
                }
            );
        }

        const fileSize = s3Object.ContentLength;

        if (!fileSize) {

            return NextResponse.json(
                {
                    success: false,
                    message: "Invalid file size"
                },
                {
                    status:400
                }
            );

        }

        /*
            Check storage quota
        */

        if (
            user.storageUsed + fileSize >
            user.storageLimit
        ) {

            return NextResponse.json(
                {
                    success: false,
                    message: "Storage limit exceeded"
                },
                {
                    status:400
                }
            );

        }

        /*
            Save file metadata
        */

        const file = await fileModel.create({

            ownerId: user._id,

            filename,

            originalName,

            mimeType,

            size: fileSize,

            s3Key: key,

            folderId: folderId || null

        });

        /*
            Update user's storage usage
        */

        await userModel.findByIdAndUpdate(
            user._id,
            {
                $inc:{
                    storageUsed:fileSize
                }
            }
        );

        return NextResponse.json(
            {
                success:true,
                message:"File metadata saved",
                data:file
            },
            {
                status:201
            }
        );

    } catch(error) {

        // Duplicate s3Key
        if(error.code === 11000){

            return NextResponse.json(
                {
                    success:false,
                    message:"File already exists"
                },
                {
                    status:409
                }
            );
        }

        console.error(
            "FILE METADATA ERROR:",
            error
        );

        return NextResponse.json(
            {
                success:false,
                message:"Internal server error"
            },
            {
                status:500
            }
        );
    }
}