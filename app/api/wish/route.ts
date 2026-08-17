import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(request: Request) {
  try {
    const { wish } = await request.json();
    if (!wish || typeof wish !== "string") {
      return NextResponse.json({ error: "Invalid wish text" }, { status: 400 });
    }

    // Save to wishes.json at the workspace root directory
    const filePath = path.join(process.cwd(), "wishes.json");

    let existingWishes = [];
    if (fs.existsSync(filePath)) {
      try {
        const fileContent = fs.readFileSync(filePath, "utf-8");
        existingWishes = JSON.parse(fileContent);
      } catch (err) {
        console.error("Error parsing existing wishes.json:", err);
      }
    }

    const newWishEntry = {
      wish,
      timestamp: new Date().toISOString(),
    };

    existingWishes.push(newWishEntry);
    fs.writeFileSync(filePath, JSON.stringify(existingWishes, null, 2), "utf-8");

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to write wish entry:", error);
    return NextResponse.json({ error: "Failed to save wish on server" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const filePath = path.join(process.cwd(), "wishes.json");
    if (!fs.existsSync(filePath)) {
      return NextResponse.json([]);
    }
    const fileContent = fs.readFileSync(filePath, "utf-8");
    const wishes = JSON.parse(fileContent);
    return NextResponse.json(wishes);
  } catch (error) {
    return NextResponse.json({ error: "Failed to read wishes" }, { status: 500 });
  }
}
