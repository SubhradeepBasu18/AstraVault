// API - /api/share/create

import { connectDB } from "@/lib/connectDB";
import fileModel from "@/models/file.model";
import userModel from "@/models/user.model";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import crypto from "crypto";
import shareLinkModel from "@/models/shareLink.model";

export async function POST(req){
    try {
        
        const {userId} = await auth();
        const {fileId, active, accessibility, expiresAt} = await req.json();

        if(!userId){
            return NextResponse.json({
                success: false,
                message: "User is not authenticated"
            },
            {status: 401}
            )
        }

        if(!fileId){
            return NextResponse.json({
                success:false,
                message:"File id required"
            },{status:400})
        }

        await connectDB();

        // find _id using clerk userId
        const user = await userModel.findOne({
            clerkId: userId
        });
    
        if(!user){
            return NextResponse.json({
                success: false,
                message: "User not found"
            },
            {status: 404}
            )
        }

        const file = await fileModel.findOne({
            _id: fileId,
            ownerId: user._id,
            isDeleted: false
        });

        if(!file){
            return NextResponse.json({
                success: false,
                message: "File not found"
            },
            {status: 404}
            )
        }

        // If link already present, don't allow multiple links
        const shareLink = await shareLinkModel.findOne({
            fileId: file._id,
            ownerId: user._id,
            isActive: true
        })

        // Return the old one
        if(shareLink){
            const shareURL = `${process.env.APP_URL}/api/share/${shareLink.token}`;
            return NextResponse.json({
                success: true,
                message: "URL Generated",
                url: shareURL
            },
            {status: 200}
            )
        }
        
        const token = crypto
                            .randomBytes(16)
                            .toString("hex");
        
        await shareLinkModel.create({
            fileId: file._id,
            ownerId: user._id,
            token,
            isActive: active,
            expiresAt,
            permission: accessibility
        })

        const shareURL = `${process.env.APP_URL}/share/${token}`;

        return NextResponse.json({
                success: true,
                message: "URL Generated",
                url: shareURL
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