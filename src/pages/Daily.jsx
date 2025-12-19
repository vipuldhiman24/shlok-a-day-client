import { useEffect, useState } from "react";
import Navbar from "../components/NavBar";
import FeatureCard from "../components/FeatureCard";
import { fetchDailyShlok } from "../services/shlokApi";
import "./Daily.css";

export default function Daily() {
  const [shlok, setShlok] = useState(null);

  useEffect(() => {
    fetchDailyShlok().then(res => setShlok(res.data));
  }, []);

  if (!shlok) return null;

  return (
    <div className="daily">
      <Navbar />

      {/* Header */}
      <section className="daily-hero">
        <span className="badge">DAILY GUIDANCE</span>
        <h1>Verse of the Day</h1>
      </section>

      {/* Grid */}
      <section className="daily-grid">
        {/* Sanskrit + Transliteration */}
        <FeatureCard
          variant="main"
          title={`Chapter ${shlok.chapterNumber} · Verse ${shlok.verseNumber}`}
          description={
            <>
              <div className="sanskrit-text">{shlok.sanskritText}</div>
              <div className="transliteration-text">
                {shlok.transliteration}
              </div>
            </>
          }
        />

        {/* Hindi Meaning */}
        <FeatureCard
          variant="meaning"
          title="Hindi Meaning"
          description={shlok.hindiMeaning}
        />

        {/* English Meaning */}
        <FeatureCard
          variant="meaning"
          title="English Meaning"
          description={shlok.englishMeaning}
        />

        {/* Keywords */}
        <FeatureCard
          variant="keywords"
          title="Key Concepts"
          description={
            <div className="keywords">
              {shlok.keywords.split(",").map(k => (
                <span key={k}>{k.trim()}</span>
              ))}
            </div>
          }
        />
      </section>
    </div>
  );
}
