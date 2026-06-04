"use client";

import { useState } from "react";
import { Search } from "lucide-react";

export default function SupportSearch() {
  const [searchQuery, setSearchQuery] = useState("");
  
  const handleSearch = () => {
    if (searchQuery.trim()) alert("Searching help articles for: " + searchQuery);
  };

  return (
    <div style={{ 
      backgroundColor: "white", 
      borderRadius: "var(--radius)", 
      padding: "var(--space-2)", 
      display: "flex", 
      alignItems: "center", 
      gap: "var(--space-2)",
      marginTop: "var(--space-4)"
    }}>
      <Search color="var(--text-secondary)" style={{ cursor: 'pointer', zIndex: 2 }} onClick={handleSearch} />
      <input 
        type="text" 
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
        placeholder="Search help articles..." 
        style={{ border: "none", padding: "10px", fontSize: "18px", outline: "none", width: "100%", background: "transparent" }} 
      />
    </div>
  );
}
