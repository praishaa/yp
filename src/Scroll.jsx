import { useEffect, useState } from "react";

// ✏️ Put left-1.jpg ... left-12.jpg and right-1.jpg ... right-12.jpg in public/stickers/
const names = (side) =>
  Array.from({ length: 12 }, (_, i) => `${side}-${i + 1}.jpg`);
const LEFT = names("left");
const RIGHT = names("right");

const PER_SIDE = 3;

function Frame({ file, tilt }) {
  const [missing, setMissing] = useState(false);
  return (
    <div className="frame" style={{ rotate: `${tilt}deg` }}>
      {missing ? (
        <span className="frame-empty">+ {file}</span>
      ) : (
        <img
          className="sticker"
          src={`./stickers/${file}`}
          alt=""
          onError={() => setMissing(true)}
        />
      )}
    </div>
  );
}

function Column({ side, files, page }) {
  return (
    <div className={`frames ${side}`}>
      {Array.from({ length: PER_SIDE }, (_, i) => {
        const file = files[(page * PER_SIDE + i) % files.length];
        // the frame stays put; a new key only swaps in the next picture
        return <Frame key={`${i}-${file}`} file={file} tilt={i % 2 ? 3 : -3} />;
      })}
    </div>
  );
}

export default function Scroll() {
  const [page, setPage] = useState(0);

  useEffect(() => {
    // new pictures for every screen he scrolls
    const onScroll = () =>
      setPage(
        Math.max(0, Math.round(window.scrollY / (window.innerHeight * 0.8))),
      );
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <Column side="left" files={LEFT} page={page} />
      <Column side="right" files={RIGHT} page={page} />
    </>
  );
}
