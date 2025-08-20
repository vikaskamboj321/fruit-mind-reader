import React, { useEffect, useMemo, useState } from "react";
import "./App.css";
import { fruits as baseFruits  } from "./data/fruits";
import { makeDeck, decodeSelection } from "./lib/deck";
import CardPanel from "./components/CardPanel";
import { motion } from "framer-motion";
import useSfx from "./hooks/useSfx";

export default function App() {
  const [sessionFruits, setSessionFruits] = useState(baseFruits);
  const deck = useMemo(() => makeDeck(sessionFruits), [sessionFruits]);
  const [step, setStep] = useState("pick");      // pick | quiz | result
  const [cardIndex, setCardIndex] = useState(0); // which card showing
  const [yesBits, setYesBits] = useState([]);    // bits for "Yes"
  const [result, setResult] = useState(null);
  const { playChime } = useSfx();

  const start = () => {
    const shuffled = baseFruits.slice().sort(() => Math.random() - 0.5);
    setSessionFruits(shuffled);
    setStep("quiz");
    setCardIndex(0);
    setYesBits([]);
    setResult(null);
  };

  const answer = (isYes) => {
    const bit = deck[cardIndex].bit;
    const nextYes = isYes ? [...yesBits, bit] : yesBits;

    if (cardIndex + 1 < deck.length) {
      setYesBits(nextYes);
      setCardIndex(cardIndex + 1);
    } else {
      const picked = decodeSelection(nextYes, sessionFruits);
      setResult(picked);
      setStep("result");
    }
  };

  useEffect(() => {
    if (step === "result" && result) {
      // Small delay so it aligns with the pop animation
      const t = setTimeout(() => playChime(), 120);
      return () => clearTimeout(t);
    }
  }, [step, result, playChime]);

  return (
    <div className="page">
      <header className="topbar">
        <div className="brand">🍇 Fruit Mind Reader</div>
      </header>

      <main className="container">
        {step === "pick" && (
          <section className="card">
            <h1>Pick a fruit in your mind</h1>
            <p className="muted">Don’t tell me—just remember it. Then hit <strong>Start</strong>.</p>
            <div className="fruitGrid">
              {sessionFruits.map((f, i) => (
                <div key={i} className="fruitChip">
                  <span className="emoji">{f.emoji}</span>
                  <span>{f.name}</span>
                </div>
              ))}
            </div>
            <button className="btn primary" onClick={start}>Start →</button>
          </section>
        )}

        {step === "quiz" && (
          <section className="card noPad">
            <CardPanel
              card={deck[cardIndex]}
              index={cardIndex}
              total={deck.length}
              onAnswer={answer}
            />
          </section>
        )}

        {step === "result" && (
          <section className="card result">
            {result ? (
              <>
                <motion.div
                  className="revealEmoji"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 500, damping: 18 }}
                >
                  {result.emoji}
                </motion.div>
                <motion.h1
                  initial={{ y: 8, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.22 }}
                >
                  Your fruit is <span className="accent">{result.name}</span> 🎉
                </motion.h1>
                <p className="muted">Want to play again with friends?</p>
              </>
            ) : (
              <>
                <h1>Hmm… I didn’t catch it</h1>
                <p className="muted">Make sure you picked from the list above and answered each card.</p>
              </>
            )}
            <button className="btn primary" onClick={() => setStep("pick")}>Play again</button>
          </section>
        )}
      </main>

      <footer className="footer">
        <span>Made with ❤️ in React</span>
      </footer>
    </div>
  );
}
