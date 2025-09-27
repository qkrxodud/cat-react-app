import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const FactsContainer = styled.div`
  background: #f8f9fa;
  border-radius: 10px;
  padding: 20px;
  margin: 30px 0;
`;

const FactTitle = styled.h3`
  font-size: 1.5em;
  color: #333;
  margin-bottom: 15px;
`;

const FactText = styled(motion.p)`
  color: #555;
  line-height: 1.7;
  font-size: 1.1em;
  min-height: 60px;
`;

const ChangeFactButton = styled(motion.button)`
  background: linear-gradient(45deg, #667eea, #764ba2);
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 20px;
  font-size: 1em;
  cursor: pointer;
  margin-top: 15px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
`;

const catFacts = [
  "고양이는 하루에 12-16시간을 잠으로 보냅니다. 진정한 수면의 달인이에요! 😴",
  "고양이의 코무늬는 사람의 지문처럼 모두 다릅니다. 🐽",
  "고양이는 32개의 근육으로 귀를 조절할 수 있어요. 👂",
  "고양이는 달콤한 맛을 느낄 수 없습니다. 🍭",
  "고양이의 심장은 1분에 110-140회 뛰어요. 💓",
  "고양이는 땀샘이 발가락에만 있어요. 발톱 사이로만 땀을 흘립니다! 🐾",
  "고양이는 약 100가지의 다양한 소리를 낼 수 있어요. 🎵",
  "고양이의 수염은 자신의 몸이 통과할 수 있는지 측정하는 센서 역할을 해요. 📏",
  "고양이는 9개의 목숨을 가졌다는 전설이 있어요. 하지만 실제로는 1개입니다! 😸",
  "고양이는 시속 48km로 달릴 수 있어요. 정말 빠르죠! 🏃‍♂️"
];

function CatFacts() {
  const [currentFact, setCurrentFact] = useState(0);
  const [isChanging, setIsChanging] = useState(false);

  const changeFact = () => {
    setIsChanging(true);
    setTimeout(() => {
      setCurrentFact(prev => (prev + 1) % catFacts.length);
      setIsChanging(false);
    }, 300);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      changeFact();
    }, 10000); // 10초마다 자동 변경

    return () => clearInterval(interval);
  }, []);

  return (
    <FactsContainer>
      <FactTitle>🐾 고양이 재미있는 사실들</FactTitle>
      <FactText
        key={currentFact}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: isChanging ? 0 : 1, y: isChanging ? -20 : 0 }}
        transition={{ duration: 0.3 }}
      >
        {catFacts[currentFact]}
      </FactText>
      <ChangeFactButton
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={changeFact}
      >
        새로운 사실 보기
      </ChangeFactButton>
    </FactsContainer>
  );
}

export default CatFacts;