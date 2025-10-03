import { prisma } from "../../../lib/prisma";

export default async function handler(req: any, res: any) {
  const { id } = req.query;

  if (req.method === "POST") {
    const idea = await prisma.idea.update({
      where: { id: Number(id) },
      data: { upvotes: { increment: 1 } },
    });
    res.json(idea);
  } else {
    res.setHeader("Allow", ["POST"]);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
