# sim-late — 후반 강화 시뮬레이션

`docs/design/m1.1-late-correction-proposal.md`의 수치 근거로 만든 도구. 실제 규칙 모듈(`js/constants.js`, `js/rules.js`의 `enhanceOpts`/`chances`/`attemptEnhance`/상점·파편, `js/save.js`의 `defaultState`, `js/idle.js`의 수동·자동·오프라인 수입, `js/forge.js`의 모루)을 `require`해서 새 저장부터 플레이어를 굴린다. `js/`는 수정하지 않는다. 게임이 이미 가진 천장 게이지·숙련·이벤트는 `R.enhanceOpts(S)`로 그대로 적용된다.

후보 메커닉(A 게이지, B 숙련, C 대장장이, D 합성, E sure2, F 천장·연민 상수)과 `candidates.js`·`probe-smith-farm.js`는 2026-12에 삭제했다. A/B는 게임에 출시됐고 나머지는 채택되지 않았다. 옛 실행 예시는 제안서에 기록용으로만 남아 있다.

## 실행 (프로젝트 루트에서, Node 18+)
```
node tools/sim-late/selfcheck.js                                                  # 도구 검증(게임 확률 옵션과 일치, 엔진 훅, 상수 불변). 빠름
node tools/sim-late/baseline.js   [runs=2000] [lightRuns=300] [seed=20261118]   # 현행 규칙 프로필 3종 기준선
node tools/sim-late/breakdown.js  [runs=500] [lightRuns=100] [seed=20261118]    # 단계 구간별 시도·파괴 분포
```
`baseline.js`는 수 분 걸린다(P-Light가 상한 150h까지 도는 경우가 느림). 같은 seed면 결과가 같다.

## 구성
- `lib/engine.js` — 플레이어 1명 루프(세션·오프라인·사냥·구매·강화), 시간 모델 `TIME.standard` / `TIME.legacy`. `runOne`/`runMany`의 두 번째 인자 `hooks`(`init`/`manage`/`post`, 모두 선택)로 실행을 관찰하거나 조작한다(`breakdown.js`가 `post`로 구간별 집계). 훅이 없으면 `E.NO_HOOKS`
- `lib/profiles.js` — 정책 P-Heavy / P-Realistic / P-Light
- `lib/report.js` — 중앙값/p90 표 (`>cap` = 상한 150 접속시간 안에 미도달)
- `selfcheck.js` — 위 도구가 게임의 확률 옵션과 어긋나지 않는지 확인. 게임 규칙을 바꾼 뒤에는 이것부터 실행한다

## 표 열
`attMed/attP90` 시도 수, `gold` 소비 골드 중앙값, `hMed/hP90` 접속 시간(h), `dMed/dP90` 달력 일수(하루 30분), `p9/md` = p90/중앙값, `hunt` = 접속 시간 중 골드 벌기(사냥) 비중, `dstr` 파괴 수.
