import "./ShlokCard.css";

export default function ShlokCard({ shlok }) {
  return (
    <div className="shlok-card">
      <div className="meta">
        Chapter {shlok.chapterNumber} · Verse {shlok.verseNumber}
      </div>

      <div className="sanskrit">{shlok.sanskritText}</div>
      <div className="transliteration">{shlok.transliteration}</div>

      <div className="meaning">
        <strong>English Meaning</strong>
        <p>{shlok.englishMeaning}</p>
      </div>

      <div className="meaning">
        <strong>Hindi Meaning</strong>
        <p>{shlok.hindiMeaning}</p>
      </div>
    </div>
  );
}
