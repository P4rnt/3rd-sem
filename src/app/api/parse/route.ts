import { NextResponse } from "next/server";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const maxBytes = 15 * 1024 * 1024;

export async function POST(request: Request) {
  const form = await request.formData();
  const file = form.get("file");
  if (
    !(file instanceof File) ||
    !file.name.toLowerCase().endsWith(".pdf") ||
    (file.type && file.type !== "application/pdf")
  ) {
    return NextResponse.json({ error: "Choose a PDF file." }, { status: 400 });
  }
  if (file.size > maxBytes) {
    return NextResponse.json(
      { error: "PDF must be 15 MB or smaller." },
      { status: 413 },
    );
  }

  try {
    const pdf = await getDocument({
      data: new Uint8Array(await file.arrayBuffer()),
      isEvalSupported: false,
    }).promise;
    const pages: string[] = [];
    for (let number = 1; number <= pdf.numPages; number += 1) {
      const page = await pdf.getPage(number);
      const content = await page.getTextContent();
      pages.push(
        content.items.map((item) => ("str" in item ? item.str : "")).join(" "),
      );
    }
    const text = pages.join("\n");
    const courseCodes = [...new Set(text.match(/\b\d{7}\b/g) ?? [])];
    const seen = new Set<string>();
    const unitHeadings: string[] = [];
    let activeCode = "unmapped";
    pages.forEach((page, index) => {
      activeCode =
        page.match(/A\)\s*Course\s*Code\s*:\s*(\d{7})/i)?.[1] ?? activeCode;
      for (const match of page.matchAll(
        /Unit\s*[-–]?\s*(\d+(?:\.\d+)?)\s+([\s\S]*?)(?=Unit\s*[-–]?\s*\d+(?:\.\d+)?\s+|$)/gi,
      )) {
        const number = match[1];
        const identity = `${activeCode}:${number}`;
        if (seen.has(identity)) continue;
        const section = match[2].replace(/\s+/g, " ").trim();
        const prefix = number.split(".")[0];
        const topicStart = section.search(
          new RegExp(`\\b${prefix}\\.\\d+\\s+`),
        );
        const title = (
          topicStart > 0 ? section.slice(0, topicStart) : section.slice(0, 140)
        )
          .replace(/\s+/g, " ")
          .replace(/\s+[A-Z]{1,3}\d?\s+\d+.*$/, "")
          .trim();
        if (title.length < 4 || title.length > 130) continue;
        seen.add(identity);
        unitHeadings.push(
          `p. ${index + 1} · ${activeCode} · Unit ${number}: ${title}`,
        );
      }
    });
    return NextResponse.json({
      name: file.name,
      pages: pdf.numPages,
      words: text.trim().split(/\s+/).length,
      courseCodes,
      unitHeadings: unitHeadings.slice(0, 60),
      needsReview: true,
      stored: false,
    });
  } catch (error) {
    console.error("PDF parse failed", error);
    return NextResponse.json(
      {
        error:
          "We could not read this PDF. Try a text-based PDF or check its password.",
      },
      { status: 422 },
    );
  }
}
