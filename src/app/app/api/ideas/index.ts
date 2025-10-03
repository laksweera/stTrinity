// app/pages/api/ideas/index.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";

export async function GET() {
  try {
    const ideas = await prisma.idea.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(ideas);
  } catch (err) {
    console.error("GET /api/ideas error:", err);
    return NextResponse.json({ error: "Failed to fetch ideas" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const { content } = await req.json();
    if (!content || content.length > 280) {
      return NextResponse.json(
        { error: "Content is required and max 280 characters" },
        { status: 400 }
      );
    }

    const newIdea = await prisma.idea.create({
      data: { content, votes: 0 },
    });

    return NextResponse.json(newIdea, { status: 201 });
  } catch (err) {
    console.error("POST /api/ideas error:", err);
    return NextResponse.json({ error: "Failed to create idea" }, { status: 500 });
  }
}
