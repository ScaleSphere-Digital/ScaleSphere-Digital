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
  const clients = await prisma.client.findMany({ orderBy: { joinedAt: "desc" } });
  return NextResponse.json(clients);
}

export async function POST(req: NextRequest) {
  if (!await auth()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json();
  const client = await prisma.client.create({
    data: { name: body.name, company: body.company, email: body.email, phone: body.phone ?? null, service: body.service, status: body.status ?? "active", notes: body.notes ?? null },
  });
  return NextResponse.json(client);
}

export async function PUT(req: NextRequest) {
  if (!await auth()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json();
  const { id, ...data } = body;
  const client = await prisma.client.update({ where: { id }, data });
  return NextResponse.json(client);
}

export async function DELETE(req: NextRequest) {
  if (!await auth()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await req.json();
  await prisma.client.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
