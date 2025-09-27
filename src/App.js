import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import CatGallery from './components/CatGallery';
import CatFacts from './components/CatFacts';
import FloatingCats from './components/FloatingCats';
import ActionButtons from './components/ActionButtons';
import CatCounter from './components/CatCounter';
import useCatSounds from './hooks/useCatSounds';

const AppContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const MainContent = styled(motion.div)`
  max-width: 1200px;
  width: 100%;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 20px;
  padding: 30px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  text-align: center;
`;

const Title = styled(motion.h1)`
  color: #333;
  font-size: 3em;
  margin-bottom: 20px;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);

  @media (max-width: 768px) {
    font-size: 2em;
  }
`;

const Subtitle = styled.p`
  color: #666;
  font-size: 1.2em;
  margin-bottom: 30px;
`;

function App() {
  const [showFloatingCats, setShowFloatingCats] = useState(false);
  const [catCount, setCatCount] = useState(6); // 기본 고양이 6마리부터 시작
  const { playMeow } = useCatSounds();

  const handleFloatingCats = () => {
    setShowFloatingCats(true);
    setCatCount(prev => prev + 5);
    playMeow();
    setTimeout(() => setShowFloatingCats(false), 3000);
  };

  const handlePlayWithCats = () => {
    setCatCount(prev => prev + 10);
    playMeow();
  };

  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() < 0.3) {
        setCatCount(prev => prev + 1);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <AppContainer>
      <MainContent
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <Title
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          🐱 귀여운 고양이 세상 🐱
        </Title>

        <Subtitle>털복숭이 친구들과 함께하는 즐거운 React 여행</Subtitle>

        <CatGallery />

        <CatFacts />

        <ActionButtons
          onFloatingCats={handleFloatingCats}
          onPlayWithCats={handlePlayWithCats}
        />
      </MainContent>

      <CatCounter count={catCount} />
      <FloatingCats count={catCount} />
    </AppContainer>
  );
}

export default App;