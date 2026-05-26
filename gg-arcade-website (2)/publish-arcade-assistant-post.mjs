import mysql from 'mysql2/promise';
import * as fs from 'fs';

// Read the blog post content
const blogContent = fs.readFileSync('/home/ubuntu/arcade-assistant-blog-post.md', 'utf-8');

// Extract metadata
const title = "Meet the Team: The 9 AI Personalities Powering Your Arcade Experience";
const slug = "arcade-assistant-ai-personalities";
const excerpt = "When you step up to a G&G Arcade cabinet, you're not just playing games—you're interacting with a sophisticated AI-powered system that thinks, adapts, and responds to your needs. Discover the nine specialized AI personalities that make Arcade Assistant the most intelligent arcade platform ever built.";
const category = "Technology";
const tags = JSON.stringify(["Arcade Assistant", "AI", "Technology", "Innovation", "Custom Cabinets"]);

// Connect to database
const connection = await mysql.createConnection(process.env.DATABASE_URL);

try {
  // Check if post already exists
  const [existingPost] = await connection.query(
    'SELECT id FROM blog_posts WHERE slug = ?',
    [slug]
  );

  if (existingPost.length > 0) {
    console.log('Blog post already exists. Updating...');
    await connection.query(
      `UPDATE blog_posts 
       SET title = ?, content = ?, excerpt = ?, category = ?, tags = ?, 
           status = 'published', publishedAt = NOW(), updatedAt = NOW()
       WHERE slug = ?`,
      [title, blogContent, excerpt, category, tags, slug]
    );
    console.log('✅ Blog post updated successfully!');
  } else {
    console.log('Creating new blog post...');
    // Get admin user ID (owner)
    const [adminUser] = await connection.query(
      'SELECT id FROM users WHERE role = "admin" LIMIT 1'
    );
    
    const authorId = adminUser[0]?.id || 1;
    
    await connection.query(
      `INSERT INTO blog_posts (title, slug, excerpt, content, category, tags, status, authorId, publishedAt, createdAt, updatedAt)
       VALUES (?, ?, ?, ?, ?, ?, 'published', ?, NOW(), NOW(), NOW())`,
      [title, slug, excerpt, blogContent, category, tags, authorId]
    );
    console.log('✅ Blog post published successfully!');
  }

  console.log('\n📝 Blog post details:');
  console.log(`   Title: ${title}`);
  console.log(`   Slug: ${slug}`);
  console.log(`   Category: ${category}`);
  console.log(`   URL: /blog/${slug}`);
  console.log('\n🌐 The post is now live and publicly accessible!');

} catch (error) {
  console.error('❌ Error publishing blog post:', error);
  process.exit(1);
} finally {
  await connection.end();
}
