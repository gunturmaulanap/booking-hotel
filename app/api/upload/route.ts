import {put, del} from "@vercel/blob"
import {NextResponse} from "next/server"

export const PUT = async (request: Request) => {
    const form = await request.formData()
    const file = form.get("file") as File

    if(!file || file.size === 0){
        return NextResponse.json({message: "File is required"}, {status: 400})
    }

    if(file.size > 4000000){
        return NextResponse.json({message: "File size must be less than 4MB"}, {status: 400})
    }
    if(!file.type.startsWith("image/")){
        return NextResponse.json({message: "File type must be an image"}, {status: 400})
    }

    // Generate unique filename to avoid conflicts
    const timestamp = Date.now()
    const fileExtension = file.name.split('.').pop()
    const uniqueFileName = `${timestamp}-${Math.random().toString(36).substring(2)}.${fileExtension}`

    const blob = await put(uniqueFileName, file, {
        access: "public",
        multipart: true,
    })
    return NextResponse.json({url: blob.url})
}

export const DELETE = async (request: Request) => {

    const {searchParams} = new URL(request.url)
    const imageUrl = searchParams.get("imageUrl") as string
    await del (imageUrl);
    return NextResponse.json({status: 200})

}