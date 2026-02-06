
import { PrismaClient } from '@/app/generated/prisma/client';
import { auth } from '@clerk/nextjs/server';
import { v2 as cloudinary } from 'cloudinary';
import { NextRequest, NextResponse } from 'next/server';
export const runtime = "nodejs";

const prisma = new PrismaClient();
    // Configuration
    cloudinary.config({ 
        cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME, 
        api_key: process.env.NEXT_PUBLIC_CLOUDINARY_API_KEY, 
        api_secret: process.env.NEXT_PUBLIC_CLOUDINARY_API_SECRET
    });

    interface UploadResponse {
        public_id: string;
        bytes: number;
        duration?: number;
        [key: string]: any;
    }

export async function POST(request:NextRequest){
    try {
    // const {userId}=await auth()

    // if(!userId){
    //     return NextResponse.json({message:'Unauthorized'},{status:401});
    // }
    if(!process.env.NEXT_PUBLIC_CLOUDINARY_API_KEY || !process.env.NEXT_PUBLIC_CLOUDINARY_API_SECRET || !process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME){
        return NextResponse.json({message:'Cloudinary not configured'},{status:500});
    }
    // Upload an image
        const formData=await request.formData();
    const file=formData.get('file') as File;
    const originalSize=formData.get('originalSize') as string
    const title=formData.get('title') as string
    const description=formData.get('description') as string
    if(!file){
        return NextResponse.json({message:'No file provided'},{status:400});
    }
    const bytes=await file.arrayBuffer()
    const buffer=Buffer.from(bytes);
    const result=await new Promise<UploadResponse>((resolve, reject) => {

        cloudinary.uploader.upload_stream(
              {
    resource_type: 'video',
    folder: 'user-uploaded/videos',
    public_id: `${Date.now()}`,
    transformation:{
        quality: "auto",
        fetch_format:"mp4",
    }
  },
            (error, result) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(result as UploadResponse);
                }
            }
        ).end(buffer);

    });
    console.log(result);
    const videoRecord=await prisma.video.create({
        data:{
            title:title,
            description:description,
            publicId:result.public_id,
            url: result.secure_url,
            originalSize:originalSize,
            compressedSize:String(result.bytes),
            duration:result.duration || 0,
        }
    })
    return NextResponse.json({videoRecord},{status:200});
    } catch (error) {
        console.log(error);
        return NextResponse.json({message:'video upload failed'},{status:500}); 
    } finally {
        await prisma.$disconnect()
    }
}