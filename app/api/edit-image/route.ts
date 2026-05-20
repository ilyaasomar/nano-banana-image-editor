import { NextRequest, NextResponse } from "next/server";
import Replicate from "replicate";
const replicate = new Replicate();

export async function POST(req: NextRequest) {
  try {
    const { prompt, image } = await req.json();
    if (!prompt || !image) {
      return NextResponse.json(
        { error: "Prompt or image is required" },
        { status: 400 },
      );
    }

    // console.log(prompt);

    const input = {
      prompt,
      image_input: Array.isArray(image) ? image : [image],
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
