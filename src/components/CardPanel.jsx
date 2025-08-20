import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import useSfx from "../hooks/useSfx";

export default function CardPanel({ card, index, total, onAnswer }) {
  const [key, setKey] = useState(0);           // forces re-animate when card changes
  const [exiting, setExiting] = useState(false);
  const items = useMemo(() => card.items.slice().sort(() => Math.random() - 0.5), [card]);
  const { playClick, playWhoosh } = useSfx();

  useEffect(() => { setExiting(false); setKey(k => k + 1); }, [card]);

  const handle = (isYes) => {
    if (exiting) return;
    setExiting(true);
    playClick();
    playWhoosh();          // start whoosh immediately
    setTimeout(() => onAnswer(isYes), 240); // keep in sync with exit anim
  };

  // Parent panel enter/exit
  const panelVariants = {
    initial: { opacity: 0, y: 20, scale: 0.98 },
    in:      { opacity: 1, y: 0,  scale: 1, transition: { duration: 0.22, ease: [0.2, 0.7, 0.2, 1] } },
    outUp:   { opacity: 0, y: -24, scale: 0.985, transition: { duration: 0.22, ease: [0.2, 0.7, 0.2, 1] } },
  };

  // Stagger list items
  const listVariants = {
    initial: { transition: { staggerChildren: 0.0 } }, // none on first paint
    in:      { transition: { staggerChildren: 0.02 } },
  };
  const itemVariants = {
    initial: { opacity: 0, y: 6 },
    in:      { opacity: 1, y: 0, transition: { duration: 0.18 } },
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={key}
        className={`panel`}
        variants={panelVariants}
        initial="initial"
        animate="in"
        exit="outUp"
      >
        <div className="panelHeader">
          <div className="cardBadge">Card {index + 1} / {total}</div>
          <h2>Is your fruit on this card?</h2>
        </div>

        <div className="panelBody">
          <motion.div
            className="namesGrid"
            variants={listVariants}
            initial="initial"
            animate="in"
          >
            {items.map((it) => (
              <motion.div key={it.id} className="nameItem" variants={itemVariants}>
                <span className="emoji">{it.emoji}</span>
                <span className="label">{it.name}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <div className="panelFooter">
          <button className="btn yes" onClick={() => handle(true)} aria-label="Yes">✔ Yes</button>
          <button className="btn no"  onClick={() => handle(false)} aria-label="No">✖ No</button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
