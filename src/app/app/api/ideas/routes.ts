// import { NextRequest, NextResponse } from "next/server";
// import { prisma } from "../../../lib/prisma";

// export async function GET() {
//   const ideas = await prisma.idea.findMany({ orderBy: { createdAt: "desc" } });
//   return NextResponse.json(ideas);
// }

// export async function POST(req: NextRequest) {
//   const { content } = await req.json();
//   if (!content) return NextResponse.json({ error: "Content is required" }, { status: 400 });

//   const idea = await prisma.idea.create({ data: { content } });
//   return NextResponse.json(idea);
// }
// import { NextRequest, NextResponse } from "next/server";
// import { prisma } from "../../../lib/prisma";

// export async function GET() {
//   const ideas = await prisma.idea.findMany({ orderBy: { createdAt: "desc" } });
//   return NextResponse.json(ideas);
// }

// export async function POST(req: NextRequest) {
//   const { content } = await req.json();
//   if (!content || content.length > 280) {
//     return NextResponse.json({ error: "Content invalid" }, { status: 400 });
//   }
//   const idea = await prisma.idea.create({ data: { content } });
//   return NextResponse.json(idea);
// }


import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET() {
  const ideas = await prisma.idea.findMany({
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(ideas);
}

export async function POST(req: NextRequest) {
  const { content } = await req.json();
  if (!content) {
    return NextResponse.json({ error: "Content is required" }, { status: 400 });
  }

  const idea = await prisma.idea.create({
    data: { content },
  });
  return NextResponse.json(idea);
}
