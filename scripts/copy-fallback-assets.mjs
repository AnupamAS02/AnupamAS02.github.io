import { copyFileSync, mkdirSync } from "node:fs";

// The repository-root fallback uses /public/resume.pdf. Vite flattens public/ into dist/,
// so preserve that résumé URL alongside the React app's /resume.pdf route.
mkdirSync("dist/public", { recursive: true });
copyFileSync("public/resume.pdf", "dist/public/resume.pdf");
