"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Globe, Search, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";

export default function Navbar() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleSearch = () => {
    if (searchQuery.trim()) alert("Global Navbar search triggered for: " + searchQuery);
  };

  const closeMenu = () => setIsMobileMenuOpen(false);

  useEffect(() => {
    document.body.classList.toggle("nav-scroll-lock", isMobileMenuOpen);
    return () => document.body.classList.remove("nav-scroll-lock");
  }, [isMobileMenuOpen]);

  return (
    <nav className="public-navbar">
      <div style={{ display: "flex", alignItems: "center", gap: "var(--space-2)", minWidth: 0 }}>
        <Link
          href="/"
          style={{
            fontSize: "clamp(18px, 4vw, 24px)",
            fontWeight: 700,
            color: "white",
            display: "flex",
            alignItems: "center",
            gap: "var(--space-1)",
            whiteSpace: "nowrap",
          }}
        >
          <Globe size={28} color="var(--brand-accent)" />
          WorkSphere
        </Link>

        <div className="nav-links">
          <Link href="/jobs" style={{ color: "rgba(255,255,255,0.8)", fontWeight: 500 }}>Opportunities</Link>
          <Link href="/talent" style={{ color: "rgba(255,255,255,0.8)", fontWeight: 500 }}>Find Talent</Link>
          <Link href="/about" style={{ color: "rgba(255,255,255,0.8)", fontWeight: 500 }}>About</Link>
        </div>
      </div>

      <div className="nav-actions">
        <div className="nav-search-wrap">
          <Search
            size={18}
            color="rgba(255,255,255,0.6)"
            style={{ cursor: "pointer", flexShrink: 0 }}
            onClick={handleSearch}
          />
          <Input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            className="nav-search-input h-8 border-0 bg-transparent shadow-none focus-visible:ring-0"
          />
        </div>

        <Link href="/login" className="nav-desktop-cta">
          <Button variant="secondary" size="sm" className="h-9 bg-white text-primary hover:bg-white/90">
            Sign In
          </Button>
        </Link>
        <Link href="/register" className="nav-desktop-cta">
          <Button size="sm" className="h-9 bg-[var(--brand-accent)] text-white hover:bg-[var(--brand-accent)]/90">
            Join Now
          </Button>
        </Link>

        <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
          <SheetTrigger
            className="nav-menu-toggle"
            render={<button type="button" aria-label="Open menu" />}
          >
            <Menu size={24} />
          </SheetTrigger>
          <SheetContent side="right" className="w-full max-w-xs gap-6">
            <SheetHeader>
              <SheetTitle className="flex items-center gap-2">
                <Globe size={20} className="text-[var(--brand-accent)]" />
                WorkSphere
              </SheetTitle>
            </SheetHeader>
            <div className="flex flex-col gap-4 px-1">
              <Link href="/jobs" onClick={closeMenu} className="font-medium">Opportunities</Link>
              <Link href="/talent" onClick={closeMenu} className="font-medium">Find Talent</Link>
              <Link href="/about" onClick={closeMenu} className="font-medium">About</Link>
              <Separator />
              <Link href="/login" onClick={closeMenu}>
                <Button variant="outline" className="w-full">Sign In</Button>
              </Link>
              <Link href="/register" onClick={closeMenu}>
                <Button className="w-full bg-[var(--brand-accent)] text-white hover:bg-[var(--brand-accent)]/90">
                  Join Now
                </Button>
              </Link>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
}
