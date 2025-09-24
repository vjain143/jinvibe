# Jinvibe — Jain Values (Capacitor + iOS/Android + Desktop)

Offline bilingual app with core sections, Niyam Wheel, and build-time TTS.

## GitHub
```bash
git init
git add .
git commit -m "Initial commit: Jinvibe"
git branch -M main
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
```

## Run (Web)
```bash
npm install
npm run dev
```

## iOS / Android
```bash
npx cap add ios
npx cap add android
npx cap copy
npx cap open ios
npx cap open android
```

## Desktop
```bash
cd electron && npm install
npm run dev
npm run build
```

## Build-time TTS (keeps app static)
```bash
cp .env.example .env
npm run tts
npx cap copy
```