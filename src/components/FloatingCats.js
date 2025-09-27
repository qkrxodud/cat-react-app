import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';

const FloatingContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  pointer-events: none;
  z-index: 1000;
`;

const FloatingCat = styled(motion.div)`
  position: absolute;
  font-size: 2em;
  pointer-events: none;
`;

const catEmojis = ['🐱', '🐈', '🐈‍⬛', '😺', '😸', '😹', '😻', '🙀', '😽'];

function FloatingCats({ count }) {
  const [cats, setCats] = useState([]);

  useEffect(() => {
    if (count > cats.length) {
      const newCats = [];
      for (let i = cats.length; i < count; i++) {
        newCats.push({
          id: i,
          emoji: catEmojis[Math.floor(Math.random() * catEmojis.length)],
          x: Math.random() * (window.innerWidth - 50),
          y: Math.random() * (window.innerHeight - 50),
          delay: Math.random() * 2
        });
      }
      setCats(prev => [...prev, ...newCats]);

      // 3초 후 제거
      setTimeout(() => {
        setCats(prev => prev.slice(newCats.length));
      }, 3000);
    }
  }, [count, cats.length]);

  return (
    <FloatingContainer>
      <AnimatePresence>
        {cats.map((cat) => (
          <FloatingCat
            key={cat.id}
            initial={{
              opacity: 0,
              scale: 0,
              x: cat.x,
              y: cat.y,
              rotate: 0
            }}
            animate={{
              opacity: 1,
              scale: [0, 1.2, 1],
              y: [cat.y, cat.y - 100, cat.y - 200],
              rotate: [0, 10, -10, 0],
            }}
            exit={{
              opacity: 0,
              scale: 0,
              y: cat.y - 300
            }}
            transition={{
              duration: 3,
              delay: cat.delay,
              ease: "easeOut"
            }}
          >
            {cat.emoji}
          </FloatingCat>
        ))}
      </AnimatePresence>
    </FloatingContainer>
  );
}

export default FloatingCats;