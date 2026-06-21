import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import dbConnect from "@/lib/mongodb";
import { Portfolio } from "@/models/Portfolio";

export async function GET() {
  try {
    await dbConnect();
    const portfolios = await Portfolio.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json(portfolios);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch portfolio items" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await dbConnect();
    const body = await request.json();
    
    // Generate a slug from title and append a random string
    const baseSlug = body.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const slug = `${baseSlug}-${Math.random().toString(36).substring(2, 8)}`;
    
    const newPortfolio = await Portfolio.create({
      ...body,
      slug,
    });
    
    return NextResponse.json(newPortfolio, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create portfolio item" }, { status: 500 });
  }
}
