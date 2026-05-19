import { NextRequest, NextResponse } from "next/server";
import Replicate from "replicate";
const replicate = new Replicate();

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();
    if (!prompt) {
      return NextResponse.json(
        { error: "Prompt is required" },
        { status: 400 },
      );
    }

    // console.log(prompt);

    const input = {
      prompt,
      aspect_ratio: "1:1",
      output_format: "jpg",
    };

    const output = await replicate.run("google/nano-banana-2", { input });
    // console.log(output.url());
    // Get the URL from FileOutput
    const outputUrl = (output as any).url();
    console.log("Output is HERE", outputUrl);
    return NextResponse.json({
      success: true,
      output: outputUrl,
      message: "Image generated successfully",
    });
  } catch (error: any) {
    console.error("Error:", error);

    return NextResponse.json(
      {
        error: "Failed to generate image",
        details: error.message,
        success: false,
      },
      { status: 500 },
    );
  }
}
