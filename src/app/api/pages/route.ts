import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import dbConnect from "@/lib/mongodb";
import { PageData } from "@/models/PageData";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const slug = searchParams.get("slug");

    await dbConnect();
    
    if (slug) {
      const pageData = await PageData.findOne({ slug });
      return NextResponse.json(pageData || { slug, texts: {}, images: {} });
    }

    const allPages = await PageData.find();
    return NextResponse.json(allPages);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch page data" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await dbConnect();
    const body = await request.json();
    const { slug, texts, images } = body;

    if (!slug) {
      return NextResponse.json({ error: "Slug is required" }, { status: 400 });
    }

    const updatedData = await PageData.findOneAndUpdate(
      { slug },
      { $set: { texts, images } },
      { new: true, upsert: true }
    );
    
    return NextResponse.json(updatedData);
  } catch (error) {
    return NextResponse.json({ error: "Failed to update page data" }, { status: 500 });
  }
}
