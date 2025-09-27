import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import CatCard from './CatCard';

const GalleryContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
  margin: 30px 0;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const cats = [
  {
    id: 1,
    emoji: '🐱',
    name: '치즈',
    description: '노란색 털을 가진 귀여운 고양이입니다. 햇볕 쬐는 것을 좋아하고 낮잠을 즐깁니다.',
    personality: '온순함',
    favoriteFood: '참치'
  },
  {
    id: 2,
    emoji: '🐈',
    name: '초코',
    description: '갈색 털의 활발한 고양이입니다. 장난감으로 놀기를 좋아하고 매우 똑똑합니다.',
    personality: '활발함',
    favoriteFood: '닭고기'
  },
  {
    id: 3,
    emoji: '🐈‍⬛',
    name: '밤이',
    description: '검은색 털의 신비로운 고양이입니다. 조용하고 우아하며 밤에 활동적입니다.',
    personality: '신비로움',
    favoriteFood: '연어'
  },
  {
    id: 4,
    emoji: '😺',
    name: '행복이',
    description: '항상 웃고 있는 듯한 표정의 고양이입니다. 사람을 좋아하고 매우 사교적입니다.',
    personality: '사교적',
    favoriteFood: '우유'
  },
  {
    id: 5,
    emoji: '😸',
    name: '웃음이',
    description: '장난기 많은 고양이입니다. 항상 재미있는 일을 찾아다니며 활기차게 뛰어다닙니다.',
    personality: '장난꾸러기',
    favoriteFood: '간식'
  },
  {
    id: 6,
    emoji: '😻',
    name: '사랑이',
    description: '애교가 많은 고양이입니다. 주인에게 애정표현을 자주하고 스킨십을 좋아합니다.',
    personality: '애교쟁이',
    favoriteFood: '새우'
  }
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

function CatGallery() {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
    >
      <GalleryContainer>
        {cats.map((cat, index) => (
          <CatCard
            key={cat.id}
            cat={cat}
            index={index}
          />
        ))}
      </GalleryContainer>
    </motion.div>
  );
}

export default CatGallery;