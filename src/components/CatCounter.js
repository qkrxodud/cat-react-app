import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const CounterContainer = styled(motion.div)`
  position: fixed;
  top: 20px;
  right: 20px;
  background: rgba(255, 255, 255, 0.9);
  padding: 15px 20px;
  border-radius: 20px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  z-index: 100;
`;

const CounterText = styled.div`
  font-size: 1.2em;
  font-weight: bold;
  color: #333;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const CounterNumber = styled(motion.span)`
  color: #667eea;
  font-size: 1.4em;
`;

function CatCounter({ count }) {
  return (
    <CounterContainer
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1 }}
    >
      <CounterText>
        🐱 고양이 수:
        <CounterNumber
          key={count}
          initial={{ scale: 1.5, color: '#ff6b6b' }}
          animate={{ scale: 1, color: '#667eea' }}
          transition={{ duration: 0.3 }}
        >
          {count}
        </CounterNumber>
      </CounterText>
    </CounterContainer>
  );
}

export default CatCounter;