import { defineConfig } from "astro/config";
import site from "./src/site.config.json" with { type: "json" };

export default defineConfig({ site: site.url });
