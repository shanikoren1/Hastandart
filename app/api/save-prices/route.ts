import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { products } = await req.json();

    const token = process.env.GITHUB_TOKEN;
    const repo = process.env.GITHUB_REPO || "hastandart/GFAHU";
    const filePath = "data/products.json";

    // Get current file SHA (needed for update)
    const getRes = await fetch(
      `https://api.github.com/repos/${repo}/contents/${filePath}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/vnd.github+json",
        },
      }
    );

    if (!getRes.ok) {
      return NextResponse.json({ error: "Failed to fetch file" }, { status: 500 });
    }

    const fileData = await getRes.json();
    const sha = fileData.sha;

    // Update the file
    const content = Buffer.from(
      JSON.stringify(products, null, 2)
    ).toString("base64");

    const updateRes = await fetch(
      `https://api.github.com/repos/${repo}/contents/${filePath}`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/vnd.github+json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: "Update product prices via admin panel",
          content,
          sha,
        }),
      }
    );

    if (!updateRes.ok) {
      return NextResponse.json({ error: "Failed to update file" }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
