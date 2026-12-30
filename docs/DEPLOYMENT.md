# 배포와 복구

[개발 시작하기](../README.md) · [화면 구성](ARCHITECTURE.md) · [콘텐츠 편집·검수](CONTENT.md)

> **주의 — `main`에 푸시하면 배포가 즉시 시작됩니다.**
> [.do/app.yaml](../.do/app.yaml)의 `deploy_on_push: true` 설정은 PR 병합에도 적용됩니다. DigitalOcean 빌드는 Vitest를 실행하지 않으며, `main` 푸시 후 실행되는 GitHub Actions의 결과를 기다리지도 않습니다. 병합 전에 PR의 `quality` 작업이 통과했는지 확인하세요.

## 빌드와 배포 경로

저장소의 DigitalOcean App Platform 설정은 다음과 같습니다. 배포 전 실제 앱에 적용된 설정과 대조하세요.

| 항목             | 설정                                                         |
| ---------------- | ------------------------------------------------------------ |
| 앱과 리전        | `ibkcm-demo`, `sgp`                                          |
| 소스             | GitHub `ricecake000/ibkcm`의 `main` 브랜치, 저장소 루트(`/`) |
| 컴포넌트         | `static_sites`의 `web`, 빌드 환경 `node-js`                  |
| 빌드             | `npm ci && npm run build` → `dist`                           |
| 인덱스·폴백 문서 | `index_document`와 `catchall_document` 모두 `index.html`     |

[.github/workflows/ci.yml](../.github/workflows/ci.yml)은 PR과 `main` 푸시 때 Ubuntu에서 Node.js 22로 아래 명령을 실행합니다. [package.json](../package.json)의 Node.js 최소 버전은 22.18.0입니다.

```sh
npm ci
npm run check
npm run format:check
npm run build
```

`npm run check`에 타입 검사, ESLint, Vitest가 포함됩니다. `npm run build`는 `tsc -b && vite build`만 실행합니다. PR 검사 통과를 병합 조건으로 설정하는 것을 권장합니다. 배포 빌드에서도 테스트 실패를 차단하려면 `.do/app.yaml`의 `build_command`를 `npm ci && npm test && npm run build`로 변경하고 실제 앱 설정에도 반영하세요.

## 도메인과 메일

`.do/app.yaml`의 **`domains` 블록은 현재 주석 처리되어 있습니다.** 기본 도메인 `ibkcm.com`(`PRIMARY`)과 별칭 `www.ibkcm.com`(`ALIAS`)은 연결 예시입니다. 저장소만으로는 실제 DNS 위임이나 소유권을 확인할 수 없습니다.

1. 가비아(Gabia)에서 `ibkcm.com`의 등록·DNS 관리 권한과 현재 네임서버를 확인합니다. 변경 전에 기존 DNS 레코드와 위임 설정을 기록합니다.
2. 설정 파일의 안내대로 DigitalOcean DNS에 위임할 경우 Networking의 Domains에 `ibkcm.com`을 추가하고 필요한 기존 레코드를 옮긴 뒤 가비아에서 네임서버를 변경합니다.
3. `domains` 블록을 활성화해 앱에 반영하거나 앱 대시보드의 Settings → Domains에서 두 호스트를 연결합니다. 각 주소에서 DNS 응답, HTTPS 인증서, 홈과 상세 링크를 확인합니다.
4. [본사 연락처](../src/data/branches.ts)에 쓰인 `info@ibkcm.com.mm`은 웹사이트와 다른 도메인을 사용합니다. 메일 도메인의 소유권과 담당 부서의 실제 수신 여부를 확인하세요. 웹 주소에 맞춰 메일 주소를 임의로 바꾸지 마세요.

## 공개 전 체크리스트

- [ ] [콘텐츠 검수표](CONTENT.md)에 따라 영업점·대출 조건·채용·게시물·AML 자료·회사 소개를 대조하고 승인을 받습니다.
- [ ] 실제 API를 연결했다면 문의와 지원 각각의 성공, 서버 오류 응답, 네트워크 실패, 재시도를 예시 데이터로 검증합니다. 접수 결과와 서버 기록이 일치하는지 확인합니다.
- [ ] 백엔드나 분석 도구를 도입하면 수집 항목·전송 대상·이용 목적·보관 기간을 확인합니다. `src/i18n/common.ts`의 `policy`, `demo`와 `src/i18n/forms.ts`의 시연 안내·완료 문구를 실제 동작에 맞게 세 언어로 교체합니다. AML 요약을 정식 자료로 바꾸면 `src/i18n/directory.ts`의 `summary`도 검토합니다.
- [ ] 검색엔진에 공개할 시점에 [index.html](../index.html)의 `<meta name="robots" content="noindex" />` 태그를 제거합니다. 다시 빌드한 뒤 `dist/index.html`과 실제 배포된 HTML에서 해당 태그가 제거되었는지 확인합니다.
- [ ] 현재 [vite.config.ts](../vite.config.ts)는 `base: './'`로 상대 경로를 사용합니다. 해시 라우팅을 경로 기반 라우팅으로 바꾼다면 배포 경로에 맞게 `base`와 폴백 문서(`catchall_document`)를 재검토합니다. 중첩 경로에 직접 접속하거나 새로고침할 때 JS·CSS·글꼴이 정상적으로 로드되는지 확인합니다.
- [ ] CI와 동일한 검사를 마치고 `npm run preview`에서 세 언어 전환, 모바일 메뉴, 계산기 동작을 확인합니다.
- [ ] `#/branches?office=pathein`에 직접 접속해 파테인 영업점 상세가 표시되는지 확인합니다.
- [ ] `#/activities?article=fees`에 직접 접속해 게시물 모달이 열리고, 닫으면 목록(`#/activities`)으로 돌아가는지 확인합니다.
- [ ] 병합 전 현재 정상 배포의 커밋과 앱 설정을 기록합니다. 병합 후에는 배포 상태와 대상 커밋을 확인하고 실제 도메인에서도 주요 화면을 다시 점검합니다.

## 장애 시 복구 순서

1. 추가 병합을 중단합니다. 문제 배포의 커밋, 직전 정상 커밋, 재현 주소와 빌드 로그를 확보합니다.
2. 앱의 배포 이력에서 이전 정상 배포로 복원할 수 있으면 해당 배포를 선택해 복구합니다. 복원 기능을 사용할 수 없으면 다음 단계에서 되돌리기 PR로 재배포합니다.
3. 문제가 된 변경을 되돌리는 PR을 만들고 `quality` 통과 후 `main`에 병합합니다. 대시보드에서 먼저 복원했더라도 다음 자동 배포에서 문제가 재발하지 않도록 저장소 상태를 맞춥니다.
4. 앱 설정이나 DNS도 변경했다면 기록해 둔 값과 비교해 원인이 된 설정을 별도로 복원합니다. 백엔드가 연결된 경우 이전 화면과 API의 호환성도 확인합니다.
5. 배포된 커밋과 HTTPS 응답을 확인하고 장애가 발생한 주소, 세 언어 전환, 계산기와 폼 동작을 다시 검증한 뒤 병합을 재개합니다.
