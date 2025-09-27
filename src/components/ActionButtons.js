import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const ButtonContainer = styled.div`
  display: flex;
  gap: 15px;
  justify-content: center;
  flex-wrap: wrap;
  margin: 30px 0;
`;

const ActionButton = styled(motion.button)`
  background: linear-gradient(45deg, #667eea, #764ba2);
  color: white;
  border: none;
  padding: 12px 25px;
  border-radius: 25px;
  font-size: 1.1em;
  cursor: pointer;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
    transition: left 0.5s;
  }

  &:hover::before {
    left: 100%;
  }
`;

const LoveButton = styled(ActionButton)`
  background: linear-gradient(45deg, #ff6b6b, #ee5a24);
`;

const PlayButton = styled(ActionButton)`
  background: linear-gradient(45deg, #26de81, #20bf6b);
`;

function ActionButtons({ onFloatingCats, onPlayWithCats }) {
  const [hearts, setHearts] = useState([]);

  const showLove = () => {
    const heartEmojis = ['💖', '💕', '💗', '💓', '💝'];
    const newHearts = [];

    for (let i = 0; i < 10; i++) {
      const heart = {
        id: Date.now() + i,
        emoji: heartEmojis[Math.floor(Math.random() * heartEmojis.length)],
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight
      };
      newHearts.push(heart);
    }

    setHearts(newHearts);

    setTimeout(() => {
      setHearts([]);
    }, 2000);
  };

  const handleFloatingCats = () => {
    onFloatingCats();
    console.log('고양이들이 하늘을 날아다녀요! 🐱✨');
  };

  const handlePlayWithCats = () => {
    onPlayWithCats();
    console.log('고양이들과 신나게 놀아요! 🎾🐱');
  };

  return (
    <>
      <ButtonContainer>
        <ActionButton
          whileHover={{
            scale: 1.05,
            boxShadow: "0 6px 20px rgba(0, 0, 0, 0.3)"
          }}
          whileTap={{ scale: 0.95 }}
          onClick={handleFloatingCats}
        >
          🐱 고양이 날리기
        </ActionButton>

        <PlayButton
          whileHover={{
            scale: 1.05,
            boxShadow: "0 6px 20px rgba(0, 0, 0, 0.3)"
          }}
          whileTap={{ scale: 0.95 }}
          onClick={handlePlayWithCats}
        >
          🎾 고양이와 놀기
        </PlayButton>

        <LoveButton
          whileHover={{
            scale: 1.05,
            boxShadow: "0 6px 20px rgba(0, 0, 0, 0.3)"
          }}
          whileTap={{ scale: 0.95 }}
          onClick={showLove}
        >
          💖 사랑 표현하기
        </LoveButton>
      </ButtonContainer>

      {/* 하트 애니메이션 */}
      {hearts.map(heart => (
        <motion.div
          key={heart.id}
          initial={{
            opacity: 0,
            scale: 0,
            x: heart.x,
            y: heart.y
          }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1.5, 0],
            y: heart.y - 200
          }}
          transition={{ duration: 2 }}
          style={{
            position: 'fixed',
            fontSize: '2em',
            pointerEvents: 'none',
            zIndex: 1000
          }}
        >
          {heart.emoji}
        </motion.div>
      ))}
    </>
  );
}

export default ActionButtons;