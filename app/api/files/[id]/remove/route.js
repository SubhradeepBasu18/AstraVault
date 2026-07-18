import { connectDB } from "@/lib/connectDB";
import { s3Client } from "@/lib/s3";
import fileModel from "@/models/file.model";
import userModel from "@/models/user.model";
import { DeleteObjectCommand } from "@aws-sdk/client-s3";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

// Deletes Permanently
export async function DELETE(req, {params}) {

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
    
        // Find the file
        const file = await fileModel.findOne({
            _id: id,
            ownerId: user._id,
            isDeleted: true
        })
    
        if (!file) {
            return NextResponse.json(
                {
                    success: false,
                    message: "File not found"
                },
                {
                    status: 404
                }
            );
        }

        // Delete from S3
        await s3Client.send(
                new DeleteObjectCommand({
                    Bucket: process.env.AWS_BUCKET_NAME,
                    Key: file.s3Key
                })
            ),
        
        // Delete Metadata from DB
        await fileModel.findByIdAndDelete(file._id),

        // Update storage
        await userModel.findByIdAndUpdate(
            file.ownerId,
            {
                $inc: {
                    storageUsed: -file.size
                }
            }
        )

        return NextResponse.json({
            success: true,
            message: "File permanently deleted"
        });

    } catch (error) {
        
        console.error("Permanent delete error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Failed to permanently delete file"
            },
            {
                status: 500
            }
        );
    }
}