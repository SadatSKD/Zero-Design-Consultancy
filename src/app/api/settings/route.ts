import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import dbConnect from "@/lib/mongodb";
import { SiteSettings } from "@/models/SiteSettings";

export async function GET() {
  try {
    await dbConnect();
    // Get the first settings document, or create a default one if none exists
    let settings = await SiteSettings.findOne().lean();
    if (!settings) {
      settings = await SiteSettings.create({});
      settings = await SiteSettings.findOne().lean();
    }
    return NextResponse.json(settings);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch settings" }, { status: 500 });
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
    
    let settings: any = await SiteSettings.findOne();
    if (settings) {
      // Use $set explicitly so Mongoose Map/Array fields (homeImages, partnerLogos) are updated correctly
      settings = await SiteSettings.findOneAndUpdate({}, { $set: body }, { new: true, strict: false }).lean();
    } else {
      settings = await SiteSettings.create(body);
      settings = await SiteSettings.findOne().lean();
    }
    
    return NextResponse.json(settings);
  } catch (error) {
    return NextResponse.json({ error: "Failed to update settings" }, { status: 500 });
  }
}
