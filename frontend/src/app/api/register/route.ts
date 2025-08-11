import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const APP_URL = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";

  try {
    const body = await req.json();

    const backendRes = await fetch(`${APP_URL}/api/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data = await backendRes.json();

    if (!backendRes.ok) {
      return NextResponse.json(
        {
          success: false,
          message: data.message ?? "Registration failed",
          errors: data.errors ?? [],
        },
        { status: backendRes.status }
      );
    }

    return NextResponse.json(data, { status: 201 });
  } catch (error: Error | unknown) {
    if (error instanceof Error) {
      return NextResponse.json(
        { message: error.message || "Something went wrong" },
        { status: 500 }
      );
    } else {
      return NextResponse.json(
        { message: "An unknown error occurred" },
        { status: 500 }
      );
    }
  }
}