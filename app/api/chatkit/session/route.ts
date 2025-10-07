import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { deviceId } = await req.json();

    if (!deviceId) {
      return NextResponse.json(
        { error: "Missing 'deviceId' field" },
        { status: 400 }
      );
    }

    const response = await fetch("https://api.openai.com/v1/chatkit/sessions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "OpenAI-Beta": "chatkit_beta=v1",
        Authorization: `Bearer ${process.env.OPENAI_API_SECRET_KEY}`,
      },
      body: JSON.stringify({
        workflow: {
          id: "wf_68e463f1242c81909afd436a37feb8f10c51dcd8bf8b8902",
        },
        user: "deviceId",
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error("ChatKit error:", error);
      return NextResponse.json(
        { error: "Failed to get ChatKit session token" },
        { status: response.status }
      );
    }

    const data = await response.json();
    const token = data?.client_secret;

    return NextResponse.json(
      { token }
    );
  } catch (err) {
    console.error("Server error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
