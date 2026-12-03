import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    { error: "C and C++ now compile in the Codeverse browser engine. Java integration is pending." },
    { status: 501 }
  );
}
