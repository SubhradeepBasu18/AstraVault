import { s3Client } from "@/lib/s3";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import {getSignedUrl} from "@aws-sdk/s3-request-presigner"
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function POST(req){
    
    const {userId} = await auth();

    if(!userId){
        return NextResponse.json({
            succes: false,
            message: "Unauthorized"
        },
        {status: 401}
        )
    }

    const {filename, type, folderId} = await req.json();
    
    if(!filename || !type){
        return NextResponse.json({
            succes: false,
            message: "Required fields missing"
        },
        {status: 400}
        )
    }

    const safeName = filename.replace(/\s+/g,"-");

    const key = folderId
    ? `users/${userId}/${folderId}/${Date.now()}-${filename}`
    : `users/${userId}/root/${Date.now()}-${filename}`;

    const command = new PutObjectCommand({
        Bucket: process.env.AWS_BUCKET_NAME,
        Key: key,
        ContentType: type
    })

    const url = await getSignedUrl(
        s3Client,
        command,
        {
            expiresIn: 300 // 5mins
        }
    )

    return NextResponse.json({
            succes: true,
            message: "Pre-signed url generated",
            data: {
                url,
                key
            }
        },
        {status: 200}
        )
}