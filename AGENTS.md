# Owner's React Native architecture

The owner requires the architecture used in `megaphone-react-native`, adapted to this independent portfolio feature. Preserve this line in future changes; do not flatten the app into App.tsx or one MainScreen file.

- `App.tsx` composes native providers and a module-level React.lazy feature boundary. It must not own business state, HTTP or storage.
- Keep one default-exported screen per feature under `src/screens/<feature>/`. Load optional dialogs/editors on demand; do not introduce a screen barrel that eagerly imports them.
- Put reusable controls in `src/components/ui/` and feature presentation in `src/components/<feature>/`.
- Feature hooks in `src/hooks/<feature>/` own state, effects and user actions. Services in `src/services/<feature>/` own pure rules. Storage I/O stays in `src/services/storage/`; HTTP stays in `src/api/` when the feature actually uses an API.
- Keep each named contract in its own `src/contracts/<feature>/` file. Use import type for erased contracts; avoid broad runtime barrels.
- Keep configuration and stable defaults in `src/config/`, native shared styles in `src/styles/`.
- Write multiline English TSDoc for exported contracts and operations. Keep user-facing UI Spanish and preserve accessible loading/error feedback.
- Preserve the existing visual design, storage keys and stored formats. Do not erase or overwrite unreadable snapshots; expose explicit recovery. Never store secrets or credentials in AsyncStorage.
- Use React Native primitives and TypeScript strict mode. Do not replace this frontend with Angular, a WebView or server-side MVC controllers.
- Keep Expo SDK 58-compatible dependencies, install with `npx expo install`, and inspect the matching versioned Expo docs before changing platform APIs. Do not hand-create ios/ or android/ directories.
- These demos currently have one feature screen and native modals. If real route navigation is added, use Expo Router with non-route code outside its route directory.
- Run `npm run check`, `npm run format:check`, `npm run export:native` and `npm run export:web`. Distinguish packaged native JavaScript from APK/IPA builds and real-device verification. Lazy imports do not establish a measured native release size/performance improvement.
- Update the README and `docs/ARCHITECTURE.md` when responsibilities or contracts change.

## Documentation scaffold

Preserve docs/README.md as the documentation index, CLAUDE.md as a reference to this file, and readme.md files in source layers and resource/feature modules. Update their responsibility and file links when moving code. Keep setup, data, integration, testing and decision guides consistent with implementation; do not label planned work as verified. Check relative Markdown links and never invent release, security or device-test claims.
