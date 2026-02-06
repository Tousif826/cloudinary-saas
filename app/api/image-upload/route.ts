import { v2 as cloudinary } from "cloudinary";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.NEXT_PUBLIC_CLOUDINARY_API_KEY,
  api_secret: process.env.NEXT_PUBLIC_CLOUDINARY_API_SECRET,
});

interface UploadResponse {
  public_id: string;
}

console.log(process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,"cloud name",process.env.NEXT_PUBLIC_CLOUDINARY_API_KEY,"api key",process.env.NEXT_PUBLIC_CLOUDINARY_API_SECRET,"api secret");


export async function POST(request: NextRequest) {
  const formData = await request.formData();
  const file = formData.get("file") as File;
  if (!file.type.startsWith("image/")) {
  return NextResponse.json(
    { message: "Only image files are allowed" },
    { status: 400 }
  );
}

  if (!file) {
    return NextResponse.json(
      { message: "No file provided" },
      { status: 400 }
    );
  }

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  try {
    const result = await new Promise<UploadResponse>((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          {
            resource_type: "image",
            folder: "user-uploaded/images",
            public_id: `${Date.now()}`,
          },
          (error, result) => {
            if (error) reject(error);
            else resolve(result as UploadResponse);
          }
        )
        .end(buffer);
    });

    return NextResponse.json(
      { public_id: result.public_id }, // ✅ FIXED
      { status: 200 }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
