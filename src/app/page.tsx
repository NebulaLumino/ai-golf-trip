"use client";
import { useState } from "react";

export default function GolfTripPage() {
  const [destination, setDestination] = useState("");
  const [skillLevel, setSkillLevel] = useState("");
  const [tripDuration, setTripDuration] = useState("");
  const [budget, setBudget] = useState("");
  const [groupType, setGroupType] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `You are a golf travel expert. Plan an unforgettable golf trip for:

- Destination: ${destination}
- Skill Level: ${skillLevel}
- Trip Duration: ${tripDuration}
- Budget Level: ${budget}
- Group Type: ${groupType}

Provide a detailed golf trip plan covering:
1. Why ${destination} for Golf — Top courses, scenery, climate, and golfing reputation
2. Best Golf Courses — 4-6 must-play courses with difficulty ratings, green fees, and why each is special
3. Daily Golf Itinerary — Suggested tee times, course pairings, and rest days
4. Accommodation Near Courses — Hotels, resorts, or vacation rentals convenient for golf
5. Equipment Rentals vs Bringing Clubs — Pros/cons, rental quality, and shipping options
6. Non-Golf Activities — What non-golfers in the group can enjoy while others play
7. Golf Handicap & Booking Tips — How to book tee times, handicap requirements, and dress codes
8. Budget Breakdown — Green fees, accommodation, flights, equipment, food and drink estimate
9. Local Golf Culture — Best pub courses, famous golf bars, and local golf traditions
10. Packing & Travel Tips — Golf bag travel, weather preparation, and course etiquette reminders

Format as clear markdown with headers, bullet points, emojis, course names, and specific green fee ranges.`,
        }),
      });
      const data = await res.json();
      setOutput(data.result || data.error || "An error occurred.");
    } catch {
      setOutput("Failed to connect to the server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-emerald-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-2" style={{ color: "hsl(152, 60%, 45%)" }}>
            ⛳ AI Golf Trip Planner
          </h1>
          <p className="text-gray-400">Plan the perfect golf getaway with top courses, accommodation, and daily itineraries</p>
        </div>

        <form onSubmit={handleGenerate} className="bg-gray-800/80 rounded-2xl p-6 space-y-4 shadow-xl mb-8 border border-gray-700">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-300 mb-1">Destination / Region</label>
              <input value={destination} onChange={e => setDestination(e.target.value)} required placeholder="e.g. Scotland, Scottsdale, Myrtle Beach" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 transition" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Average Skill Level</label>
              <select value={skillLevel} onChange={e => setSkillLevel(e.target.value)} required className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-emerald-400 transition">
                <option value="">Select level</option>
                <option value="Beginner (under 30 handicap)">Beginner (under 30 handicap)</option>
                <option value="Intermediate (15-30 handicap)">Intermediate (15-30 handicap)</option>
                <option value="Good (5-15 handicap)">Good (5-15 handicap)</option>
                <option value="Low Handicap (under 5)">Low Handicap (under 5)</option>
                <option value="Mixed — various levels">Mixed — various levels</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Trip Duration</label>
              <select value={tripDuration} onChange={e => setTripDuration(e.target.value)} required className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-emerald-400 transition">
                <option value="">Select duration</option>
                <option value="Long Weekend (3 days)">Long Weekend (3 days)</option>
                <option value="4-5 days">4-5 days</option>
                <option value="1 week">1 week</option>
                <option value="10-14 days">10-14 days</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Budget Level (per person)</label>
              <select value={budget} onChange={e => setBudget(e.target.value)} required className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-emerald-400 transition">
                <option value="">Select budget</option>
                <option value="Budget ($100-200/day)">Budget ($100-200/day)</option>
                <option value="Moderate ($200-400/day)">Moderate ($200-400/day)</option>
                <option value="Premium ($400-700/day)">Premium ($400-700/day)</option>
                <option value="Luxury ($700+/day)">Luxury ($700+/day)</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm text-gray-300 mb-1">Group Type</label>
              <select value={groupType} onChange={e => setGroupType(e.target.value)} required className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-emerald-400 transition">
                <option value="">Select group type</option>
                <option value="Guys Golf Trip — friends only">Guys Golf Trip — friends only</option>
                <option value="Couples Golf Trip">Couples Golf Trip</option>
                <option value="Corporate Golf Event">Corporate Golf Event</option>
                <option value="Family Golf Vacation">Family Golf Vacation</option>
                <option value="Solo Golfer">Solo Golfer</option>
              </select>
            </div>
          </div>
          <button type="submit" disabled={loading} className="w-full py-3 rounded-lg font-semibold text-gray-900 transition hover:opacity-90 disabled:opacity-50" style={{ backgroundColor: "hsl(152, 60%, 45%)" }}>
            {loading ? "⛳ Planning Golf Trip..." : "🏌️ Generate Golf Trip Plan"}
          </button>
        </form>

        {output && (
          <div className="bg-gray-800/80 rounded-2xl p-6 shadow-xl border border-gray-700">
            <h2 className="text-xl font-semibold mb-4" style={{ color: "hsl(152, 60%, 45%)" }}>Your Golf Trip Itinerary</h2>
            <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">{output}</div>
          </div>
        )}
      </div>
    </div>
  );
}
