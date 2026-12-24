import { useEffect, useState } from "react";
import PixelLogo from "./PixelLogo.jsx";
import ScrollFrames from "./Scroll.jsx";
import Video from "./Video.jsx";
// ✏️ Change the words here
const TEXT = {
  intro: "a tiny corner of the internet, made just for you",
  note: "Happy birthday! I hope this year is as lovely to you as you are to me.",
  letterHeading: "things that are so you",
  letterGreeting: "Happy birthday, my jigar ka tukda",
  letterBody: [
    "I really do not know what to say but all I know is I am so grateful that I met you,Your energy is like a golden retriever and that's what I find so Adorable about you.I love hanging out with you,doing dumb stuff,you're my bestfriend",
    "You're the one who makes everyday life feel like a movie. Here's to more daaru,bollywood and bakchodi filled Nights.I LOVE YOU <3",
  ],
  letterSignoff: "Always in your corner,",
};

const THEMES = ["blue", "black", "white"];
const MONKEY_CAPTIONS = [
  "bleh",
  "excuse me?",
  "say cheese",
  "so tired of being cute",
  "birthday stare",
  "cake??",
  "hehe",
];
const MONKEYS = [3, 2, 1, 4, 5, 6, 7];

const LITTLE_YP = [1, 2, 3, 4, 5, 6, 7];

const THING_STICKERS = [
  { name: "cake", caption: "mandatory midnight slice" },
  { name: "bhai", caption: "certified main character" },
  { name: "favourite", caption: "main apni favourite hoon" },
  { name: "pandit", caption: "zero chill energy" },
  { name: "shake", caption: "thickest order every time" },
  { name: "misal", caption: "spice tolerance unmatched" },
  { name: "scooter", caption: "three-deep memories" },
  { name: "car", caption: "dream garage" },
  { name: "naan", caption: "tere naan" },
  { name: "sweets", caption: "mithai box first" },
  { name: "thali", caption: "no leftovers allowed" },
  { name: "racer", caption: "pit-lane menace" },
  // New stickers added
  { name: "dil-mein", caption: "main aa jau kya tumhare dil me" },
  { name: "baja-utv", caption: "desert mode unlocked" },
  { name: "chuppp", caption: "CHUPPP!!!" },
  { name: "control-uday", caption: "control uday, control!" },
  { name: "lava-cake", caption: "gooey emergency" },
  { name: "vada-pav", caption: "mumbai newspaper wrap" },
  { name: "poori-bhaji", caption: "sunday morning flex" },
  { name: "butter-paratha", caption: "extra makkhan required" },
  { name: "lava-cake-2", caption: "double chocolate meltdown" },
  { name: "vada-pav-2", caption: "one more cutting chai" },
  { name: "monkey-4", caption: "monkey" },
  { name: "love-you", caption: "love you" },
];

// 24 dense slots wrapping top, right, bottom, and left of the letter
const RING_POSITIONS = [
  // Top (6)
  { top: "-2%", left: "3%", rot: "-11deg", scale: 0.92 },
  { top: "-4%", left: "19%", rot: "7deg", scale: 1.05 },
  { top: "-5%", left: "36%", rot: "-6deg", scale: 0.95 },
  { top: "-5%", left: "54%", rot: "8deg", scale: 1.0 },
  { top: "-4%", left: "72%", rot: "-9deg", scale: 1.06 },
  { top: "-2%", left: "89%", rot: "11deg", scale: 0.92 },
  // Right (6)
  { top: "14%", right: "-3%", rot: "9deg", scale: 1.02 },
  { top: "28%", right: "-4%", rot: "-8deg", scale: 0.94 },
  { top: "42%", right: "-2%", rot: "6deg", scale: 1.08 },
  { top: "56%", right: "-4%", rot: "-10deg", scale: 0.95 },
  { top: "70%", right: "-2%", rot: "7deg", scale: 1.04 },
  { top: "84%", right: "-3%", rot: "-7deg", scale: 0.96 },
  // Bottom (6)
  { bottom: "-2%", left: "88%", rot: "-10deg", scale: 0.95 },
  { bottom: "-4%", left: "71%", rot: "8deg", scale: 1.06 },
  { bottom: "-5%", left: "53%", rot: "-7deg", scale: 1.0 },
  { bottom: "-5%", left: "35%", rot: "6deg", scale: 1.05 },
  { bottom: "-4%", left: "18%", rot: "-9deg", scale: 0.94 },
  { bottom: "-2%", left: "2%", rot: "10deg", scale: 0.92 },
  // Left (6)
  { top: "83%", left: "-3%", rot: "-8deg", scale: 0.96 },
  { top: "69%", left: "-4%", rot: "9deg", scale: 1.04 },
  { top: "55%", left: "-2%", rot: "-6deg", scale: 0.95 },
  { top: "41%", left: "-4%", rot: "8deg", scale: 1.08 },
  { top: "27%", left: "-2%", rot: "-9deg", scale: 0.94 },
  { top: "13%", left: "-3%", rot: "7deg", scale: 1.02 },
];

const Sticker = ({ name, className = "", alt = "" }) => (
  <img
    className={`sticker ${className}`}
    src={`./stickers/${name}.webp`}
    alt={alt}
  />
);

function Word({ letters }) {
  return (
    <span className="word">
      {letters.map((name, i) => (
        <Sticker key={name} name={name} className="letter" />
      ))}
    </span>
  );
}

function savedTheme() {
  try {
    const t = localStorage.getItem("theme");
    return THEMES.includes(t) ? t : "blue";
  } catch {
    return "blue";
  }
}

export default function App() {
  const [theme, setTheme] = useState(savedTheme);
  const [wished, setWished] = useState(false);
  const [activeSticker, setActiveSticker] = useState(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {}
  }, [theme]);

  const selectedSticker = THING_STICKERS.find((s) => s.name === activeSticker);

  // Fill every slot in RING_POSITIONS so the frame stays dense even with 22 stickers
  const ringItems = RING_POSITIONS.map((pos, idx) => ({
    ...THING_STICKERS[idx % THING_STICKERS.length],
    pos,
    key: `${THING_STICKERS[idx % THING_STICKERS.length].name}-${idx}`,
  }));

  return (
    <>
      <header>
        <PixelLogo />
        <div className="swatches" role="group" aria-label="Pick a theme">
          {THEMES.map((t) => (
            <button
              key={t}
              className={`swatch ${t}`}
              aria-label={`${t} theme`}
              aria-pressed={theme === t}
              onClick={() => setTheme(t)}
            />
          ))}
        </div>
      </header>
      <ScrollFrames />
      <main>
        <section className="paper hero">
          <Sticker name="hat" className="float deco d1" />
          <Sticker name="star-swirl" className="spin deco d2" />
          <Sticker name="star-chrome" className="float deco d3" />
          <Sticker name="disco" className="spin deco d4" />
          <h1 aria-label="Happy Birthday Yash">
            <Word letters={["h1", "a1", "p1", "p2", "y1"]} />
            <Word letters={["b", "i", "r", "t", "h2", "d", "a2", "y2"]} />
            <span className="word">
              <Sticker name="y1" className="letter" />
              <Sticker name="a1" className="letter" />
              <span className="letter letter-s">S</span>
              <Sticker name="h2" className="letter" />
            </span>
          </h1>
          <p className="hand">{TEXT.intro}</p>
        </section>

        <section className="paper">
          <h2>the birthday committee</h2>
          <div className="monkeys">
            {MONKEYS.map((n, i) => (
              <button key={n} className="monkey">
                <Sticker name={`yp-${n}`} alt="monkey in a party hat" />
                <span className="hand">{LITTLE_YP[i]}</span>
              </button>
            ))}
          </div>
          <div className="row">
            <Sticker name="star-blue" className="small spin" />
            <Sticker name="balloon-dog" className="small float" />
            <Sticker name="star-silver" className="small spin" />
          </div>
        </section>

        {/* <section className="paper">
          <h2>little YP</h2>
          <div className="little">
            {LITTLE_YP.map((n) => (
              <Sticker key={n} name={`yp-${n}`} alt="little YP" />
            ))}
          </div>
        </section> */}

        <section className="paper letter-stage">
          <div className="letter-ring-stage">
            {ringItems.map(({ key, name, caption, pos }) => {
              const baseTransform = `rotate(${pos.rot}) scale(${pos.scale ?? 1})`;
              return (
                <button
                  key={key}
                  type="button"
                  className={`sticker-ring-item ${
                    activeSticker === name ? "is-active" : ""
                  }`}
                  style={{
                    top: pos.top,
                    right: pos.right,
                    bottom: pos.bottom,
                    left: pos.left,
                    "--rot": baseTransform,
                    transform: baseTransform,
                  }}
                  onClick={() =>
                    setActiveSticker(activeSticker === name ? null : name)
                  }
                  title={caption}
                >
                  <Sticker name={name} alt={name} />
                </button>
              );
            })}

            <article className="letter-sheet">
              <span className="letter-tape" aria-hidden="true" />
              <p className="letter-kicker">{TEXT.letterHeading}</p>
              <h2>{TEXT.letterGreeting}</h2>
              {TEXT.letterBody.map((para, idx) => (
                <p key={idx} className="hand">
                  {para}
                </p>
              ))}
              {selectedSticker && (
                <p className="letter-pin">pinned: {selectedSticker.caption}</p>
              )}
              <p className="letter-signoff">{TEXT.letterSignoff}</p>
            </article>
          </div>
        </section>

        <section className="paper cake-zone">
          <h2>{wished ? "wish sent ✨" : "make a wish"}</h2>
          <button
            className={`cake ${wished ? "out" : ""}`}
            onClick={() => setWished(!wished)}
            aria-label={
              wished ? "light the candles again" : "blow out the candles"
            }
          >
            <span className="candles">
              <Sticker name="candle" className="candle" />
              <Sticker name="candle" className="candle" />
            </span>
            <Sticker name="cake" className="large" />
          </button>
          <p className="hand">
            {wished
              ? "tap to light them again"
              : "tap the cake to blow out the candles"}
          </p>
          {wished && <Sticker name="balloons" className="large rise" />}
        </section>
        <Video />
      </main>
    </>
  );
}
