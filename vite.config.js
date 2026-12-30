import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' 로 두면 빌드된 에셋 경로가 상대 경로가 되어
// https://<사용자명>.github.io/<저장소명>/ 처럼 하위 경로에 배포해도 깨지지 않습니다.
export default defineConfig({
  plugins: [react()],
  base: './',
});
