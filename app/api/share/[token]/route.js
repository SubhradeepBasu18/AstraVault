// API - /api/share/[token]

import { connectDB } from "@/lib/connectDB";
import { s3Client } from "@/lib/s3";
import shareLinkModel from "@/models/shareLink.model";
import fileModel from "@/models/file.model";
import { GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { NextResponse } from "next/server";

export async function GET(req, { params }) {

    try {
        const { token } = await params;

        if (!token) {
            return NextResponse.json({
                success: false,
                message: "Share token not found"
            },
                { status: 404 }
            )
        }

        await connectDB()

        const share = await shareLinkModel.findOne({
            token
        }).populate("fileId")

        if (!share) {
            return NextResponse.json({
                success: false,
                message: "Share Object not found"
            },
                { status: 404 })
        }

        if (!share.isActive) {
            return NextResponse.json({
                success: false,
                message: "Link is not active"
            },
                { status: 403 }) //not sure
        }

        if (share.fileId.isDeleted) {
            return NextResponse.json({
                success: false,
                message: "File no longer available"
            }, {
                status: 410
            })
        }

        if (share.expiresAt && share.expiresAt < new Date()) {
            return NextResponse.json({
                success: false,
                message: "Link expired"
            },
                { status: 403 }) //not sure
        }

        const url = await getSignedUrl(
            s3Client,
            new GetObjectCommand({
                Bucket: process.env.AWS_BUCKET_NAME,
                Key: share.fileId.s3Key
            }),
            {
                expiresIn: 300
            })

        return NextResponse.json({
            success: true,
            message: "Object fetched",
            data:{
                url,
                filename: share.fileId.filename,
                mimeType: share.fileId.mimeType,
                size: share.fileId.size,
                permission: share.permission
            }
        },
            { status: 200 }
        )
    } catch (error) {
        console.error(error)
        return NextResponse.json({
            success: false,
            message: "Internal Server Error",
        },
            { status: 500 }
        )
    }

}