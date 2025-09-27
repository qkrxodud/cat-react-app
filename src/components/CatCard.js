import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';

const Card = styled(motion.div)`
  background: white;
  border-radius: 15px;
  padding: 20px;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  position: relative;
  overflow: hidden;
`;

const CatImage = styled.div`
  width: 100%;
  height: 200px;
  background: #f0f0f0;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 4em;
  margin-bottom: 15px;
  position: relative;
  overflow: hidden;
`;

const CatName = styled.h3`
  font-size: 1.5em;
  color: #333;
  margin-bottom: 10px;
  font-weight: bold;
`;

const CatDescription = styled.p`
  color: #666;
  line-height: 1.6;
  margin-bottom: 15px;
`;

const CatInfo = styled(motion.div)`
  background: rgba(102, 126, 234, 0.1);
  border-radius: 8px;
  padding: 10px;
  margin-top: 10px;
`;

const InfoRow = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 5px;
  font-size: 0.9em;
`;

const InfoLabel = styled.span`
  font-weight: bold;
  color: #555;
`;

const InfoValue = styled.span`
  color: #777;
`;

const HeartOverlay = styled(motion.div)`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 3em;
  z-index: 10;
`;

const item = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1 }
};

function CatCard({ cat, index }) {
  const [showInfo, setShowInfo] = useState(false);
  const [showHeart, setShowHeart] = useState(false);

  const handleClick = () => {
    setShowInfo(!showInfo);

    // 애정 표현 효과
    setShowHeart(true);
    setTimeout(() => setShowHeart(false), 1000);

    // 야옹 소리 (콘솔 출력)
    console.log(`${cat.name}: 야옹! 🐱`);
  };

  return (
    <Card
      variants={item}
      whileHover={{
        y: -10,
        boxShadow: "0 20px 40px rgba(0, 0, 0, 0.2)"
      }}
      whileTap={{ scale: 0.95 }}
      onClick={handleClick}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <CatImage>
        <motion.span
          animate={{
            scale: showHeart ? [1, 1.2, 1] : 1,
            rotate: showHeart ? [0, 5, -5, 0] : 0
          }}
          transition={{ duration: 0.5 }}
        >
          {cat.emoji}
        </motion.span>

        <AnimatePresence>
          {showHeart && (
            <HeartOverlay
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 2, opacity: 0 }}
              transition={{ duration: 1 }}
            >
              💖
            </HeartOverlay>
          )}
        </AnimatePresence>
      </CatImage>

      <CatName>{cat.name}</CatName>
      <CatDescription>{cat.description}</CatDescription>

      <AnimatePresence>
        {showInfo && (
          <CatInfo
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <InfoRow>
              <InfoLabel>성격:</InfoLabel>
              <InfoValue>{cat.personality}</InfoValue>
            </InfoRow>
            <InfoRow>
              <InfoLabel>좋아하는 음식:</InfoLabel>
              <InfoValue>{cat.favoriteFood}</InfoValue>
            </InfoRow>
          </CatInfo>
        )}
      </AnimatePresence>
    </Card>
  );
}

export default CatCard;