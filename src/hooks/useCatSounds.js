import { useCallback } from 'react';

const useCatSounds = () => {
  const playMeow = useCallback(() => {
    // Web Audio API를 사용한 간단한 소리 생성
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      // 고양이 소리와 비슷한 주파수
      oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(400, audioContext.currentTime + 0.3);

      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);

      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.3);

      console.log('야옹! 🐱');
    } catch (error) {
      console.log('야옹! 🐱 (소리 재생 실패)');
    }
  }, []);

  const playPurr = useCallback(() => {
    console.log('그르릉~ 😸');
  }, []);

  return { playMeow, playPurr };
};

export default useCatSounds;