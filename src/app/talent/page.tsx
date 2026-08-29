'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

const allTalents = [
  { id: 1, name: "Sarah Ahmed", title: "Senior UX Designer", location: "Karachi, Pakistan", skills: ["Figma", "User Research", "Prototyping"], rate: "$45/hr", rating: 4.9, jobs: 38, available: true },
  { id: 2, name: "Ali Hassan", title: "Full-Stack Developer", location: "Lahore, Pakistan", skills: ["React", "Node.js", "PostgreSQL"], rate: "$60/hr", rating: 4.8, jobs: 52, available: true },
  { id: 3, name: "Dr. Zara Khan", title: "Data Scientist", location: "Islamabad, Pakistan", skills: ["Python", "Machine Learning", "TensorFlow"], rate: "$75/hr", rating: 5.0, jobs: 21, available: false },
  { id: 4, name: "Omar Malik", title: "Content Strategist", location: "Remote", skills: ["Copywriting", "SEO", "Brand Voice"], rate: "$35/hr", rating: 4.7, jobs: 64, available: true },
]

export default function FindTalentPage() {
  const router = useRouter()
  const [query, setQuery] = useState('')
  const [results, setResults] = useState(allTalents)

  const handleSearch = () => {
    const q = query.toLowerCase().trim()
    if (!q) { setResults(allTalents); return }
    setResults(allTalents.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.title.toLowerCase().includes(q) ||
      p.location.toLowerCase().includes(q) ||
      p.skills.some(s => s.toLowerCase().includes(q))
    ))
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSearch()
  }

  return (
    <main style={{ backgroundColor: "#F8F6F2", minHeight: "100vh", padding: "40px 20px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>

        <div style={{ marginBottom: "32px" }}>
          <h1 style={{ fontSize: "36px", fontWeight: "bold", color: "#1A1A2E", marginBottom: "8px" }}>Find Talent</h1>
          <p style={{ color: "#6B7280", fontSize: "16px" }}>Discover verified professionals ready to work with you.</p>
        </div>

        <div style={{ display: "flex", gap: "12px", marginBottom: "32px" }}>
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search by skill, title, or location..."
            style={{ flex: 1, height: "48px", padding: "0 16px", border: "1px solid #E5E7EB", borderRadius: "10px", fontSize: "15px", background: "white", outline: "none" }}
          />
          <button
            onClick={handleSearch}
            style={{ height: "48px", padding: "0 24px", background: "#0D4C7A", color: "white", border: "none", borderRadius: "10px", fontWeight: 600, cursor: "pointer", fontSize: "15px" }}>
            Search
          </button>
        </div>

        {results.length === 0 && (
          <p style={{ color: "#6B7280", textAlign: "center", marginTop: "40px" }}>No professionals found for "{query}".</p>
        )}

        <div style={{ display: "grid", gap: "16px" }}>
          {results.map((person) => (
            <div key={person.id} style={{ background: "white", border: "1px solid #E5E7EB", borderRadius: "12px", padding: "24px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "24px" }}>
              <div style={{ display: "flex", gap: "16px", alignItems: "center", flex: 1 }}>
                <div style={{ width: "60px", height: "60px", borderRadius: "50%", background: "#0D4C7A", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "22px", fontWeight: 700, flexShrink: 0 }}>
                  {person.name.charAt(0)}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px" }}>
                    <h2 style={{ fontSize: "18px", fontWeight: 600, color: "#1A1A2E" }}>{person.name}</h2>
                    {person.available
                      ? <span style={{ fontSize: "11px", background: "#F0FDF4", color: "#00A878", padding: "2px 8px", borderRadius: "20px", fontWeight: 500 }}>Available</span>
                      : <span style={{ fontSize: "11px", background: "#FEF2F2", color: "#EF4444", padding: "2px 8px", borderRadius: "20px", fontWeight: 500 }}>Unavailable</span>}
                  </div>
                  <p style={{ color: "#6B7280", fontSize: "14px", marginBottom: "10px" }}>{person.title} · {person.location}</p>
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                    {person.skills.map((skill: string) => (
                      <span key={skill} style={{ background: "#F0F9FF", color: "#0D4C7A", padding: "3px 10px", borderRadius: "20px", fontSize: "12px", fontWeight: 500 }}>{skill}</span>
                    ))}
                  </div>
                </div>
              </div>
              <div style={{ textAlign: "right", flexShrink: 0 }}>
                <div style={{ fontWeight: 700, fontSize: "18px", color: "#00A878", marginBottom: "4px" }}>{person.rate}</div>
                <div style={{ fontSize: "13px", color: "#6B7280", marginBottom: "16px" }}>⭐ {person.rating} · {person.jobs} jobs</div>
                <button
                  onClick={() => router.push(`/profile/${person.name.toLowerCase().replace(/ /g, '-')}`)}
                  style={{ padding: "10px 20px", background: "#0D4C7A", color: "white", border: "none", borderRadius: "8px", fontWeight: 600, cursor: "pointer", fontSize: "14px" }}>
                  View Profile
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}