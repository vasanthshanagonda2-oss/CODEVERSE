import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    { error: "C and C++ now compile in the Skillora browser engine. Java integration is pending." },
    { status: 501 }
  );
}
