"use client";
import { useState } from "react";

type ApiResponse = {
  sign: string;
  dateRange: string;
  luckyNumber: number;
  luckyColor: string;
  mood: string;
  love: string;
  career: string;
  health: string;
};

export default function HomePage() {
  const [name, setName] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [timeOfBirth, setTimeOfBirth] = useState("");
  const [location, setLocation] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ApiResponse | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setResult(null);
    if (!dateOfBirth) {
      setError("Please provide your date of birth.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/horoscope", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, dateOfBirth, timeOfBirth, location }),
      });
      if (!res.ok) throw new Error("Failed to fetch horoscope");
      const data: ApiResponse = await res.json();
      setResult(data);
    } catch (err: any) {
      setError(err?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="container">
      <header className="header">
        <div className="logo">★</div>
        <h1 className="title">Astrologia</h1>
        <p className="subtitle">Your personalized daily horoscope</p>
      </header>

      <form className="card" onSubmit={onSubmit}>
        <div className="grid">
          <div className="field">
            <label htmlFor="name">Name (optional)</label>
            <input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g., Alex" />
          </div>
          <div className="field">
            <label htmlFor="dob">Date of birth</label>
            <input id="dob" type="date" value={dateOfBirth} onChange={(e) => setDateOfBirth(e.target.value)} required />
          </div>
          <div className="field">
            <label htmlFor="tob">Time of birth (optional)</label>
            <input id="tob" type="time" value={timeOfBirth} onChange={(e) => setTimeOfBirth(e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="loc">Birth location (optional)</label>
            <input id="loc" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="City, Country" />
          </div>
        </div>
        <button className="button" type="submit" disabled={loading}>
          {loading ? "Calculating..." : "Reveal Horoscope"}
        </button>
        {error && <p className="error">{error}</p>}
      </form>

      {result && (
        <section className="results">
          <div className="result-card">
            <h2 className="result-title">{result.sign}</h2>
            <p className="muted">{result.dateRange}</p>
            <div className="badges">
              <span className="badge">Lucky #{result.luckyNumber}</span>
              <span className="badge">Color {result.luckyColor}</span>
              <span className="badge">Mood {result.mood}</span>
            </div>
          </div>

          <div className="grid-3">
            <article className="result-card">
              <h3>Love</h3>
              <p>{result.love}</p>
            </article>
            <article className="result-card">
              <h3>Career</h3>
              <p>{result.career}</p>
            </article>
            <article className="result-card">
              <h3>Health</h3>
              <p>{result.health}</p>
            </article>
          </div>
        </section>
      )}

      <footer className="footer">
        <p className="muted">Made with ✨ — not a substitute for professional advice.</p>
      </footer>
    </main>
  );
}
