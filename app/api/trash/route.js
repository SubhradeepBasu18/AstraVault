import { connectDB } from "@/lib/connectDB";
import fileModel from "@/models/file.model";
import userModel from "@/models/user.model";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

// Get all trash files
export async function GET(){

    try {
        const {userId} = await auth()
    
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
    
        const files = await fileModel
        .find({
            ownerId: user._id,
            isDeleted: true
        })
        .sort({
            deletedAt: -1
        })
        .select(
            "filename size mimeType s3Key folderId createdAt updatedAt deletedAt"
        );
    
        return NextResponse.json({
                succes: true,
                message: "All trash files fetched successfully",
                data: files
            },
            {status: 200}
        )
    } catch (error) {

        console.error(error)
        return NextResponse.json({
                success: false,
                message: "Internal Server Error",
            },
            {status: 500}
        )
    }
}