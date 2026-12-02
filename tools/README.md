# tools

## 전체 테스트 한 번에 실행
```
node tools/test-all.js
```
`tests/run-tests.js`, `smoke-dom.js`, `run-m1-qa-tests.js`, `run-m1-round2-tests.js`, `run-m1.1-qa-tests.js`, `browser-strip.js`, `tools/sim-late/selfcheck.js`를 차례로 실행하고 스위트마다 한 줄(PASS/FAIL/SKIP, 통과 수, 초)과 총 시간을 출력한다. 하나라도 실패하면 그 스위트 출력 끝부분을 보여 주고 종료 코드 1로 끝난다. Chrome/Edge가 없어 `browser-strip.js`가 `SKIP`을 출력하면 통과로 센다. browser-strip은 오래 걸린다.

## push 전 자동 실행 (pre-push 훅)
`tools/hooks/pre-push`가 `node tools/test-all.js`를 실행하고 실패하면 push를 막는다. 클론마다 한 번 켠다.
```
git config core.hooksPath tools/hooks
```
한 번만 건너뛰려면 `git push --no-verify`. 훅 파일은 LF 줄바꿈이어야 하며(`.gitattributes`로 고정), 실행 권한이 필요하면 `chmod +x tools/hooks/pre-push`.

## 테스트의 게임 스크립트 목록
`tests/lib/load-game.js`가 `index.html`/`test.html`의 `<script src>` 순서를 읽어 테스트 러너에 준다. 새 js 파일은 페이지에만 추가하면 되고 러너 목록은 고치지 않는다. 규칙 모듈(첫 `assets/` 스크립트 앞까지)만 올리는 러너는 `ruleScripts()`를 쓴다.

## 그 밖
- `tools/serve.js [포트=5173]` — 로컬 정적 미리보기 서버(루트 밖 경로는 403, 잘못된 URL 인코딩은 400)
- `tools/sim-late/` — 후반 강화 시뮬레이션. `README.md` 참고
