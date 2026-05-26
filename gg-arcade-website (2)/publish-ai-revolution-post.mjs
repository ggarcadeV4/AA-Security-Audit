import mysql from 'mysql2/promise';
import * as fs from 'fs';

// Read the blog post content
const blogContent = fs.readFileSync('/home/ubuntu/ai-revolution-blog-post.md', 'utf-8');

// Extract metadata
const title = "How AI is Revolutionizing the Arcade Gaming Experience";
const slug = "ai-revolutionizing-arcade-gaming";
const excerpt = "Step into any classic arcade, and you'll instantly recognize the rhythmic hum of machines, the glow of pixelated screens, and that unmistakable mix of excitement and nostalgia. Discover how artificial intelligence is enhancing the arcade experience without taking away its soul—blending heritage with innovation to create intelligent, adaptive gameplay.";
const category = "Technology";
const tags = JSON.stringify(["AI", "Arcade Gaming", "Technology", "Innovation", "Game Design", "Nostalgia"]);
const publishedAt = new Date('2025-11-10'); // Original publication date from the post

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
           status = 'published', publishedAt = ?, updatedAt = NOW()
       WHERE slug = ?`,
      [title, blogContent, excerpt, category, tags, publishedAt, slug]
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
       VALUES (?, ?, ?, ?, ?, ?, 'published', ?, ?, NOW(), NOW())`,
      [title, slug, excerpt, blogContent, category, tags, authorId, publishedAt]
    );
    console.log('✅ Blog post published successfully!');
  }

  console.log('\n📝 Blog post details:');
  console.log(`   Title: ${title}`);
  console.log(`   Slug: ${slug}`);
  console.log(`   Category: ${category}`);
  console.log(`   Published Date: ${publishedAt.toLocaleDateString()}`);
  console.log(`   URL: /blog/${slug}`);
  console.log('\n🌐 The post is now live and publicly accessible!');

} catch (error) {
  console.error('❌ Error publishing blog post:', error);
  process.exit(1);
} finally {
  await connection.end();
}
