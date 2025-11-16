import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ message: "Hello, World!" });
}

export async function POST(req: Request) {
  const data = await req.json();
  const { name } = data;
  if (name) {
    return NextResponse.json({ message: `Hello, ${name}!` });
  }
  return NextResponse.json({ message: "Hello, World!" });
}
