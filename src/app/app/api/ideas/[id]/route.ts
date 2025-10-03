// import { NextRequest, NextResponse } from "next/server";
// import { prisma } from "../../../../lib/prisma";

// // GET single idea by id
// export async function GET(
//   req: NextRequest,
//   context: { params: Promise<{ id: string }> }
// ) {
//   try {
//     const { id } = await context.params; // note: await here
//     const idea = await prisma.idea.findUnique({
//       where: { id },
//     });

//     if (!idea) {
//       return NextResponse.json({ error: "Idea not found" }, { status: 404 });
//     }

//     return NextResponse.json(idea);
//   } catch (err) {
//     console.error("GET /api/ideas/[id] error:", err);
//     return NextResponse.json({ error: "Failed to fetch idea" }, { status: 500 });
//   }
// }

// // POST: increment votes (upvote)
// export async function POST(
//   req: NextRequest,
//   context: { params: Promise<{ id: string }> }
// ) {
//   try {
//     const { id } = await context.params; // await required
//     const updatedIdea = await prisma.idea.update({
//       where: { id },
//       data: { votes: { increment: 1 } },
//     });

//     return NextResponse.json(updatedIdea);
//   } catch (err) {
//     console.error("POST /api/ideas/[id] error:", err);
//     return NextResponse.json({ error: "Failed to upvote idea" }, { status: 500 });
//   }
// }


// import { NextRequest, NextResponse } from "next/server";
// import { prisma } from "../../../../lib/prisma";

// export async function GET(req: NextRequest, context: { params: Promise<{ id: string }> }) {
//   const { id } = await context.params;
//   const idea = await prisma.idea.findUnique({ where: { id } });
//   if (!idea) return NextResponse.json({ error: "Idea not found" }, { status: 404 });
//   return NextResponse.json(idea);
// }

// export async function POST(req: NextRequest, context: { params: Promise<{ id: string }> }) {
//   const { id } = await context.params;
//   const updatedIdea = await prisma.idea.update({
//     where: { id },
//     data: { votes: { increment: 1 } },
//   });
//   return NextResponse.json(updatedIdea);
// }
// import { NextRequest, NextResponse } from "next/server";
// import { prisma } from "../../../../lib/prisma";

// export async function POST(
//   req: NextRequest,
//   { params }: { params: { id: string } }
// ) {
//   const updated = await prisma.idea.update({
//     where: { id: params.id },
//     data: { votes: { increment: 1 } },
//   });
//   return NextResponse.json(updated);
// }


import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const { id } = params;
  const { votes } = await req.json();

  if (votes === undefined) {
    return NextResponse.json({ error: "Votes required" }, { status: 400 });
  }

  const updatedIdea = await prisma.idea.update({
    where: { id },
    data: { votes },
  });

  return NextResponse.json(updatedIdea);
}
