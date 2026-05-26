import clientPromise from "@/lib/mongodb";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// সব ভিডিও পাওয়া
export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("jersey_brother_bd");
    const stories = db.collection("stories");
    
    const allStories = await stories.find({}).sort({ createdAt: -1 }).toArray();
    
    return Response.json(allStories, { status: 200 });
  } catch (error) {
    return Response.json({ message: "Error fetching stories" }, { status: 500 });
  }
}

// ভিডিও আপলোড (শুধু অ্যাডমিন)
export async function POST(req) {
  const session = await getServerSession(authOptions);
  
  if (!session || session.user.role !== "admin") {
    return Response.json({ message: "Unauthorized" }, { status: 401 });
  }
  
  try {
    const formData = await req.formData();
    const videoFile = formData.get("video");
    const title = formData.get("title") || "Highlight Video";
    const description = formData.get("description") || "";
    
    if (!videoFile) {
      return Response.json({ message: "No video file provided" }, { status: 400 });
    }
    
    const bytes = await videoFile.arrayBuffer();
    const buffer = Buffer.from(bytes);
    
    const result = await new Promise((resolve, reject) => {
      cloudinary.uploader.upload_stream(
        { 
          folder: "jersey_stories",
          resource_type: "video"
        },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      ).end(buffer);
    });
    
    const client = await clientPromise;
    const db = client.db("jersey_brother_bd");
    const stories = db.collection("stories");
    
    const storyData = {
      title,
      description,
      videoUrl: result.secure_url,
      publicId: result.public_id,
      duration: result.duration,
      createdAt: new Date(),
      updatedAt: new Date(),
      isActive: true
    };
    
    await stories.insertOne(storyData);
    
    return Response.json({ 
      message: "Video uploaded successfully", 
      story: storyData 
    }, { status: 201 });
    
  } catch (error) {
    console.error("Upload error:", error);
    return Response.json({ message: "Upload failed: " + error.message }, { status: 500 });
  }
}

// ভিডিও ডিলিট
export async function DELETE(req) {
  const session = await getServerSession(authOptions);
  
  if (!session || session.user.role !== "admin") {
    return Response.json({ message: "Unauthorized" }, { status: 401 });
  }
  
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    const publicId = searchParams.get("publicId");
    
    if (publicId) {
      await cloudinary.uploader.destroy(publicId, { resource_type: "video" });
    }
    
    const client = await clientPromise;
    const db = client.db("jersey_brother_bd");
    const stories = db.collection("stories");
    const { ObjectId } = await import('mongodb');
    
    await stories.deleteOne({ _id: new ObjectId(id) });
    
    return Response.json({ message: "Video deleted successfully" }, { status: 200 });
  } catch (error) {
    return Response.json({ message: "Delete failed" }, { status: 500 });
  }
}