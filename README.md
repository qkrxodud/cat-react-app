# 🐱 고양이 세상 - React Web App

귀여운 고양이들과 함께하는 인터랙티브 React 웹 애플리케이션입니다.

## ✨ 주요 기능

### 🎯 핵심 기능
- **고양이 갤러리**: 6마리의 개성 있는 고양이들 소개
- **인터랙티브 카드**: 클릭 시 애니메이션과 상세 정보 표시
- **떠다니는 고양이**: 화면을 가로지르는 귀여운 고양이 애니메이션
- **고양이 사실**: 자동으로 바뀌는 재미있는 고양이 정보들
- **사운드 효과**: 클릭 시 야옹 소리 (Web Audio API 사용)

### 🎮 인터랙션
- **고양이 날리기**: 화면에 떠다니는 고양이 생성
- **고양이와 놀기**: 더 많은 고양이들과 함께 놀기
- **사랑 표현하기**: 하트 애니메이션으로 사랑 표현
- **실시간 카운터**: 현재 화면의 고양이 수 표시

### 🎨 디자인 특징
- **Framer Motion 애니메이션**: 부드럽고 자연스러운 움직임
- **Styled Components**: 컴포넌트 기반 스타일링
- **반응형 디자인**: 모바일과 데스크톱 모두 지원
- **그라데이션 배경**: 아름다운 시각적 효과

## 🚀 시작하기

### 필수 조건
- Node.js 16.0.0 이상
- npm 또는 yarn

### 설치 및 실행
```bash
# 의존성 설치
npm install

# 개발 서버 시작
npm start

# 빌드
npm run build

# 테스트
npm test
```

### 개발 서버
```bash
npm run dev
```
브라우저에서 `http://localhost:3000`으로 접속하세요.

## 📁 프로젝트 구조

```
cat-react-app/
├── public/
│   └── index.html          # HTML 템플릿
├── src/
│   ├── components/         # React 컴포넌트들
│   │   ├── CatGallery.js  # 고양이 갤러리
│   │   ├── CatCard.js     # 개별 고양이 카드
│   │   ├── CatFacts.js    # 고양이 사실 표시
│   │   ├── FloatingCats.js # 떠다니는 고양이
│   │   ├── ActionButtons.js # 액션 버튼들
│   │   └── CatCounter.js   # 고양이 카운터
│   ├── hooks/
│   │   └── useCatSounds.js # 고양이 소리 훅
│   ├── utils/
│   │   └── catData.js     # 고양이 데이터 유틸리티
│   ├── App.js             # 메인 앱 컴포넌트
│   └── index.js           # 엔트리 포인트
├── package.json
└── README.md
```

## 🛠️ 기술 스택

- **React 18.2.0**: 메인 UI 라이브러리
- **Framer Motion 10.16.0**: 애니메이션 라이브러리
- **Styled Components 6.0.0**: CSS-in-JS 스타일링
- **Web Audio API**: 사운드 효과

## 🎨 컴포넌트 설명

### App.js
- 메인 애플리케이션 컴포넌트
- 상태 관리 (고양이 수, 애니메이션 제어)
- 전체 레이아웃 구성

### CatGallery.js & CatCard.js
- 고양이 정보를 카드 형태로 표시
- 호버 및 클릭 애니메이션
- 상세 정보 토글 기능

### CatFacts.js
- 고양이에 대한 재미있는 사실들
- 자동 및 수동 사실 변경
- 부드러운 텍스트 전환 애니메이션

### FloatingCats.js
- 화면을 떠다니는 고양이 애니메이션
- 랜덤 위치 및 이모지
- 자동 생성 및 제거

### ActionButtons.js
- 사용자 인터랙션 버튼들
- 각 버튼별 고유한 애니메이션
- 사운드 및 시각적 피드백

## 🎮 사용법

1. **고양이 카드 클릭**: 고양이 정보 보기 및 야옹 소리
2. **고양이 날리기 버튼**: 떠다니는 고양이 생성
3. **고양이와 놀기 버튼**: 더 많은 고양이 생성
4. **사랑 표현하기 버튼**: 하트 애니메이션 실행

## 🌟 특별한 기능

### 애니메이션
- 페이지 로드 시 stagger 애니메이션
- 카드 호버 시 lift 효과
- 버튼 클릭 시 scale 애니메이션
- 떠다니는 요소들의 자연스러운 움직임

### 반응성
- 모바일 친화적 그리드 레이아웃
- 터치 인터랙션 지원
- 다양한 화면 크기 대응

## 🚀 배포

### GitHub Pages
```bash
npm run build
# build 폴더를 GitHub Pages에 배포
```

### Netlify
```bash
npm run build
# Netlify에 build 폴더 드래그 앤 드롭
```

### Vercel
```bash
# Vercel CLI 사용
vercel --prod
```

## 🤝 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 라이센스

MIT License - 자유롭게 사용하세요!

## 👨‍💻 개발자

Cat Lover 🐱

---

**즐거운 고양이 여행 되세요! 🐾**