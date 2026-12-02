# QA 팀 업무 기록

> 관리: QA 팀장. 작업이 끝날 때마다 맨 아래에 추가한다.

## 2026-11-17 — M1 구현 검증 (F1~F10, F15 + v1→v2 마이그레이션)
- 지시: 디렉터 / 관련 마일스톤: M1 콘텐츠 확장 / 처리한 요청: 없음
- 참여 팀원: tester, code-reviewer
- 산출물: tests/run-m1-qa-tests.js (신규 29개 테스트), 헤드리스 Chrome 스크린샷(scratchpad desktop2.png, mobile390.png)
- 결정 사항: 기존 101 + smoke 31 + 신규 29 모두 통과, 경제 시뮬레이션은 balance 문서 대비 5% 이내. 그러나 코드 리뷰에서 필수 수정 4건 발견(view.js:248 트레이 오표시, main.js:257 로그에 SVG 문자열, 멀티탭 덮어쓰기/이중 정산, 퀘스트 아이템 id 검증) → CHANGES REQUESTED.
- 남은 문제: 멀티탭 안전이 M1 범위인지 디렉터 판단 필요. 제약 문서 누락 상수, 스킵 FX 타이밍 테스트 없음.

## 2026-11-17 — M1 구현 재검증 (2차)
- 지시: 디렉터 / 관련 마일스톤: M1 콘텐츠 확장 / 처리한 요청: 없음
- 참여 팀원: tester, code-reviewer
- 산출물: tests/run-m1-round2-tests.js (35개), 헤드리스 Chrome 스크린샷(scratchpad overlay.png, overlay390.png, settings_d.png, settings_m.png)
- 결정 사항: 1차 필수 수정 4건 모두 해결 확인. 신규 필수 수정 1건: 탭 인수/resume 시 adoptNewerSave가 ui.nextAutoAt을 갱신하지 않아 자동 사냥 최대 20회(3,200G) 이중 지급 → CHANGES REQUESTED. 탭 잠금 해제는 버튼 클릭 방식 M1 허용.
- 남은 문제: main.js:350-356 nextAutoAt 재설정 + 행동 테스트, peek 분리, 타 탭 입력 inert 처리.

## 2026-11-17 — M1 최종 검증 (3차)
- 지시: 디렉터 / 관련 마일스톤: M1 콘텐츠 확장 / 처리한 요청: 없음
- 참여 팀원: tester, code-reviewer
- 산출물: tests/run-m1-round2-tests.js 수정(write-once 케이스, takeOver 정규식, AC17 테스트), 스크린샷 scratchpad final_overlay.png, final_settings.png
- 결정 사항: 필수 수정 없음 → APPROVED. 전 스위트 통과(127/66/29/36). 이중 지급 수정 확인(뮤턴트로 실패 재현), 헤드리스 두 탭에서 잠금/inert/인수 정상.
- 남은 문제(Tech P2): 인수 중 강화 애니메이션 epoch 처리, 인수 시 손상 v2 백업, UI 리셋 중복, backedUp 중복, 백업 실패 시 원본 덮어쓰기 정책(디자인 결정), 잠금 시 인수 버튼 포커스.

## 2026-11-18 — F16 천장 게이지 + 성공 숙련 검증 (M1.1)
- 지시: 디렉터 / 관련 마일스톤: M1.1 / 처리한 요청: REQ-018
- 참여 팀원: tester, code-reviewer
- 산출물: tests/run-m1.1-qa-tests.js (189개), docs/qa/m1.1-playtest-checklist.md (AC 15 템플릿), 헤드리스 Chrome 스크린샷(scratchpad shot_*_320/390/720.png)
- 결정 사항: 필수 수정 없음 → APPROVED. 기존 스위트 164/116/29/36 통과, 신규 188 통과 + 1 실패. 실패는 should-fix(V.REASON.gaugeFull 누락으로 잠긴 토글 클릭 토스트가 일반 문구). 변이 8종 모두 검출. 320/390/720 모바일 레이아웃 시각 확인 완료.
- 남은 문제: AC 15 플레이테스트(사용자), Tech P2: gaugeFull 문구, *_TO와 배열 길이 연동, mastery 이름 중복, 사냥 버튼 라벨 320~390px 잘림(기존 이슈).

## 2026-11-19 — 3단계 3-6 보관함·화면 사용성 수정 검증 (1차)
- 지시: 디렉터 / 관련 단계: 3단계 / 처리한 요청: 없음
- 참여 팀원: tester, code-reviewer
- 산출물: tests/run-tests.js(+6), tests/run-m1-qa-tests.js, tests/run-m1.1-qa-tests.js 갱신(새 파괴 규칙 반영), docs/verification-issues.md V1, V2 추가
- 결정 사항: CHANGES REQUESTED. 테스트 189/149/29/36/189 통과. 실패했던 QA 테스트 4건은 의도된 규칙 변경으로 판단해 갱신. 브라우저 확인은 도구 부재로 미실행.
- 남은 문제: strip-drag 제스처 정리(M1), 드래그 중 단축키(S1), 재렌더 시 분리된 카드(S2), tools/sim-late 크래시, docs/design/m1-storage.md 옛 규칙 서술, 브라우저 수동 확인.

## 2026-11-19 — 3단계 3-6 보관함·화면 사용성 수정 검증 (2차)
- 지시: 디렉터 / 관련 단계: 3단계 / 처리한 요청: 없음
- 참여 팀원: 없음 (좁은 재검증, 직접 수행)
- 산출물: docs/verification-issues.md (V1 규칙 수정, V3 추가)
- 결정 사항: CHANGES REQUESTED. 스위트 5종 통과(189/152/29/36/189). headless Chrome CDP 확인 결과 마우스 단순 클릭이 활성 전환을 못 한다(pointerdown capture가 click target을 #strip으로 바꿈). 드래그 재정렬, 밖에서 놓기 정리, 스크롤바 테마, 모바일 탭바 여백은 정상.
- 남은 문제: strip-drag capture 시점을 begin()으로 이동, 파괴 후 활성 없음 안내 브라우저 확인, 실제 터치 롱프레스.

## 2026-11-19 — 3단계 3-6 보관함·화면 사용성 수정 검증 (3차, 최종)
- 지시: 디렉터 / 관련 단계: 3단계 / 처리한 요청: 없음
- 참여 팀원: 없음 (좁은 재검증, 직접 수행)
- 산출물: docs/verification-issues.md (V3 해소 확인 문구)
- 결정 사항: APPROVED. 스위트 5종 통과(189/152/29/36/189). CDP: 3번째 카드 클릭 활성 전환, 1번 카드를 3번 뒤로 드래그 시 순서 2,3,1이고 활성 검 유지, 밖에서 놓기 후 .dragging/.drag-on 없음. active:0 저장 로드 시 안내 표시, 강화 버튼 비활성, Space 무반응. 임계값 전 밖에서 놓은 대기 제스처는 다음 move(buttons 없음)나 pointerdown에서 정리되어 허용.
- 남은 문제: 실제 터치 롱프레스와 스크롤 양보는 실기기 미검증.

## 2026-11-19 — 3단계 3-3 REQ-012 M1 잔여 개선 검증 (1차)
- 지시: 디렉터 / 관련 단계: 3단계 3-3 / 처리한 요청: REQ-012 검증
- 참여 팀원: 없음 (스위트 실행·diff 검토·CDP 확인을 직접 수행)
- 산출물: tests/run-m1-round2-tests.js (정적 검사 2건을 js/tab-guard.js 기준으로 갱신), docs/verification-issues.md (V2 병합, 2회)
- 결정 사항: APPROVED. 스위트 5종 통과(208/182/29/36/189). headless Chrome CDP로 index.html·test.html에서 저장 이벤트 잠금, 포커스 이동, 이어받기, sessionStorage clear 무시, localStorage clear 잠금 확인, 콘솔 오류 없음.
- 남은 문제: 두 탭 실제 동시 실행은 StorageEvent 합성으로 대체. 아이콘·배지 시각 확인 미실시.

## 2026-11-19 — 3단계 3-4 저장 안전 정책 검증 (1차)
- 지시: 디렉터 / 관련 단계: 3단계 3-4 / 처리한 요청: REQ-013, REQ-012 항목 2, REQ-028 검증
- 참여 팀원: tester(스위트·Edge CDP 브라우저 검증), code-reviewer(저장 쓰기 경로·peek 계약 리뷰)
- 산출물: tests/run-m1.1-qa-tests.js (648-649행 .state 로 수정), docs/verification-issues.md (V2 병합, 3회, 🚨)
- 결정 사항: APPROVED. 스위트 5종 통과(221/257/29/36/189). 보호 모드 중 저장 키 쓰기 0회, 복사 폴백·재시도·포기·백업 중복·배지·잠금 문구·390px 확인, 콘솔 오류 없음. 리뷰어 must fix 1건은 QA 테스트 갱신으로 해소.
- 남은 문제: 헤더가 모바일에서 길어짐(배너+textarea), 항상 적용된 flex-wrap, getItem 실패 시 보호 해제, 텍스트영역 포커스 중 단축키 동작(Space/S/H), 실제 클립보드 성공·교차 탭 checkStored 브라우저 미검증.

## 2026-11-19 — 3단계 REQ-025 검증 (실제 브라우저 회귀 테스트 + 3-6 낮음 문제)
- 지시: 디렉터 / 관련 단계: 3단계 잔여 / 처리한 요청: REQ-025 (검증)
- 참여 팀원: 없음 (light, 직접 검증)
- 산출물: 없음 (보고만)
- 결정 사항: 6개 테스트 전부 통과(226/299/29/36/189/14), 승인. 정리: qa-prof* 임시 폴더 28개와 msedge(9333/qa-prof) 프로세스 종료·삭제.
- 남은 문제: V3 재현 스팟체크(pointerdown capture 재추가)는 제품 코드 수정이 필요해 생략.

## 2026-11-19 — 4단계 전 버그 수정: 오른쪽 패널 카드 내용 넘침
- 지시: 디렉터 / 관련 단계: 4단계 전 / 처리한 요청: 없음
- 참여 팀원: 없음 (light 검증, 직접 수행)
- 산출물: docs/verification-issues.md V4 추가
- 결정 사항: css .side > * { flex-shrink: 0; } 확인, 테스트 6개 파일 전부 통과(226/299/29/36/189/44). V4 신규 기록.
- 남은 문제: 없음

## 2026-11-20 — 4단계 묶음 A 검토 (4-0 골드 사용처, 4-1 F14 특성) 1차
- 지시: 디렉터 / 관련 단계: 4단계 배치 A / 처리한 요청: 없음
- 참여 팀원: 없음(light, 직접 검증)
- 산출물: 없음(문서 검토 보고만). 코드 변경 없음, tests/run-tests.js 226 통과
- 결정 사항: 코드 대조와 산수는 일치. 문서 간 모순 2건(중간)으로 CHANGES REQUESTED
- 남은 문제: overview C.5의 "특성 수입이 +5~+12 구간과 겹치지 않음"은 거짓(각인은 +5 무료), overview D와 traits §10의 t 정규화 불일치

## 2026-11-20 — 4단계 묶음 B 검토 (4-2 F12 업적·일일, 4-3 F13 시간 이벤트) 1차
- 지시: 디렉터 / 관련 단계: 4단계 배치 B / 처리한 요청: 없음
- 참여 팀원: 없음(light, 직접 검증)
- 산출물: docs/verification-issues.md V5 추가. 코드 변경 없음, tests/run-tests.js 226 통과
- 결정 사항: CHANGES REQUESTED. 산수(H·보상표·dayKey·파괴율 불변·Σ1/p)는 node로 일치 확인. 불일치: 업적 파편 합계 27 → 실제 30, certain()의 parts가 null인데 AC가 parts.event 요구, craft_m 달성 불가 상태, eventGain 공식 오류, 조합 수 10,400 오류.
- 남은 문제: storedClaimed가 daily.maxDay를 비교하지 않음(낮음), 숨김 후 자동 catch-up이 멈춘 이벤트 배율을 받음(낮음), tools/sim-late가 구현 소비자 목록에 없음.

## 2026-11-20 — 4단계 묶음 C 기획 검토 (4-4 F11 환생, 4-5 저장 필드 표, 확률 상한 관계 표)
- 지시: 디렉터 / 관련 단계: 4단계(묶음 C, 마지막) / 처리한 요청: 없음
- 참여 팀원: 없음(light 검증, 직접 수행)
- 산출물: 없음(검토 보고만). 코드 변경 없음, 검증 이슈 로그 변경 없음
- 결정 사항: 승인. 코드 대조로 최대 확률 46/41/36/33/29, H(20)=198,462, REBIRTH_FEE=19,846,200, 숙련 상속 표(P 0.0013~0.0137), 슬롯 확장 비용(칸 5 → 30,000), 수입 계산 예(507/761/609/288/414,720/1,518/2,676) 재계산 일치. 저장 최상위 키 누락 없음.
- 남은 문제(낮음): 옛 클라이언트가 새 저장을 덮어쓰면 rebirth 소실, 페이스 단축 가정(숙련 ≤2분·면허 ≤1분)은 도출 아닌 가정, m2-achievements §18·m2-overview H표의 "monuments 래치 보호" 문구가 §8 "유지"와 어긋남

## 2026-11-20 — 5단계 5-A 검증 (검 특성·골드 사용처 규칙과 저장) 1차
- 지시: 디렉터 / 관련 단계: 5단계 5-A / 처리한 요청: 없음
- 참여 팀원: tester(7종 검사·브라우저 로드·부팅 각인·시드 회귀·AC 커버리지, 이후 run-m1.1 기대값 수정), code-reviewer(diff 검토)
- 산출물: tests/run-m1.1-qa-tests.js:586 기대값에 trait: null 추가(189/0). docs/verification-issues.md V2 4회로 병합
- 결정 사항: 승인. 검사: run-tests 287, smoke-dom 310, m1-qa 29, round2 36, m1.1 189(수정 후), browser-strip 44, sim-late selfcheck 13 모두 통과. HEAD 대비 시드 회귀 동일(rng 452회, 결과 3319건). chances() 무변경·특성 무관, 옛 저장 부팅 각인 1회만. 코드 문제 없음.
- 남은 문제: m1-storage.md 23·41·87행에 trait 미반영(디자인 요청), setTrait의 test.html 노출 여부는 5-A/5-B 미정, 테스트 패널 commit은 engravePending을 호출하지 않음(정보), view.js 476·521 ORE_PER_HUNT 표시는 5-B에서 정리

## 2026-11-23 — 5단계 5-B 검증 (특성·골드 사용처 화면) 1차
- 지시: 디렉터 / 관련 단계: 5단계 5-B / 처리한 요청: 없음
- 참여 팀원: tester(7종 검사, smoke-dom 15회 반복, 브라우저 시각 확인), code-reviewer(diff 검토)
- 산출물: docs/verification-issues.md (V1 2회 병합 ⚠️, V6·V7 신규)
- 결정 사항: 수정 요청. 검사 7종 통과(run-tests 288, smoke-dom 380, m1-qa 29, round2 36, m1.1 189, browser-strip 91, selfcheck 13). 필수 수정: view.js:554 최고 등급 분기, smoke-dom:785 비시드 RNG 플레이크(15회 중 3회 실패). 시각 확인 이상 없음(V4 재발 없음).
- 남은 문제: 탭 전환 시 disarm, #vSell 애니메이션 중 혼합 상태, 기념비 비활성 사유, 칩 세로 배치(§11 한 줄과 차이) 결정

## 2026-11-23 — 5단계 5-B 검증 2차 (좁은 범위)
- 지시: 디렉터 / 관련 단계: 5단계 5-B / 처리한 요청: 없음
- 참여 팀원: 없음(light, 직접 검사)
- 산출물: 없음. 검사: smoke-dom 12회 연속 388 통과, run-tests 288, m1-qa 29, round2 36, m1.1 189, browser-strip 91, selfcheck 13. 기념비 사유 줄 데스크톱·375px 브라우저 확인.
- 결정 사항: 승인. 필수 수정 2건·권장 3건(tab disarm, 기념비 사유, 미사용 export) 반영 확인. 세로 칩은 디렉터가 스펙으로 수용. 검증 문제 기록 변경 없음(1차에서 V1 병합·V6·V7 기록).
- 남은 문제: #vSell 애니메이션 중 옛 레벨 가격+새 특성 혼합 표시(표시 전용), view.js의 income 특성 분류 중복(낮음)

## 2026-11-23 — 6단계 6-A 검증 (업적·일일 과제 규칙·저장) + 기획서 정리(REQ-038/039/041) 1차
- 지시: 디렉터 / 관련 단계: 6단계 6-A / 처리한 요청: 없음
- 참여 팀원: tester(7종 검사, smoke-dom 11회, 시드 회귀 4시드, 시계 경계 35건, 저장 정규화, 브라우저 로드), code-reviewer(diff·문서 검토)
- 산출물: docs/verification-issues.md (V5 ⚠️ 2회 병합, V8 신규)
- 결정 사항: 문서 수정 요청(코드는 승인). 검사: run-tests 357, smoke-dom 406(11회 연속), m1-qa 29, round2 36, m1.1 189, browser-strip 91, selfcheck 13 통과. 시드 회귀 HEAD와 동일. 업적 34행 표 일치, 파편 합계 30. 문서 불일치 D1~D5가 정리 완료 기준 미충족.
- 남은 문제: C1 먼 미래 시계 일일 세트 반복(refreshDaily 상한), C2 stale 경로 세트 미저장, C3 claimAll stale 신호 누락, C4~C6 낮음

## 2026-11-23 — 6단계 6-A 검증 2차 (좁은 범위)
- 지시: 디렉터 / 관련 단계: 6단계 6-A / 처리한 요청: 없음
- 참여 팀원: 없음(light, 직접 검사)
- 산출물: 없음. 검증 이슈 로그 변경 없음(1차에서 V5 병합·V8 신규).
- 결정 사항: 승인. run-tests 364, smoke-dom 412(10회 연속), m1-qa 29, round2 36, m1.1 189, browser-strip 91, selfcheck 13 통과. D1~D6·C1~C6 반영 확인.
- 남은 문제: 없음(C4는 디렉터가 정규식 방식 수용)

## 2026-11-23 — 6단계 6-B 기록 탭 UI 검증
- 지시: 디렉터 / 관련 단계: 6단계 6-B / 처리한 요청: 없음
- 참여 팀원: tester, code-reviewer
- 산출물: docs/verification-issues.md (V9 추가)
- 결정 사항: APPROVED. 전 스위트 통과(run-tests 372, smoke-dom 463, m1-qa 29, round2 36, m1.1 189, browser-strip 149, selfcheck 13). 결과 노출(dot/의뢰 배지)은 기존과 동일 유형이라 이번 범위에서 수용.
- 남은 문제: 지연 토스트 정지/교체 시 유실(S2), 연출 중 받기 가능(S3), 분 단위 재렌더 포커스 손실(S4), 문서 동기화.

## 2026-11-23 — 7단계 7-1 검증 (F13 이벤트 규칙·저장·tick)
- 지시: 디렉터 / 관련 단계: 7단계 7-1 / 처리한 요청: 없음
- 참여 팀원: tester(독립 스크립트 77,811건 통과, HEAD 기준선과 이벤트 없음 경로 rng 순서까지 동일), code-reviewer(must fix 없음, should fix 2)
- 산출물: tests/run-m1.1-qa-tests.js:677 (VM 목록에 events.js 추가, 189/189), docs/verification-issues.md (V2 5회, V5 3회 🚨, V8 2회 ⚠️)
- 결정 사항: Verdict APPROVED. 테스트 423/495/29/36/189/149/13 전부 통과. 7-2 전에는 배포 금지(화면 설명 없이 효과만 적용, breakdownHTML 합계 불일치).
- 남은 문제: m2-events.md §18·§6.2·§8 갱신 요청(Design), sinceMs 스폰 틱 초과(낮음), EVENT_IDS 집합 검사 약함(낮음)

## 2026-11-24 — 7단계 7-2 검증 (이벤트 UI)
- 지시: 디렉터 / 관련 단계: 7단계 7-2 / 처리한 요청: 없음
- 참여 팀원: 없음 (1차 호출은 사용량 제한으로 중단, 재호출은 플러그인 규칙으로 거부되어 팀장이 직접 검증)
- 산출물: docs/verification-issues.md (V8 해소 기록 추가, 횟수 유지)
- 결정 사항: Verdict APPROVED. 테스트 443/579(9회 반복)/29/36/189/287/13 통과. 확률 내역 3,600조합 합계=raw 일치.
- 남은 문제: test-panel startEvent 잘못된 id TypeError(낮음), 천장 원인 분기 도달 불가(낮음). 팀원 정밀 리뷰는 미실시.

## 2026-11-24 — 7단계 7-2 이벤트 UI 2차 검증(좁은 확인)
- 지시: 디렉터 / 관련 단계: 7단계 7-2 / 처리한 요청: 없음
- 참여 팀원: 없음(QA 팀장 직접 확인, 멤버 호출 안 함)
- 산출물: 없음(검증 결과는 보고서로 전달)
- 결정 사항: 1차 지적 4건 모두 해소 확인 → APPROVED. 전체 7개 스위트 통과(443/582/29/36/189/369/13). 이슈 로그는 1차에서 이미 갱신되어 추가 변경 없음.
- 남은 문제: 모든 배지 동시 표시 시 721~723px에서 1~4px 가로 넘침·헤더 높이 증가(디렉터 수용, 9단계 UI 정리로). 기획서 m2-events.md §18 칩 설명의 aria-haspopup="true"가 실제 "dialog"와 다름(저)

## 2026-11-24 — 8단계 8-A 검증 (환생 규칙·저장·명성 상점)
- 지시: 디렉터 / 관련 단계: 8단계 8-A / 처리한 요청: REQ-037(검증만 함, 상태 변경은 개발 팀장 권한이라 못 바꿈)
- 참여 팀원: tester, code-reviewer (병렬)
- 산출물: docs/verification-issues.md (V5 5회째, 낮음: 자동 사냥 해금 서술 잔존)
- 결정 사항: Verdict APPROVED. 7개 스위트 통과(493/597/29/36/189/369/13), smoke-dom 5회 반복 안정. 필드 전수 일치, 이중 저장 없음, 로더 목록 OK.
- 남은 문제: 미러 count 전용 채택 시 사전 환생 main 위에 미러가 채택되면 이중 환생 가능(워터마크 제안, Design 결정), 스테일 탭이 미러를 낮은 count로 덮어씀(낮음), buyFame 비정규화 상태 NaN(낮음), maxed/noFame 문구(8-B)

## 2026-11-24 — 8단계 8-B 검증 (1차)
- 지시: 디렉터 / 관련 단계: 8단계 8-B / 처리한 요청: 없음
- 참여 팀원: tester, code-reviewer
- 산출물: docs/verification-issues.md (V1 3회로 승격·🚨 이동, V5 5회)
- 결정 사항: 전 스위트 통과(505/639/29/36/189/690/13). 모달 포커스 가두기 없음(S1)·busy 중 확인 무반응(S2)·fameBlock 음수 레벨 NaN(S3)으로 CHANGES REQUESTED.
- 남은 문제: S4(새 게임 저장 실패 시 미러 미리셋)는 문서화된 한계, m2-overview.md 상태 줄 낡음.

## 2026-11-24 — 8단계 8-B 환생 화면 (2차 검증)
- 지시: 디렉터 / 관련 단계: 8단계 8-B / 처리한 요청: 없음
- 참여 팀원: 테스터(실브라우저 CDP Tab·클릭 검사, 1280x800·360)
- 산출물: 없음(보고만). 검증 스크립트는 스크래치패드
- 결정 사항: S1~S3·N3·V5 모두 해소 확인, 회귀 없음(506/658/29/36/189/697/13). 승인. 오프라인 창 단축키 허용·첫 Tab 진입은 V1 판단상 동의
- 남은 문제: 없음

## 2026-11-24 — 9단계 9-1 검증 (사이클 1)
- 지시: 디렉터 / 관련 단계: 9단계 9-1 / 처리한 요청: REQ-046 (검증)
- 참여 팀원: tester(브라우저 측정), code-reviewer(diff 리뷰)
- 산출물: docs/verification-issues.md (V4 3회, 🚨로 승격)
- 결정 사항: 전 스위트 통과, 측정 이상 없음. 단 1000px 위 최악 헤더에서 설정 버튼이 둘째 줄 왼쪽으로 떨어져 팝오버가 잘리는 문제(중간) → CHANGES REQUESTED
- 남은 문제: 설정/자원바 오른쪽 정렬 그룹, 스윕 범위 1400px 확장, .mon .small-btn 44px 테스트, ResizeObserver border-box, 주석·문서 잔여

## 2026-11-25 — 9단계 9-2 검증 (사이클 1)
- 지시: 디렉터 / 관련 단계: 9단계 9-2 / 처리한 요청: REQ-019, REQ-036, REQ-048 (검증)
- 참여 팀원: code-reviewer(diff 리뷰). 테스트는 팀장이 직접 실행(사용량 절약)
- 산출물: docs/verification-issues.md (V5 6회)
- 결정 사항: 전 스위트 통과(506/692/29/36/189/1157/13). 필수 수정 없음 → APPROVED. run-m1.1-qa-tests.js 숙련 토스트 기대값 변경은 수용
- 남은 문제: 아이콘 키 개수 21→19 주석 정정(콘텐츠), 좁은 화면 숙련 목록 1열 전환 가능성(176px), noteText 하드코딩 🏆

## 2026-11-25 — 10단계 10-1 M2 플레이 테스트 체크리스트
- 지시: 디렉터 / 관련 단계: 10단계 10-1 / 처리한 요청: 없음
- 참여 팀원: tester(파일 작성만, 내용은 팀장이 설계서에서 확인해 지정)
- 산출물: docs/qa/m2-playtest-checklist.md
- 결정 사항: 목표 6종(A~F)에 기획서 출처를 달았다. 수수료 19,846,200G(4.2분)·명성 3·숙련 1기록·15분 미만이면 MASTERY_KEEP_REC=0은 m2-rebirth.md와 대조함. 코드·TODO·기획서 수정 없음
- 남은 문제: 행운 5% 한계·특성 10% 한계의 근거 문서는 m2-events.md §16 끝(항목 ①)과 m2-overview.md C.4. 5런 20분은 m2-rebirth.md §6의 80% 바닥 값에서 나옴

## 2026-11-27 — 10단계 10-2 (1.0.0 후보) 최종 검증 + REQ-035 감사
- 지시: 디렉터 / 관련 단계: 10단계 10-2 / 처리한 요청: REQ-035 (+ 정리 묶음 REQ-042/047/049/040/050/033 검증)
- 참여 팀원: tester(스위트·브라우저 측정·AC 감사), code-reviewer(git diff HEAD)
- 산출물: docs/verification-issues.md (V9 2회, ⚠️)
- 결정 사항: 전 스위트 통과(522/726/29/36/189/1208/19). 필수 수정 없음 → APPROVED. 미커밋 release-1.0.md는 같은 커밋에 포함 필요
- 남은 문제: settleStale adopt 후 flushAchieved 누락(should), settleClaim 주석, run-tests.js:4501 durationSec/60 식, title picker decoIc, sim-late AC10 수치 변경(문서 인용값 확인 필요)

## 2026-11-27 — 환생 보강 (명성 상점) 검증 (1차)
- 지시: 디렉터 / 관련 단계: post-1.0 F11 환생 보강 / 처리한 요청: 없음
- 참여 팀원: 없음 (QA 리드가 직접 검증: 테스트·diff·변이 확인)
- 산출물: 없음 (docs/verification-issues.md 변경 없음)
- 결정 사항: APPROVED. 전 스위트 통과(541/756/29/36/189/1493/19). smoke-dom 30회 반복 0회 실패. 정체성 테스트는 git show 731f0c3 코드를 VM에 올려 비교하며, rules.js에 의도적 변경 시 8건 실패 확인.
- 남은 문제: 없음

## 2026-12-02 — 디자인 개편(담금질한 강철) 검증
- 지시: 디렉터 / 관련 단계: post-1.0 디자인 / 처리한 요청: 없음
- 참여 팀원: code-reviewer(diff 리뷰), tester(실브라우저 캡처 44장)
- 산출물: 스크린샷 scratchpad\vis\ (vis.js, vis.log), docs/verification-issues.md V10 추가
- 결정 사항: APPROVED. 전 스위트 통과(541/784/29/36/189/1507/19). high/medium 없음. 44px 터치 대상 미달은 기존 규칙 범위(기록 탭만)와 동일해 회귀 아님.
- 남은 문제: should-fix 6건(.gold 글꼴, slot hover/드래그, kbd 대비, 사냥 쿨다운 채움, strip 포커스 링 잘림, #swordLv 테스트 없음), 비기록 탭 터치 대상 36~38px(기존)
