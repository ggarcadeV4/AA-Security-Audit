import { generateImage } from "./_core/imageGeneration";
import { storagePut } from "./storage";

/**
 * Generate a branded social media graphic for a blog post
 * @param title - Blog post title
 * @param category - Blog post category
 * @param excerpt - Short excerpt (optional)
 * @returns URL of the generated social media graphic
 */
export async function generateSocialGraphic(
  title: string,
  category: string,
  excerpt?: string
): Promise<string> {
  // Create a detailed prompt for the social media graphic
  const prompt = `Create a professional social media graphic (1200x630px) for a blog post with the following details:

Title: "${title}"
Category: ${category}
${excerpt ? `Excerpt: "${excerpt.substring(0, 150)}..."` : ''}

Design Requirements:
- Modern, sleek design with a dark background featuring purple and blue gradient accents
- Large, bold title text in white that's easy to read
- G&G Arcade branding with retro arcade aesthetic elements (pixel art accents, neon glow effects)
- Category badge in the top right corner
- Subtle arcade cabinet silhouette or joystick/button graphics in the background
- Professional typography with high contrast for readability
- Include small "ggarcadeai.com" text at the bottom
- Overall aesthetic: blend of retro arcade nostalgia with modern tech sophistication

The graphic should be eye-catching on social media feeds while maintaining a professional, branded look that represents custom arcade cabinet craftsmanship and AI-enhanced gaming technology.`;

  try {
    // Generate the image using the built-in image generation service
    const result = await generateImage({ prompt });
    
    if (!result.url) {
      throw new Error("Image generation did not return a URL");
    }
    
    const imageUrl = result.url;

    // Download the generated image
    const response = await fetch(imageUrl);
    if (!response.ok) {
      throw new Error(`Failed to download generated image: ${response.statusText}`);
    }
    const imageBuffer = Buffer.from(await response.arrayBuffer());

    // Generate a unique filename
    const timestamp = Date.now();
    const slugifiedTitle = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .substring(0, 50);
    const filename = `blog-social/${slugifiedTitle}-${timestamp}.png`;

    // Upload to S3 storage
    const { url: s3Url } = await storagePut(filename, imageBuffer, "image/png");

    return s3Url;
  } catch (error) {
    console.error("Error generating social graphic:", error);
    // Return a fallback default image URL if generation fails
    return "https://ggarcadeai.com/og-default.png";
  }
}

/**
 * Batch generate social graphics for multiple blog posts
 * @param posts - Array of blog post objects with title, category, and excerpt
 * @returns Map of post IDs to generated image URLs
 */
export async function batchGenerateSocialGraphics(
  posts: Array<{ id: number; title: string; category: string; excerpt?: string }>
): Promise<Map<number, string>> {
  const results = new Map<number, string>();

  for (const post of posts) {
    try {
      const imageUrl = await generateSocialGraphic(
        post.title,
        post.category,
        post.excerpt || undefined
      );
      results.set(post.id, imageUrl);
      
      // Add a small delay to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 2000));
    } catch (error) {
      console.error(`Failed to generate graphic for post ${post.id}:`, error);
      results.set(post.id, "https://ggarcadeai.com/og-default.png");
    }
  }

  return results;
}
