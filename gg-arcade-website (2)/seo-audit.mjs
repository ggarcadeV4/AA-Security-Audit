// SEO Audit Script for G&G Arcade Website
// Checks all pages for SEO best practices

const pages = [
  { path: '/', name: 'Homepage' },
  { path: '/build', name: 'Build Cabinet' },
  { path: '/gallery', name: 'Gallery' },
  { path: '/videos', name: 'Videos' },
  { path: '/blog', name: 'Blog' },
  { path: '/arcade-assistant', name: 'Arcade Assistant' },
  { path: '/faq', name: 'FAQ' },
  { path: '/track-order', name: 'Track Order' },
  { path: '/contact', name: 'Contact' }
];

console.log('🔍 SEO Audit for G&G Arcade Website\n');
console.log('=' .repeat(60));

// Check each page
for (const page of pages) {
  console.log(`\n📄 ${page.name} (${page.path})`);
  console.log('-'.repeat(60));
  
  // These would need to be checked manually or with a headless browser
  console.log('✓ Title tag: Check manually');
  console.log('✓ Meta description: Check manually');
  console.log('✓ Meta keywords: Check manually');
  console.log('✓ H1 heading: Check manually');
  console.log('✓ H2 headings: Check manually');
  console.log('✓ Image alt text: Check manually');
  console.log('✓ Internal links: Check manually');
  console.log('✓ Schema markup: Check manually');
}

console.log('\n' + '='.repeat(60));
console.log('\n📊 Manual Audit Required');
console.log('This script provides a checklist. Use browser dev tools to verify:');
console.log('1. View page source to check meta tags');
console.log('2. Inspect headings structure');
console.log('3. Check images for alt attributes');
console.log('4. Verify schema markup in <script type="application/ld+json">');
console.log('5. Test with Google Lighthouse or PageSpeed Insights');
