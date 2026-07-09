# JNU OSS Platform Mockup

전남대학교(Chonnam National University) 오픈소스 소프트웨어(OSS) 플랫폼.

전남대 구성원들이 오픈소스 프로젝트를 등록·공유·협업할 수 있는 중심 허브입니다.

## 목표

- 교내 오픈소스 프로젝트 모음 및 검색
- 기여자/메인테이너 커뮤니티 연결
- 학생·연구실 프로젝트의 공개와 협업 지원

## 상태

Frontend-only mock demo 구현 중입니다. 실제 로그인, GitHub API, 데이터베이스, 파일 업로드 없이 PRD 흐름을 클릭해 보는 Vercel Preview용 화면입니다.

## 시작하기

```bash
pnpm install
pnpm dev
```

로컬 주소는 `http://127.0.0.1:5173`입니다.

## 데모 범위

- `/` landing: 서비스 흐름 설명과 GitHub mock CTA 아래 persona 진입
- 학생: 대회 카드 선택, 신청/팀 정보, repo/제출 상태, 올해 작업물과 내 활동 리더보드
- 교직원: Force 지표 리더보드, 검토 큐, repo 실패 후속 조치, 대회 신청 폼 CRUD
- 관리자: GitHub App/API/권한/감사 로그와 공개 정책 운영 mock
- 외부인: 승인 프로젝트 archive와 public-safe GitHub activity visibility

추가된 PRD 외 demo 범위는 `docs/prd-additions-demo-scope.md`에 정리했습니다.
