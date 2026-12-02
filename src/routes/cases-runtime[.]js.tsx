import { createFileRoute } from "@tanstack/react-router";
import js from "@/components/cases/cases-runtime.js.txt?raw";

export const Route = createFileRoute("/cases-runtime.js")({
  server: {
    handlers: {
      GET: () =>
        new Response(js, {
          headers: { "Content-Type": "text/javascript; charset=utf-8", "Cache-Control": "public, max-age=3600" },
        }),
    },
  },
});
