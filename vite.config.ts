import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  base: "/VisionTrackAi-Space-Edition/",
  plugins: [react(), tailwindcss()],
  resolve: {
    tsconfigPaths: true,
  },
});
