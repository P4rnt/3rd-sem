import { copyFileSync, mkdirSync } from "node:fs";

mkdirSync("public", { recursive: true });
copyFileSync(
  "node_modules/pdfjs-dist/legacy/build/pdf.worker.min.mjs",
  "public/pdf.worker.min.mjs",
);
copyFileSync("node_modules/pdfjs-dist/LICENSE", "public/PDFJS-LICENSE.txt");
