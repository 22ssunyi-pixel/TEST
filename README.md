# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

---

## Vercel 배포 가이드

### 1) 배포 전 확인

```powershell
npm.cmd install
npm.cmd run build
```

- 빌드 산출물: `dist`
- SPA 라우팅(`/step1`, `/build`, `/exam`) 새로고침 대응을 위해 `vercel.json` 리라이트 설정이 포함되어 있습니다.

### 2) Vercel 로그인 (CLI)

```powershell
npx.cmd vercel login
```

### 3) 미리보기 배포 (Preview URL)

```powershell
npm.cmd run vercel:preview
```

- 예시 결과: `https://your-project-xxxx.vercel.app`

### 4) 운영 배포 (공유용 URL)

```powershell
npm.cmd run vercel:prod
```

- 운영 배포 URL이 최종 공유 링크입니다.

### 5) Dashboard 방식 (대안)

1. 코드를 GitHub 저장소에 push
2. Vercel Dashboard > **Add New Project**
3. 저장소 선택 후 Import
4. Framework: **Vite**
5. Build Command: `npm run build`
6. Output Directory: `dist`
7. Deploy

배포 후 생성된 `*.vercel.app` 링크를 그대로 공유하면 됩니다.
