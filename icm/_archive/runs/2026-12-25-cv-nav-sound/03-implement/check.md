pass
Slice 1: pass — `npm run build && npm run cv:pdf && npm test` → 0 errors, 14 pass, 0 fail; each CV PDF is 1 page
Slice 2: pass — build 0 errors, 17 tests pass, grep finds nothing (after the small fix below)
Slice 3: pass — `npm run build && npm test` → 0 errors, 22 pass, 0 fail
Slice 4: pass — `npm run build && npm test` → 0 errors, 28 pass, 0 fail
Slice 5: pass — `npm run build && npm test` → 0 errors, 29 pass, 0 fail; panel.webp 70 KB, terminal.webp 23 KB
Slice 6: pass — `npm run build && npm test` → 0 errors, 29 pass, 0 fail; links, caps and ICM checks exit 0
Small fixes after 04-verify: pass — build 0 errors, 32 tests pass
