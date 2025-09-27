export const catPersonalities = {
  CALM: '온순함',
  ACTIVE: '활발함',
  MYSTERIOUS: '신비로움',
  SOCIAL: '사교적',
  PLAYFUL: '장난꾸러기',
  AFFECTIONATE: '애교쟁이'
};

export const catFoods = [
  '참치', '닭고기', '연어', '우유', '간식', '새우', '멸치', '치킨'
];

export const catColors = [
  '노란색', '갈색', '검은색', '흰색', '회색', '삼색', '치즈색', '초콜릿색'
];

export const generateRandomCat = () => {
  const names = ['치즈', '초코', '밤이', '행복이', '웃음이', '사랑이', '별이', '구름이', '햇님이', '달님이'];
  const emojis = ['🐱', '🐈', '🐈‍⬛', '😺', '😸', '😻'];
  const personalities = Object.values(catPersonalities);

  return {
    id: Date.now(),
    name: names[Math.floor(Math.random() * names.length)],
    emoji: emojis[Math.floor(Math.random() * emojis.length)],
    personality: personalities[Math.floor(Math.random() * personalities.length)],
    favoriteFood: catFoods[Math.floor(Math.random() * catFoods.length)],
    color: catColors[Math.floor(Math.random() * catColors.length)],
    description: `${catColors[Math.floor(Math.random() * catColors.length)]} 털을 가진 귀여운 고양이입니다.`
  };
};