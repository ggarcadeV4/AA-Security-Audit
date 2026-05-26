# Emulator Guide Template & Roadmap

**Purpose:** This document serves as a comprehensive template and roadmap for creating new emulator guides (DuckStation, Dolphin, PCSX2, PPSSPP, Citra/Lime3DS, RPCS3, etc.) that match the quality, features, and SEO optimization of the existing RetroArch and MAME guides.

**Target Audience:** Future AI agents, developers, or content creators building emulation guides for G&G Arcade website.

---

## Table of Contents

1. [Content Structure](#content-structure)
2. [Technical Features](#technical-features)
3. [SEO Optimization](#seo-optimization)
4. [Visual Design Elements](#visual-design-elements)
5. [Implementation Checklist](#implementation-checklist)
6. [File Locations](#file-locations)

---

## Content Structure

### 1. Guide Format: 20-Question SEO Methodology

**Process:**
1. Generate 20 SEO-focused questions about the emulator
2. User reviews and curates questions
3. Write comprehensive answers in professional, technical style
4. Organize into logical sections with clear hierarchy

**Content Rules:**
- **Universal language:** Avoid third-person narratives (no "Sentinel" references)
- **SEO-friendly:** Natural keyword usage, descriptive headings
- **Professional tone:** Direct, instructional, authoritative
- **Technical accuracy:** Battle-tested configurations from real builds
- **No gatekeeping:** Never link to BIOS files or ROM sites

### 2. Required Sections

Every emulator guide must include:

1. **Introduction**
   - What is [Emulator]?
   - Why use it for arcade cabinets?
   - Key benefits and use cases

2. **Installation & Setup**
   - Installation on Windows
   - Initial configuration
   - File structure overview

3. **Controller Configuration**
   - Arcade joystick mapping
   - Button configuration
   - 2-player setup
   - I-PAC integration (if applicable)

4. **Video Configuration**
   - CRT monitor settings
   - LCD cabinet settings
   - Screen rotation for vertical games
   - Aspect ratio settings

5. **Performance Optimization**
   - Performance tuning
   - Input lag reduction
   - Audio configuration

6. **Troubleshooting**
   - Common issues and fixes
   - Black screen troubleshooting
   - Controller issues
   - Recovery procedures

7. **Advanced Topics**
   - Configuration hierarchy/precedence
   - Backup strategies
   - Best practices for cabinet stability

### 3. "If You Only Remember One Thing" Callouts

**Purpose:** Strategic retention-enhancing callouts at key conceptual moments

**Implementation:**
```tsx
<div className="bg-gradient-to-r from-yellow-50 to-orange-50 border-l-4 border-yellow-500 p-6 my-8 rounded-r-lg">
  <div className="flex items-start gap-3">
    <span className="text-3xl">💡</span>
    <div>
      <p className="font-bold text-lg text-gray-900 mb-2">
        If You Only Remember One Thing:
      </p>
      <p className="text-gray-800 leading-relaxed">
        [Key concept in one sentence]
      </p>
    </div>
  </div>
</div>
```

**Placement:** Add 2-3 callouts per guide at critical learning moments

---

## Technical Features

### 1. Search Functionality

**Required Components:**
- Search input with placeholder text
- Real-time text highlighting (yellow background, black text)
- Match counter display ("X matches found" in cyan)
- Table of contents filtering
- Scroll spy navigation

**Implementation:**
```tsx
const [searchTerm, setSearchTerm] = useState("");
const [matchCount, setMatchCount] = useState(0);

// Highlight matching text in content
useEffect(() => {
  if (searchTerm.length < 2) {
    // Remove highlights
    return;
  }
  
  const contentArea = document.querySelector('[data-content-area]');
  // Implement highlighting logic
  // Update matchCount state
}, [searchTerm]);
```

### 2. Scroll Spy Navigation

**Purpose:** Automatically highlight active section in TOC as user scrolls

**Implementation:**
```tsx
const [activeSection, setActiveSection] = useState("");

useEffect(() => {
  const handleScroll = () => {
    const sections = document.querySelectorAll('[id]');
    let currentSection = "";
    
    sections.forEach(section => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= 100 && rect.bottom >= 100) {
        currentSection = section.id;
      }
    });
    
    setActiveSection(currentSection);
  };
  
  window.addEventListener('scroll', handleScroll);
  return () => window.removeEventListener('scroll', handleScroll);
}, []);
```

### 3. Video Tutorial Integration

**Required Elements:**
- YouTube video links in blue callout boxes
- "Watch Tutorial" badges next to section headings
- Descriptive context for each video

**Badge Implementation:**
```tsx
<span className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-100 text-blue-700 text-sm font-medium rounded-full ml-3">
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
    <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" />
  </svg>
  Watch Tutorial
</span>
```

**Video Box Implementation:**
```tsx
<div className="bg-blue-50 border-l-4 border-blue-500 p-6 my-6 rounded-r-lg">
  <div className="flex items-start gap-3">
    <svg className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1">
      {/* Play icon SVG */}
    </svg>
    <div>
      <p className="font-semibold text-blue-900 mb-2">Video Tutorial</p>
      <p className="text-blue-800 mb-3">[Description]</p>
      <a href="[YouTube URL]" target="_blank" rel="noopener noreferrer" 
         className="text-blue-600 hover:text-blue-800 underline font-medium">
        [Video Title] →
      </a>
    </div>
  </div>
</div>
```

### 4. Official Emulator Logo

**Requirements:**
- Upload official logo to CDN via `manus-upload-file`
- Display in guide header (64-80px responsive)
- Display in landing page card (80px)
- Generate favicon (32x32, 16x16)

**Header Implementation:**
```tsx
<div className="flex items-center gap-4 mb-4">
  <img 
    src="[CDN URL]" 
    alt="[Emulator] Logo" 
    className="w-16 h-16 md:w-20 md:h-20 object-contain"
  />
  <h1 className="text-4xl md:text-5xl font-bold text-white">
    The Complete [Emulator] Guide for Arcade Cabinets
  </h1>
</div>
```

### 5. Favicon Integration

**Process:**
1. Convert logo to favicon: `convert logo.png -resize 32x32 favicon.ico`
2. Add dynamic favicon via useEffect:

```tsx
useEffect(() => {
  const link = document.querySelector("link[rel~='icon']") as HTMLLinkElement || document.createElement('link');
  link.type = 'image/x-icon';
  link.rel = 'icon';
  link.href = '/[emulator]-favicon.ico';
  document.getElementsByTagName('head')[0].appendChild(link);
}, []);
```

---

## SEO Optimization

### 1. Document Title

```tsx
useEffect(() => {
  document.title = "[Emulator] Arcade Cabinet Setup Guide 2026 | G&G Arcade";
}, []);
```

### 2. Breadcrumb Schema Markup

**Required for all guides:**

```tsx
useEffect(() => {
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.text = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": window.location.origin
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Emulation Guides",
        "item": `${window.location.origin}/emulation-guides`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "[Emulator] Guide",
        "item": window.location.href
      }
    ]
  });
  document.getElementsByTagName('head')[0].appendChild(script);
}, []);
```

### 3. Future SEO Enhancements (Optional)

- Article schema markup (author, datePublished, dateModified)
- FAQ schema for common questions
- Video schema for embedded tutorials
- Organization schema on homepage

---

## Visual Design Elements

### 1. Color Scheme

**Consistent across all guides:**
- Background: Dark navy/purple gradient
- Primary text: White
- Secondary text: Light gray
- Accent: Cyan/blue for links and highlights
- Callouts: Yellow/orange gradient for retention boxes
- Video boxes: Blue gradient
- Search highlights: Yellow background (#fbbf24), black text

### 2. Typography

- Headings: Bold, large, clear hierarchy
- Body: Readable line height, adequate spacing
- Code blocks: Monospace font, syntax highlighting
- Lists: Adequate spacing between items

### 3. Visual Hierarchy Diagrams

**For configuration precedence concepts:**

```tsx
<div className="flex items-center justify-center gap-4 my-8 flex-wrap">
  <div className="px-6 py-3 bg-blue-500 text-white rounded-lg font-semibold">
    Global
  </div>
  <span className="text-white text-2xl">→</span>
  <div className="px-6 py-3 bg-purple-500 text-white rounded-lg font-semibold">
    Core
  </div>
  <span className="text-white text-2xl">→</span>
  <div className="px-6 py-3 bg-pink-500 text-white rounded-lg font-semibold">
    Directory
  </div>
  <span className="text-white text-2xl">→</span>
  <div className="px-6 py-3 bg-red-500 text-white rounded-lg font-semibold">
    Game
  </div>
</div>
```

---

## Implementation Checklist

### Phase 1: Content Creation
- [ ] Generate 20 SEO-focused questions
- [ ] User reviews and curates questions
- [ ] Write comprehensive answers (2000+ words)
- [ ] Organize into logical sections
- [ ] Add 2-3 "If You Only Remember One Thing" callouts
- [ ] Review for universal language (no third-person narratives)

### Phase 2: Technical Features
- [ ] Implement search functionality with text highlighting
- [ ] Add match counter display
- [ ] Implement scroll spy navigation
- [ ] Add table of contents with smooth scrolling
- [ ] Test search and navigation on mobile devices

### Phase 3: Video Integration
- [ ] Search YouTube for relevant tutorials (5-7 videos)
- [ ] Add video links in blue callout boxes
- [ ] Add "Watch Tutorial" badges to section headings
- [ ] Verify all video links work correctly

### Phase 4: Branding & SEO
- [ ] Upload official emulator logo to CDN
- [ ] Add logo to guide header
- [ ] Generate favicon from logo
- [ ] Add dynamic favicon via useEffect
- [ ] Implement document title
- [ ] Add breadcrumb schema markup
- [ ] Test schema validation in browser console

### Phase 5: Landing Page Integration
- [ ] Update EmulationGuides.tsx with new emulator card
- [ ] Add logo to landing page card
- [ ] Add description and "View Guide" button
- [ ] Test card navigation

### Phase 6: Chatbot Integration
- [ ] Extract key content for Giga Glitch knowledge base
- [ ] Update server/chatbot-knowledge.ts
- [ ] Test chatbot with emulator-specific questions
- [ ] Verify chatbot can reference guide content

### Phase 7: Testing & Validation
- [ ] Test all search functionality
- [ ] Test scroll spy navigation
- [ ] Test video links
- [ ] Test favicon display
- [ ] Validate breadcrumb schema
- [ ] Test mobile responsiveness
- [ ] Cross-browser testing

### Phase 8: Deployment
- [ ] Mark tasks complete in todo.md
- [ ] Save checkpoint with descriptive message
- [ ] Deliver to user with next steps

---

## File Locations

### Guide Component
`/home/ubuntu/gg-arcade-website/client/src/pages/[Emulator]Guide.tsx`

### Landing Page
`/home/ubuntu/gg-arcade-website/client/src/pages/EmulationGuides.tsx`

### Chatbot Knowledge
`/home/ubuntu/gg-arcade-website/server/chatbot-knowledge.ts`

### Favicon
`/home/ubuntu/gg-arcade-website/client/public/[emulator]-favicon.ico`

### Todo Tracking
`/home/ubuntu/gg-arcade-website/todo.md`

---

## Example Emulators to Build

**Priority Order (based on user interest and SEO potential):**

1. **DuckStation** (PlayStation 1) - High demand, clear use case
2. **Dolphin** (GameCube/Wii) - Popular, well-documented
3. **PCSX2** (PlayStation 2) - High traffic potential
4. **PPSSPP** (PlayStation Portable) - Growing interest
5. **Citra/Lime3DS** (Nintendo 3DS) - Niche but valuable
6. **RPCS3** (PlayStation 3) - Advanced users, high engagement

---

## Notes for Future Implementation

### Content Research Sources
- Official emulator documentation
- Reddit communities (r/emulation, r/[emulator])
- EmuGen Wiki
- LibRetro documentation
- YouTube tutorial channels
- GitHub issues and discussions

### Common Pitfalls to Avoid
- Don't link to BIOS files or ROM sites
- Don't use third-person narratives
- Don't skip mobile testing
- Don't forget to update chatbot knowledge
- Don't forget to add to landing page
- Don't skip schema markup validation

### Quality Standards
- Minimum 2000 words per guide
- 5-7 video tutorials integrated
- 2-3 retention callouts
- Full search functionality
- Mobile-responsive design
- SEO-optimized throughout

---

## Version History

- **v1.0** (January 31, 2026) - Initial template created based on RetroArch and MAME guides

---

**Last Updated:** January 31, 2026  
**Maintained By:** G&G Arcade Development Team
