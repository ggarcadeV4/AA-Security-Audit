import { Link, useParams } from "wouter";
import { trpc } from "@/lib/trpc";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Calendar, Tag, ArrowLeft, Share2, Twitter, Facebook, Linkedin } from "lucide-react";
import { Streamdown } from "streamdown";
import { useEffect } from "react";
import ReadingProgressBar from "@/components/ReadingProgressBar";

export default function BlogPost() {
  const params = useParams();
  const slug = params.slug || "";
  
  const { data: post, isLoading, error } = trpc.blog.getPostBySlug.useQuery({ slug });
  const trackShare = trpc.blog.trackShare.useMutation();

  const formatDate = (date: Date | string | null) => {
    if (!date) return "";
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const parseTags = (tagsJson: string | null) => {
    if (!tagsJson) return [];
    try {
      return JSON.parse(tagsJson);
    } catch {
      return [];
    }
  };

  const handleShare = async () => {
    // Track the share
    trackShare.mutate({
      postSlug: slug,
      platform: "native",
      referrer: document.referrer,
      userAgent: navigator.userAgent,
    });
    
    if (navigator.share && post) {
      try {
        await navigator.share({
          title: post.title,
          text: post.excerpt || "",
          url: window.location.href,
        });
      } catch (err) {
        console.log("Share cancelled or failed:", err);
      }
    } else {
      // Fallback: copy URL to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert("Link copied to clipboard!");
    }
  };

  const shareOnTwitter = () => {
    if (!post) return;
    // Track the share
    trackShare.mutate({
      postSlug: slug,
      platform: "twitter",
      referrer: document.referrer,
      userAgent: navigator.userAgent,
    });
    
    const text = `${post.title} - ${post.excerpt || ''}`;
    const url = window.location.href;
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank');
  };

  const shareOnFacebook = () => {
    // Track the share
    trackShare.mutate({
      postSlug: slug,
      platform: "facebook",
      referrer: document.referrer,
      userAgent: navigator.userAgent,
    });
    
    const url = window.location.href;
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
  };

  const shareOnLinkedIn = () => {
    if (!post) return;
    // Track the share
    trackShare.mutate({
      postSlug: slug,
      platform: "linkedin",
      referrer: document.referrer,
      userAgent: navigator.userAgent,
    });
    
    const url = window.location.href;
    const title = post.title;
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, '_blank');
  };

  const shareOnReddit = () => {
    if (!post) return;
    // Track the share
    trackShare.mutate({
      postSlug: slug,
      platform: "reddit",
      referrer: document.referrer,
      userAgent: navigator.userAgent,
    });
    
    const url = window.location.href;
    const title = post.title;
    window.open(`https://reddit.com/submit?url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}`, '_blank');
  };

  // Update meta tags for Open Graph and Twitter Cards
  useEffect(() => {
    if (!post) return;

    const url = window.location.href;
    const title = post.title;
    const description = post.excerpt || "Custom arcade cabinets handcrafted with modern technology by G&G Arcade";
    const image = post.featuredImage || "https://ggarcadeai.com/og-default.png";

    // Update document title
    document.title = `${title} | G&G Arcade Blog`;

    // Helper function to set or update meta tag
    const setMetaTag = (property: string, content: string, isName = false) => {
      const attr = isName ? 'name' : 'property';
      let element = document.querySelector(`meta[${attr}="${property}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attr, property);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // Open Graph tags
    setMetaTag('og:title', title);
    setMetaTag('og:description', description);
    setMetaTag('og:image', image);
    setMetaTag('og:url', url);
    setMetaTag('og:type', 'article');
    setMetaTag('og:site_name', 'G&G Arcade');

    // Twitter Card tags
    setMetaTag('twitter:card', 'summary_large_image', true);
    setMetaTag('twitter:title', title, true);
    setMetaTag('twitter:description', description, true);
    setMetaTag('twitter:image', image, true);

    // Article specific tags
    if (post.publishedAt) {
      setMetaTag('article:published_time', new Date(post.publishedAt).toISOString());
    }
    if (post.category) {
      setMetaTag('article:section', post.category);
    }

    // Cleanup function
    return () => {
      document.title = 'Custom Arcade Cabinets | G&G Arcade | Retro Gaming Machines';
    };
  }, [post]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Navigation />
        <div className="container py-12">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-muted-foreground">Loading...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Navigation />
        <div className="container py-12">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl font-bold mb-4">Post Not Found</h1>
            <p className="text-muted-foreground mb-8">
              The blog post you're looking for doesn't exist.
            </p>
            <Link href="/blog">
              <Button>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Blog
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <ReadingProgressBar />
      <Navigation />

      {/* Hero Section with Featured Image */}
      {post.featuredImage && (
        <section className="relative h-[400px] overflow-hidden">
          <img
            src={post.featuredImage}
            alt={post.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent"></div>
        </section>
      )}

      {/* Article Content */}
      <article className="py-12">
        <div className="container max-w-4xl">
          {/* Back Button */}
          <Link href="/blog">
            <Button variant="ghost" className="mb-6">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Blog
            </Button>
          </Link>

          {/* Article Header */}
          <header className="mb-8">
            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>{formatDate(post.publishedAt)}</span>
              </div>
              {post.category && (
                <span className="px-3 py-1 bg-primary/10 text-primary rounded-md">
                  {post.category}
                </span>
              )}
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-primary">
              {post.title}
            </h1>

            {post.excerpt && (
              <p className="text-xl text-muted-foreground mb-6">
                {post.excerpt}
              </p>
            )}

            {/* Tags and Share */}
            <div className="flex items-center justify-between flex-wrap gap-4 pt-4 border-t border-border">
              {parseTags(post.tags).length > 0 && (
                <div className="flex items-center gap-2 flex-wrap">
                  <Tag className="w-4 h-4 text-muted-foreground" />
                  {parseTags(post.tags).map((tag: string, idx: number) => (
                    <span
                      key={idx}
                      className="px-2 py-1 bg-accent text-accent-foreground rounded-md text-sm"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" onClick={handleShare}>
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={shareOnTwitter}
                  className="hover:bg-[#1DA1F2] hover:text-white hover:border-[#1DA1F2]"
                  title="Share on Twitter"
                >
                  <Twitter className="w-4 h-4" />
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={shareOnFacebook}
                  className="hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2]"
                  title="Share on Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={shareOnLinkedIn}
                  className="hover:bg-[#0A66C2] hover:text-white hover:border-[#0A66C2]"
                  title="Share on LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={shareOnReddit}
                  className="hover:bg-[#FF4500] hover:text-white hover:border-[#FF4500]"
                  title="Share on Reddit"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z"/>
                  </svg>
                </Button>
              </div>
            </div>
          </header>

          {/* Article Body */}
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <Streamdown>{post.content}</Streamdown>
          </div>

          {/* Footer */}
          <footer className="mt-12 pt-8 border-t border-border">
            <Link href="/blog">
              <Button>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to All Posts
              </Button>
            </Link>
          </footer>
        </div>
      </article>
    </div>
  );
}
