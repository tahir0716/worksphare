"use client";

import { useState } from "react";
import Link from "next/link";
import { User, Globe, Search, Menu } from "lucide-react";

export default function Navbar() {
  const [searchQuery, setSearchQuery] = useState("");
  const handleSearch = () => {
    if (searchQuery.trim()) alert("Global Navbar search triggered for: " + searchQuery);
  };
  return (
    <nav style={{
      height: "72px",
      backgroundColor: "var(--primary)",
      color: "white",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 var(--space-4)",
      position: "sticky",
      top: 0,
      zIndex: 1000,
      boxShadow: "var(--shadow-md)"
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: "var(--space-4)" }}>
        <Link href="/" style={{
          fontSize: "24px",
          fontWeight: 700,
          color: "white",
          display: "flex",
          alignItems: "center",
          gap: "var(--space-1)"
        }}>
          <Globe size={28} color="var(--accent)" />
          WorkSphere
        </Link>

        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "var(--space-3)",
          marginLeft: "var(--space-4)"
        }} className="nav-links">
          <Link href="/jobs" style={{ color: "rgba(255,255,255,0.8)", fontWeight: 500 }}>Opportunities</Link>
          <Link href="/talent" style={{ color: "rgba(255,255,255,0.8)", fontWeight: 500 }}>Find Talent</Link>
          <Link href="/about" style={{ color: "rgba(255,255,255,0.8)", fontWeight: 500 }}>About</Link>
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}>
        <div style={{
          backgroundColor: "rgba(255,255,255,0.1)",
          padding: "4px var(--space-2)",
          borderRadius: "var(--radius)",
          display: "flex",
          alignItems: "center",
          gap: "var(--space-1)"
        }}>
          <Search size={18} color="rgba(255,255,255,0.6)" style={{ cursor: "pointer" }} onClick={handleSearch} />
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            style={{
              background: "transparent",
              border: "none",
              color: "white",
              outline: "none",
              fontSize: "14px",
              width: "200px"
            }}
          />
        </div>

        <Link href="/login" className="btn btn-secondary" style={{ height: "38px" }}>
          Sign In
        </Link>
        <Link href="/register" className="btn btn-primary" style={{ height: "38px", backgroundColor: "var(--accent)" }}>
          Join Now
        </Link>
      </div>
    </nav>
  );
}
