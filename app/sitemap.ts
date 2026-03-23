import { MetadataRoute } from "next";

const BASE_URL = "https://regalofficial.com"; // ← update to your domain

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["/", "/collections", "/lookbook", "/about", "/press", "/contact"];

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.8,
  }));
}
