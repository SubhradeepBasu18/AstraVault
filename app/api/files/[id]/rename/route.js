import { connectDB } from "@/lib/connectDB";
import fileModel from "@/models/file.model";
import userModel from "@/models/user.model";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";


export async function PATCH(req, { params }) {

    try {

        const { id } = await params;
        const { userId } = await auth();
        const { newfilename } = await req.json();

        if (!userId) {
            return NextResponse.json(
                {
                    success: false,
                    message: "User is not authenticated"
                },
                {
                    status: 401
                }
            )
        }

        if (!newfilename) {
            return NextResponse.json(
                {
                    success: false,
                    message: "New filename is required"
                },
                {
                    status: 400
                }
            )
        }

        await connectDB();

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
            )
        }

        const file = await fileModel.findOne({
            _id: id,
            ownerId: user._id,
            isDeleted: false
        });

        if (!file) {
            return NextResponse.json(
                {
                    success: false,
                    message: "File not found"
                },
                {
                    status: 404
                }
            )
        }

        file.filename = newfilename;
        await file.save();

        return NextResponse.json(
            {
                success: true,
                message: "File renamed"
            },
            {
                status: 200
            }
        );


    } catch (error) {

        console.error("Rename error:", error);
        return NextResponse.json(
            {
                success: false,
                message: "Failed to rename file"
            },
            {
                status: 500
            }
        );
    }
}