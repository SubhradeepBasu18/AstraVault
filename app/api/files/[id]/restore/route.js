import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { connectDB } from "@/lib/connectDB";
import userModel from "@/models/user.model";
import fileModel from "@/models/file.model";

// API - /api/files/[id]/restore
export async function PATCH(req, { params }) {
    try {
        const { id } = await params;
        const { userId } = await auth();

        if (!userId) {
            return NextResponse.json(
                {
                    success: false,
                    message: "User is not authenticated"
                },
                { status: 401 }
            );
        }

        await connectDB();

        // Find user using clerkId
        const user = await userModel.findOne({
            clerkId: userId
        });

        if (!user) {
            return NextResponse.json(
                {
                    success: false,
                    message: "User not found"
                },
                { status: 404 }
            );
        }

        
        // Restore file
        const result = await fileModel.updateOne(
            {
                _id: id,
                ownerId: user._id,
                isDeleted: true
            },
            {
                $set: {
                    isDeleted: false,
                    deletedAt: null
                }
            }
        );


        if (result.matchedCount === 0) {
            return NextResponse.json(
                {
                    success: false,
                    message: "File not found in trash"
                },
                { status: 404 }
            );
        }


        return NextResponse.json(
            {
                success: true,
                message: "File restored successfully"
            },
            { status: 200 }
        );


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