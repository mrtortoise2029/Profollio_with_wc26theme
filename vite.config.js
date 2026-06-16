import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          react: ["react", "react-dom"],
          motion: ["framer-motion", "@react-spring/web", "gsap"],
          three: ["three"],
          fiber: ["@react-three/fiber"],
          drei: ["@react-three/drei"],
          postfx: ["@react-three/postprocessing", "postprocessing"],
        },
      },
    },
  },
});
