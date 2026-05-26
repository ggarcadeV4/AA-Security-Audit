import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Gamepad2, Menu, X, ChevronDown } from "lucide-react";
import { useState, useRef, useEffect } from "react";

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [forBusinessOpen, setForBusinessOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [swipeOffset, setSwipeOffset] = useState(0);
  const menuRef = useRef<HTMLDivElement>(null);
  const forBusinessRef = useRef<HTMLDivElement>(null);
  const resourcesRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const isSwiping = useRef(false);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (forBusinessRef.current && !forBusinessRef.current.contains(e.target as Node)) {
        setForBusinessOpen(false);
      }
      if (resourcesRef.current && !resourcesRef.current.contains(e.target as Node)) {
        setResourcesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) {
      setSwipeOffset(0);
      return;
    }

    const handleTouchStart = (e: TouchEvent) => {
      touchStartX.current = e.touches[0].clientX;
      touchStartY.current = e.touches[0].clientY;
      isSwiping.current = false;
    };

    const handleTouchMove = (e: TouchEvent) => {
      const touchX = e.touches[0].clientX;
      const touchY = e.touches[0].clientY;
      const deltaX = touchX - touchStartX.current;
      const deltaY = touchY - touchStartY.current;

      if (!isSwiping.current && Math.abs(deltaX) > Math.abs(deltaY) && deltaX > 0) {
        isSwiping.current = true;
      }

      if (isSwiping.current && deltaX > 0) {
        e.preventDefault();
        setSwipeOffset(deltaX);
      }
    };

    const handleTouchEnd = () => {
      if (isSwiping.current) {
        if (swipeOffset > 100) {
          setMobileMenuOpen(false);
        }
        setSwipeOffset(0);
        isSwiping.current = false;
      }
    };

    const menuElement = menuRef.current;
    if (menuElement) {
      menuElement.addEventListener("touchstart", handleTouchStart);
      menuElement.addEventListener("touchmove", handleTouchMove, { passive: false });
      menuElement.addEventListener("touchend", handleTouchEnd);

      return () => {
        menuElement.removeEventListener("touchstart", handleTouchStart);
        menuElement.removeEventListener("touchmove", handleTouchMove);
        menuElement.removeEventListener("touchend", handleTouchEnd);
      };
    }
  }, [mobileMenuOpen, swipeOffset]);

  return (
    <>
      <nav className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container py-3">
          <div className="flex items-center justify-between gap-4">
            {/* Logo */}
            <Link href="/">
              <div className="flex items-center gap-3 cursor-pointer flex-shrink-0">
                <img
                  src="/gg-arcade-logo.png"
                  alt="G&G Arcade"
                  className="h-10 w-10 object-contain"
                />
                <span className="text-xl font-bold tracking-wider whitespace-nowrap" style={{ color: "#a855f7" }}>
                  G&G ARCADE
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-5 flex-1 justify-center flex-nowrap" style={{ fontSize: '0.95rem' }}>
              <Link href="/configure" className="hover:text-primary transition-colors whitespace-nowrap font-medium">
                Build Cabinet
              </Link>
              <Link href="/services" className="hover:text-primary transition-colors whitespace-nowrap">
                Services
              </Link>
              <Link href="/gallery" className="hover:text-primary transition-colors whitespace-nowrap">
                Gallery
              </Link>
              <Link href="/arcade-assistant" className="hover:text-cyan-400 transition-colors whitespace-nowrap font-semibold">
                Arcade Assistant
              </Link>
              <Link href="/emulation-guides" className="hover:text-cyan-400 transition-colors whitespace-nowrap font-semibold">
                Emulation Guides
              </Link>

              {/* For Business Dropdown */}
              <div className="relative" ref={forBusinessRef}>
                <button
                  className="flex items-center gap-1 transition-colors whitespace-nowrap font-semibold"
                  style={{ color: "#e8b84b" }}
                  onClick={() => { setForBusinessOpen((v) => !v); setResourcesOpen(false); }}
                >
                  For Business <ChevronDown className={`w-3.5 h-3.5 transition-transform ${forBusinessOpen ? "rotate-180" : ""}`} />
                </button>
                {forBusinessOpen && (
                  <div className="absolute top-full left-0 mt-2 w-44 bg-card border border-border rounded-xl shadow-xl z-50 py-2 flex flex-col">
                    <Link
                      href="/business"
                      className="px-4 py-2.5 text-sm hover:bg-accent/10 hover:text-yellow-400 transition-colors font-semibold"
                      style={{ color: "#e8b84b" }}
                      onClick={() => setForBusinessOpen(false)}
                    >
                      For Business
                    </Link>
                    <Link
                      href="/financing"
                      className="px-4 py-2.5 text-sm hover:bg-accent/10 hover:text-green-400 transition-colors font-semibold"
                      style={{ color: "#22c55e" }}
                      onClick={() => setForBusinessOpen(false)}
                    >
                      Financing
                    </Link>
                  </div>
                )}
              </div>

              {/* Resources Dropdown */}
              <div className="relative" ref={resourcesRef}>
                <button
                  className="flex items-center gap-1 hover:text-purple-400 transition-colors whitespace-nowrap"
                  onClick={() => { setResourcesOpen((v) => !v); setForBusinessOpen(false); }}
                >
                  Resources <ChevronDown className={`w-3.5 h-3.5 transition-transform ${resourcesOpen ? "rotate-180" : ""}`} />
                </button>
                {resourcesOpen && (
                  <div className="absolute top-full right-0 mt-2 w-48 bg-card border border-border rounded-xl shadow-xl z-50 py-2 flex flex-col">
                    <Link
                      href="/blog"
                      className="px-4 py-2.5 text-sm hover:bg-accent/10 hover:text-purple-400 transition-colors"
                      onClick={() => setResourcesOpen(false)}
                    >
                      Blog
                    </Link>
                    <Link
                      href="/faq"
                      className="px-4 py-2.5 text-sm hover:bg-accent/10 hover:text-purple-400 transition-colors"
                      onClick={() => setResourcesOpen(false)}
                    >
                      FAQ
                    </Link>
                    <Link
                      href="/free-guide"
                      className="px-4 py-2.5 text-sm hover:bg-accent/10 hover:text-purple-400 transition-colors font-semibold"
                      onClick={() => setResourcesOpen(false)}
                    >
                      Free Guide
                    </Link>
                    <Link
                      href="/videos"
                      className="px-4 py-2.5 text-sm hover:bg-accent/10 hover:text-purple-400 transition-colors"
                      onClick={() => setResourcesOpen(false)}
                    >
                      Videos
                    </Link>
                    <Link
                      href="/track"
                      className="px-4 py-2.5 text-sm hover:bg-accent/10 hover:text-purple-400 transition-colors"
                      onClick={() => setResourcesOpen(false)}
                    >
                      Track Order
                    </Link>
                    <a
                      href="/#contact"
                      className="px-4 py-2.5 text-sm hover:bg-accent/10 hover:text-purple-400 transition-colors"
                      onClick={() => setResourcesOpen(false)}
                    >
                      Contact
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Right side: CTA + Hamburger */}
            <div className="flex items-center gap-3 flex-shrink-0">
              <Link href="/contact" className="hidden md:block">
                <Button className="bg-primary hover:bg-primary/90 whitespace-nowrap text-sm px-4 py-2">
                  Request Quote
                </Button>
              </Link>

              {/* Mobile Hamburger */}
              <button
                className="md:hidden p-2 hover:bg-accent/10 rounded-lg transition-colors"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open menu"
              >
                <Menu className="w-6 h-6 text-primary" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/60 z-50 md:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Slide-out Menu */}
          <div
            ref={menuRef}
            className="fixed top-0 right-0 bottom-0 w-[280px] bg-card border-l border-border z-50 md:hidden overflow-y-auto animate-in slide-in-from-right duration-300"
            style={{
              transform: swipeOffset > 0 ? `translateX(${swipeOffset}px)` : "none",
              transition: swipeOffset > 0 ? "none" : "transform 0.3s ease-out",
            }}
          >
            {/* Menu Header */}
            <div className="flex items-center justify-between p-4 border-b border-border">
              <span className="text-xl font-bold text-primary">Menu</span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 hover:bg-accent/10 rounded-lg transition-colors"
                aria-label="Close menu"
              >
                <X className="w-6 h-6 text-primary" />
              </button>
            </div>

            {/* Menu Items */}
            <div className="flex flex-col p-4 space-y-1">
              <Link href="/configure" className="text-lg hover:text-primary transition-colors py-2.5 border-b border-border/30" onClick={() => setMobileMenuOpen(false)}>
                Build Cabinet
              </Link>
              <Link href="/services" className="text-lg hover:text-primary transition-colors py-2.5 border-b border-border/30" onClick={() => setMobileMenuOpen(false)}>
                Services
              </Link>
              <Link href="/gallery" className="text-lg hover:text-primary transition-colors py-2.5 border-b border-border/30" onClick={() => setMobileMenuOpen(false)}>
                Gallery
              </Link>
              <Link href="/arcade-assistant" className="text-lg hover:text-cyan-400 transition-colors py-2.5 border-b border-border/30 font-semibold" onClick={() => setMobileMenuOpen(false)}>
                Arcade Assistant
              </Link>
              <Link href="/emulation-guides" className="text-lg hover:text-cyan-400 transition-colors py-2.5 border-b border-border/30 font-semibold" onClick={() => setMobileMenuOpen(false)}>
                Emulation Guides
              </Link>

              {/* For Business section */}
              <div className="border-b border-border/30">
                <p className="text-xs uppercase tracking-widest text-muted-foreground pt-3 pb-1 px-0">For Business</p>
                <Link href="/business" className="text-lg hover:text-yellow-400 transition-colors py-2 pl-2 block font-semibold" style={{ color: "#e8b84b" }} onClick={() => setMobileMenuOpen(false)}>
                  For Business
                </Link>
                <Link href="/financing" className="text-lg hover:text-green-400 transition-colors py-2 pl-2 block font-semibold" style={{ color: "#22c55e" }} onClick={() => setMobileMenuOpen(false)}>
                  Financing
                </Link>
              </div>

              {/* Resources section */}
              <div className="border-b border-border/30">
                <p className="text-xs uppercase tracking-widest text-muted-foreground pt-3 pb-1 px-0">Resources</p>
                <Link href="/blog" className="text-lg hover:text-purple-400 transition-colors py-2 pl-2 block" onClick={() => setMobileMenuOpen(false)}>
                  Blog
                </Link>
                <Link href="/faq" className="text-lg hover:text-purple-400 transition-colors py-2 pl-2 block" onClick={() => setMobileMenuOpen(false)}>
                  FAQ
                </Link>
                <Link href="/free-guide" className="text-lg hover:text-purple-400 transition-colors py-2 pl-2 block font-semibold" onClick={() => setMobileMenuOpen(false)}>
                  Free Guide
                </Link>
                <Link href="/videos" className="text-lg hover:text-purple-400 transition-colors py-2 pl-2 block" onClick={() => setMobileMenuOpen(false)}>
                  Videos
                </Link>
                <Link href="/track" className="text-lg hover:text-purple-400 transition-colors py-2 pl-2 block" onClick={() => setMobileMenuOpen(false)}>
                  Track Order
                </Link>
                <a href="/#contact" className="text-lg hover:text-purple-400 transition-colors py-2 pl-2 block" onClick={() => setMobileMenuOpen(false)}>
                  Contact
                </a>
              </div>

              <div className="pt-4 space-y-3">
                <Link href="/contact">
                  <Button
                    className="w-full bg-primary hover:bg-primary/90"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <Gamepad2 className="w-4 h-4 mr-2" />
                    Request Quote
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
