# Markdown -> Screen 적용 가이드

`cursor_step1.md`에 적힌 Step1/Step2 요구사항은 현재 `vocab-app` 코드에 실제 화면으로 구현되어 있습니다.

## 구현 파일

- Step1(교재 선택): `src/pages/Step1Textbook.tsx`
- Step2(문제 만들기): `src/pages/Step2Build.tsx`
- Step3(시험지 만들기): `src/pages/Step3Exam.tsx`
- 상단 Step 진행 바/공통 레이아웃: `src/components/Layout.tsx`
- 상태/저장 로직: `src/context/VocabContext.tsx`
- 출제 계산 로직: `src/lib/questionEngine.ts`

## 라우팅

- `/` : Step1
- `/build` : Step2
- `/exam` : Step3

라우팅 정의: `src/App.tsx`

## 실행 방법

### 1) 개발 서버 실행 (Node 설치 환경)

```bash
npm install
npm run dev
```

브라우저에서 Vite가 안내하는 주소(예: `http://localhost:5173`)로 접속합니다.

### 2) 빌드 결과 확인 (Node 설치 환경)

```bash
npm run preview
```

### 3) Node 없이 dist 실행 (현재 환경 권장)

아래 PowerShell 스크립트로 `dist`를 바로 서빙할 수 있습니다.

```powershell
./serve-dist.ps1
```

기본 주소: `http://localhost:4173`

포트 변경 예시:

```powershell
./serve-dist.ps1 -Port 5180
```

## 참고

이 Codex 실행 환경에서는 `npm`/`git`이 PATH에 없어 `npm run dev` 직접 검증은 하지 못했습니다.
대신 `dist` 산출물이 이미 존재하며, `serve-dist.ps1`로 즉시 브라우저 확인이 가능합니다.
