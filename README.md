# 달릴지도 (RunMapApp)

나만의 러닝 코스를 지도 위에 그리고 저장하는 간단한 웹앱입니다.

## 개발 서버 실행
```bash
npm install
npm run dev
```

## 프로덕션 빌드
```bash
npm run build
npm run preview
```

## 배포 팁
- 이 프로젝트는 Vite 정적 빌드 결과(`dist/`)를 생성합니다. Netlify, Vercel, GitHub Pages 등에 바로 올려 배포할 수 있습니다.
- 앱은 런타임에 Leaflet / Leaflet.Draw / Turf를 CDN으로 불러옵니다. 방화벽이 있는 환경이라면 사내 CDN으로 경로를 교체하세요.
- 저장 데이터는 브라우저 `localStorage`에 저장됩니다. 다른 기기와 동기화하려면 백엔드 API를 붙이세요.
