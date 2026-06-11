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
  const packages = await prisma.package.findMany({ orderBy: { monthlyPrice: "asc" } });
  return NextResponse.json(packages);
}

export async function PUT(req: NextRequest) {
  if (!await auth()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json();
  const { id, ...data } = body;
  const pkg = await prisma.package.update({ where: { id }, data });
  return NextResponse.json(pkg);
}
