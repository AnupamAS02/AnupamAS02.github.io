import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

const htmlEscape: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");
  const analyticsEndpoint = (env.VITE_GOATCOUNTER_URL ?? "").replace(
    /[&<>"']/g,
    (character) => htmlEscape[character]
  );

  return {
    plugins: [
      {
        name: "optional-analytics-endpoint",
        transformIndexHtml: {
          order: "pre",
          handler(html) {
            return html.replace("%VITE_GOATCOUNTER_URL%", analyticsEndpoint);
          },
        },
      },
      react(),
      tailwindcss(),
    ],
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, "index.html"),
          readiness: path.resolve(__dirname, "readiness.html"),
          findingTemplate: path.resolve(__dirname, "finding-template.html"),
          portfolioProject: path.resolve(__dirname, "projects/cybersecurity-portfolio.html"),
        },
      },
    },
    resolve: {
      alias: {
        "@components": path.resolve(__dirname, "src/components"),
        "@utils": path.resolve(__dirname, "src/utils"),
      },
    },
  };
});
