# ANIMASI — Android AI Animation Studio

Starter project Android (Kotlin + WebView) with a responsive animation-studio interface and a Node.js AI orchestration backend.

## What is included
- Android Studio project (`android/`) that opens the local studio UI.
- Quality presets: HD, 4K, 8K, 18K.
- Automatic multi-agent workflow: Planner → Storyboard → 3D/Video prompt → Reviewer.
- Backend adapters for Gemini, Claude, and OpenAI.
- API keys stay on the backend in `.env`; never put secret keys in the Android app.
- GitHub Actions workflow to build a debug APK remotely.

## Important limitations
This is a source project, not a precompiled/installable APK. The build workflow can compile it after you upload the project to a GitHub repository and run the workflow.
The 18K option is a requested output target, not a guarantee that an AI video provider can generate native 18K. In practice it requires a compatible renderer/upscaler, substantial GPU time, storage, and provider support.
The app coordinates AI text planning and prompt generation. Actual 3D scene creation/video rendering requires connecting a compatible rendering service (for example, a Blender render worker or a video-generation provider). Provider APIs, quotas, and costs vary.

## Build APK with GitHub (no PC required after upload)
1. Create a GitHub account and a new **private** repository.
2. Upload the contents of this ZIP to the repository (GitHub mobile browser can upload files, though a computer is easier).
3. Open **Actions** → **Build Android APK** → **Run workflow**.
4. Download `animasi-debug-apk` from the completed workflow's Artifacts.
5. On Android, allow installation from that download source, then install the APK.

## Run the AI backend
Requires Node.js 20+ on a hosting service.
1. `cd backend`
2. Copy `.env.example` to `.env` and add API keys.
3. `npm install`
4. `npm start`
5. Set `API_BASE_URL` in `android/app/src/main/java/com/nisa/animasi/MainActivity.kt` to your HTTPS backend URL before building.

Do not publish `.env` or API keys. Use HTTPS and add authentication/rate limits before public deployment.
