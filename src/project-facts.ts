type Contribution = {
  team?: string;
  role: string;
  release?: string;
};

const solo = { team: "개인 프로젝트 · 1인", role: "Android 앱 개발" };

export const contributions: Record<string, Contribution> = {
  "sleep-manager": { role: "Android 앱 개발" },
  "ai-news": { ...solo, role: "뉴스 수집·요약 및 북마크 구현" },
  weather: {
    team: "4인 · Android, iOS, 서버, 디자인",
    role: "기획·설계 참여, Android 개발·배포 전담",
    release: "Google Play 출시 및 버전 관리",
  },
  "bluetooth-controller": {
    team: "4인 · 기획, Android, 펌웨어, 디자인",
    role: "Android 개발 전담, 기획·설계 참여, MQTT 규격 설계·문서화",
  },
  "movie-player": { ...solo, role: "영상 재생과 이어보기 구현" },
  "market-matcher": { team: "Android·서버 각 1인", role: "필리스 인턴 · Android 개발 전담" },
  "health-manager": {
    team: "Android 개발자 2인",
    role: "Android 기능·디자인 분담",
  },
  "lunch-betting": { ...solo, role: "룰렛 추첨 및 결과 저장 구현" },
  newsto: { ...solo, role: "매체 저장과 WebView 열람 구현" },
};

export const newsNotes = [
  {
    title: "메모리에서 기사 15개씩 표시",
    purpose: "분야별 목록에서 필요한 분량만 추가 표시",
    body: "Presenter가 분야별 다음 인덱스와 로딩 상태 관리",
    flow: "스크롤 → 메모리 목록에서 최대 15개 조회 → 현재 탭에 추가",
    path: "data/NewsRepository.kt",
    code: `val endIdx = (startIdx + pageSize).coerceAtMost(allFiltered.size)
if (startIdx < endIdx) {
    allFiltered.subList(startIdx, endIdx).toList()
} else {
    null
}`,
  },
  {
    title: "기사 URL로 요약 재사용",
    purpose: "같은 기사를 다시 열 때 중복 요약 요청 방지",
    body: "기사 URL을 키로 Room에서 요약 조회 · 저장된 요약이 없고 본문이 있을 때만 Gemini에 요청",
    flow: "기사 선택 → 기존 요약 확인 → 새 요약이 필요하면 생성 후 저장 → 기사 카드에 표시",
    path: "data/SummaryRepository.kt",
  },
  {
    title: "직전 북마크 삭제 취소",
    purpose: "실수로 지운 북마크 복원",
    body: "목록에서 즉시 제거한 항목을 임시 보관하고 Presenter에서 복원 처리",
    flow: "삭제 → Snackbar의 실행 취소 선택 → 목록 복원",
    path: "view/NewsScreen.kt",
  },
];
