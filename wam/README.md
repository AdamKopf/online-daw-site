# WAM (Web Audio Modules) — kod zewnętrzny

Źródło: https://github.com/boourns/wam-community/tree/main/plugins/wimmics
Skopiowane 2026-12-12, bez modyfikacji kodu pluginów.

Zawartość:
- `wimmics/utils/sdk/src` — rdzeń WAM v1 (`initializeWamHost`, `WebAudioModule`, …)
- `wimmics/utils/sdk-parammgr/src` — menedżer parametrów + `src/sdk` (mirror, bo
  `ParamMgrFactory` importuje `./sdk/src/...`)
- `wimmics/utils/webaudio-controls.js` — kontrolki GUI (knoby, przełączniki)
- `wimmics/{greyhole,SmoothDelay,temper,graphicEqualizer}` — cztery efekty

Dlaczego osobny katalog, a nie `public/` ani `src/`:
Vite nie pozwala importować plików z `public/`, a pliki WAM muszą zachować
własne, względne importy i iść do przeglądarki bez transformacji. Dlatego
`vite.config.js` serwuje `/wam/*` własnym middlewarem w dev i kopiuje katalog
do `dist/` przy buildzie. `wam-loader.js` jest jedynym miejscem, które
dynamicznie importuje plugin.

Licencja: repozytorium wam-community nie zawiera pliku LICENSE, a README
wprost zachęca do kopiowania pluginów do własnych aplikacji. Przed
komercyjnym użyciem warto potwierdzić warunki u autorów (Wimmics / boourns).
