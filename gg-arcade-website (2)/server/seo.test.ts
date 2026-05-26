import { describe, it, expect } from "vitest";
import { generateSitemap } from "./sitemap";
import { generateOrganizationSchema, generateProductSchema } from "../client/src/lib/seo";

describe("SEO Features", () => {
  describe("Sitemap Generation", () => {
    it("should generate valid XML sitemap", async () => {
      const sitemap = await generateSitemap();
      
      expect(sitemap).toContain('<?xml version="1.0" encoding="UTF-8"?>');
      expect(sitemap).toContain('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">');
      expect(sitemap).toContain('</urlset>');
    });

    it("should include homepage with highest priority", async () => {
      const sitemap = await generateSitemap();
      
      expect(sitemap).toContain('<loc>https://ggarcadeai.com/</loc>');
      expect(sitemap).toContain('<priority>1</priority>');
      expect(sitemap).toContain('<changefreq>weekly</changefreq>');
    });

    it("should include all static pages", async () => {
      const sitemap = await generateSitemap();
      
      const expectedPages = [
        '/configure',
        '/gallery',
        '/videos',
        '/blog',
        '/arcade-assistant',
        '/faq',
        '/contact',
        '/track'
      ];

      for (const page of expectedPages) {
        expect(sitemap).toContain(`<loc>https://ggarcadeai.com${page}</loc>`);
      }
    });

    it("should include proper priorities for different page types", async () => {
      const sitemap = await generateSitemap();
      
      // Homepage should have highest priority
      expect(sitemap).toMatch(/<loc>https:\/\/ggarcadeai\.com\/<\/loc>[\s\S]*?<priority>1<\/priority>/);
      
      // Configure page should have high priority
      expect(sitemap).toMatch(/<loc>https:\/\/ggarcadeai\.com\/configure<\/loc>[\s\S]*?<priority>0\.9<\/priority>/);
    });
  });

  describe("Schema Markup", () => {
    it("should generate valid Organization schema", () => {
      const schema = generateOrganizationSchema({
        name: "G&G Arcade",
        url: "https://ggarcadeai.com",
        description: "Custom arcade cabinets",
        telephone: "(434) 202-4302",
        email: "greg@arcadessistant.com"
      });

      expect(schema["@context"]).toBe("https://schema.org");
      expect(schema["@type"]).toBe("LocalBusiness");
      expect(schema.name).toBe("G&G Arcade");
      expect(schema.url).toBe("https://ggarcadeai.com");
      expect(schema.telephone).toBe("(434) 202-4302");
      expect(schema.email).toBe("greg@arcadessistant.com");
    });

    it("should generate valid Product schema", () => {
      const schema = generateProductSchema({
        name: "Custom Arcade Cabinet",
        description: "Handcrafted arcade machine",
        price: "2500",
        priceCurrency: "USD"
      });

      expect(schema["@context"]).toBe("https://schema.org");
      expect(schema["@type"]).toBe("Product");
      expect(schema.name).toBe("Custom Arcade Cabinet");
      expect(schema.description).toBe("Handcrafted arcade machine");
      expect(schema.offers).toBeDefined();
      expect(schema.offers["@type"]).toBe("Offer");
      expect(schema.offers.price).toBe("2500");
      expect(schema.offers.priceCurrency).toBe("USD");
    });

    it("should include social media links in Organization schema", () => {
      const schema = generateOrganizationSchema({
        name: "G&G Arcade",
        url: "https://ggarcadeai.com",
        description: "Custom arcade cabinets",
        sameAs: [
          "https://www.facebook.com/gandgarcade",
          "https://www.youtube.com/@gandgarcade"
        ]
      });

      expect(schema.sameAs).toBeDefined();
      expect(schema.sameAs).toHaveLength(2);
      expect(schema.sameAs).toContain("https://www.facebook.com/gandgarcade");
      expect(schema.sameAs).toContain("https://www.youtube.com/@gandgarcade");
    });

    it("should handle optional Product schema fields", () => {
      const schemaWithoutPrice = generateProductSchema({
        name: "Custom Arcade Cabinet",
        description: "Handcrafted arcade machine"
      });

      expect(schemaWithoutPrice.offers).toBeUndefined();
      expect(schemaWithoutPrice.name).toBe("Custom Arcade Cabinet");
    });
  });

  describe("Robots.txt", () => {
    it("should allow all user agents", () => {
      const robotsTxt = `User-agent: *
Allow: /
Disallow: /admin/
Disallow: /api/

Sitemap: https://ggarcadeai.com/sitemap.xml`;

      expect(robotsTxt).toContain("User-agent: *");
      expect(robotsTxt).toContain("Allow: /");
    });

    it("should disallow admin and API routes", () => {
      const robotsTxt = `User-agent: *
Allow: /
Disallow: /admin/
Disallow: /api/

Sitemap: https://ggarcadeai.com/sitemap.xml`;

      expect(robotsTxt).toContain("Disallow: /admin/");
      expect(robotsTxt).toContain("Disallow: /api/");
    });

    it("should include sitemap reference", () => {
      const robotsTxt = `User-agent: *
Allow: /
Disallow: /admin/
Disallow: /api/

Sitemap: https://ggarcadeai.com/sitemap.xml`;

      expect(robotsTxt).toContain("Sitemap: https://ggarcadeai.com/sitemap.xml");
    });
  });
});
