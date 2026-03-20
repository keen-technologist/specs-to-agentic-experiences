import { NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

export async function POST(req: Request) {
  const { title, html } = await req.json();

  // Generate a filename from the title + timestamp
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  const timestamp = Date.now();
  const filename = `${slug}-${timestamp}.html`;

  // Save to public/reports/ so it's directly accessible
  const reportsDir = path.join(process.cwd(), "public", "reports");
  await mkdir(reportsDir, { recursive: true });
  await writeFile(path.join(reportsDir, filename), html, "utf-8");

  const url = `/reports/${filename}`;
  return NextResponse.json({ url, filename });
}
