import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import dbConnect from "@/lib/mongodb";
import { Portfolio } from "@/models/Portfolio";

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await dbConnect();
    
    // params.id comes from the route segment
    const { id } = await params;
    
    const item = await Portfolio.findById(id);
    if (item && item.imageUrl) {
      const { deleteCloudinaryImage } = await import("@/lib/cloudinary");
      await deleteCloudinaryImage(item.imageUrl);
    }

    await Portfolio.findByIdAndDelete(id);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete portfolio item" }, { status: 500 });
  }
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await dbConnect();
    const { id } = await params;
    const body = await request.json();
    
    // Never regenerate the slug on update — it would break existing portfolio detail page URLs
    const { slug: _slug, ...updateData } = body;

    const updated = await Portfolio.findByIdAndUpdate(id, updateData, { new: true });
    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json({ error: "Failed to update portfolio item" }, { status: 500 });
  }
}
