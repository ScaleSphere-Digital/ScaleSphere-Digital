import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";

async function auth() {
  const session = await getServerSession(authOptions);
  return !!session;
}

export async function GET() {
  if (!await auth()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const items = await prisma.portfolio.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json(items);
}

export async function POST(req: NextRequest) {
  if (!await auth()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json();
  const item = await prisma.portfolio.create({
    data: { title: body.title, client: body.client, category: body.category, challenge: body.challenge, solution: body.solution, results: body.results, tags: body.tags, published: body.published ?? false },
  });
  return NextResponse.json(item);
}

export async function PUT(req: NextRequest) {
  if (!await auth()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json();
  const { id, ...data } = body;
  const item = await prisma.portfolio.update({ where: { id }, data });
  return NextResponse.json(item);
}

export async function DELETE(req: NextRequest) {
  if (!await auth()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await req.json();
  await prisma.portfolio.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
