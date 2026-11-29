import { connectDB } from "@/lib/config/db";
import { NextResponse } from "next/server";
import { writeFile } from "fs/promises";
import { title } from "process";
import BlogModel from "@/lib/models/BlogModel";
import { log } from "console";

const LoadDB = async () => {
  await connectDB();
};

LoadDB();


// API endpoint to get all blogs
export async function GET(request) {

  const blogId=request.nextUrl.searchParams.get("id");
  
  const blogs=await BlogModel.find({})
  return NextResponse.json({blogs});
}


// API Endpoint For Uploading Blogs
export async function POST(request) {
  const formData = await request.formData();
  const timeStamp = Date.now();

  const image = formData.get("image");
  const imageByteData = await image.arrayBuffer();
  const buffer = Buffer.from(imageByteData);

  const path = `./public/${timeStamp}_${image.name}`;

  await writeFile(path, buffer);

  const imgUrl=`/${timeStamp}_${image.name}`
  console.log(imgUrl)

  const blogData={
    title:`${formData.get('title')}`,
    description:`${formData.get('description')}`,
    category:`${formData.get('category')}`,
    author:`${formData.get('author')}`,
    image:`${imgUrl}`,
    authorImg: formData.get("authorImg")?.toString().trim() || "",
  }

  await BlogModel.create(blogData);
  console.log("Blog saved")

  return NextResponse.json({success:true, msg: "Blog saved successfully" });
}
