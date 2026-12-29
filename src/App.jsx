import { useEffect, useMemo, useRef, useState } from 'react'
import './App.css'

const STAT_KEYS = [
  ['attack', '공격'],
  ['passing', '패스'],
  ['dribble', '드리블'],
  ['defense', '수비'],
  ['physical', '체력'],
  ['vision', '시야'],
]

const emptyForm = {
  name: '',
  club: '',
  nation: '',
  position: '',
  age: '',
  photoUrl: '',
  attack: 50,
  passing: 50,
  dribble: 50,
  defense: 50,
  physical: 50,
  vision: 50,
}

const emptySeasonDraft = {
  playerId: '',
  season: '',
  club: '',
  competition: '',
  appearances: '',
  starts: '',
  minutes: '',
  goals: '',
  assists: '',
  ratingYear: '',
  attack: '',
  passing: '',
  dribble: '',
  defense: '',
  physical: '',
  vision: '',
  sourceNote: '',
}

const SUPPLIED_PLAYER_ANALYSIS = {
  'kim-min-su-rangers-2006': {
    ratingSeason: '2026',
    ratingHistory: [{
      year: '2025',
      attack: 75,
      estimated: true,
      method: '5골·3도움 / 1,428분 → 공격포인트 per90 환산',
    }],
    seasonRecords: [
      {
        id: 'kim-2026-27-league',
        season: '2026-27',
        club: 'Rangers FC',
        competition: '스코틀랜드 리그',
        appearances: 17,
        starts: null,
        minutes: null,
        goals: 3,
        assists: 1,
        sourceNote: '사용자 제공 자료 · 검증 전',
      },
      {
        id: 'kim-2026-27-cup',
        season: '2026-27',
        club: 'Rangers FC',
        competition: '리그컵',
        appearances: 3,
        starts: null,
        minutes: null,
        goals: 1,
        assists: 1,
        sourceNote: '사용자 제공 자료 · 검증 전',
      },
      {
        id: 'kim-2024-25-girona-first-team',
        season: '2024-25',
        club: '지로나 FC',
        competition: '라리가 · 1군',
        appearances: 3,
        starts: null,
        minutes: 19,
        goals: 0,
        assists: 0,
        sourceNote: '시즌 전체 기록이며 2025년 1~6월만의 기록은 아님 · 사용자 제공 자료',
        events: [],
        sources: [
          ['Opta Analyst 클럽별 기록', 'https://theanalyst.com/players/1477/kim-min-su/career'],
          ['FBref 2024-25 경기 기록', 'https://fbref.com/en/players/11e36e68/matchlogs/2024-2025/Kim-Min-su-Match-Logs'],
        ],
      },
      {
        id: 'kim-2024-25-girona-b',
        season: '2024-25',
        club: '지로나 B',
        competition: '스페인 하부 리그',
        appearances: 34,
        starts: null,
        minutes: 2909,
        goals: 13,
        assists: 0,
        sourceNote: '시즌 전체 기록 · 도움 0은 하부리그 통계 수집 범위에 따라 불완전할 수 있음',
        events: [],
        sources: [
          ['Opta Analyst 클럽별 기록', 'https://theanalyst.com/players/1477/kim-min-su/career'],
          ['FBref 2024-25 경기 기록', 'https://fbref.com/en/players/11e36e68/matchlogs/2024-2025/Kim-Min-su-Match-Logs'],
        ],
      },
      {
        id: 'kim-2025-26-andorra-2025-partial',
        season: '2025-26 (2025-08-17~12-20)',
        club: 'FC 안도라',
        competition: '스페인 2부 리그',
        appearances: 19,
        starts: 17,
        minutes: 1428,
        goals: 5,
        assists: 3,
        sourceNote: '2025년 하반기 경기별 표시 시간 합계 · 공식 집계와 차이 가능 · 사용자 제공 자료',
        metrics: [
          ['90분당 득점', '0.32'],
          ['90분당 공격포인트', '0.50'],
        ],
        events: [
          ['2025-08-23', '사라고사', '1도움 · 3-1 승리'],
          ['2025-08-31', '부르고스', '1골 1도움 · 2-1 승리'],
          ['2025-09-14', '코르도바', '1골 · 3-1 승리'],
          ['2025-09-27', '라싱 산탄데르', '1도움 · 2-1 승리'],
          ['2025-11-08', '우에스카', '1골 · 2-2 무승부'],
          ['2025-11-22', '카스테욘', '1골 · 1-3 패배'],
          ['2025-12-13', '바야돌리드', '1골 · 1-0 승리'],
        ],
        sources: [
          ['FBref 2025-26 경기 로그', 'https://fbref.com/en/players/11e36e68/matchlogs/2025-2026/Kim-Minsu-Match-Logs'],
        ],
      },
      {
        id: 'kim-2025-26-andorra-full-season-metrics',
        season: '2025-26 (시즌 전체)',
        club: 'FC 안도라',
        competition: '시즌 세부 지표 · 2026년 경기 포함',
        appearances: null,
        starts: null,
        minutes: null,
        goals: 6,
        assists: 4,
        sourceNote: '2025 달력연도 기록과 구분 · 사용자 제공 자료',
        metrics: [
          ['기대득점 (xG)', '4.97'],
          ['기대도움 (xA)', '2.43'],
          ['슈팅 / 유효슈팅', '54 / 25'],
          ['패스 성공률', '83.6%'],
          ['기회 창출', '31'],
          ['드리블 성공 / 성공률', '41 / 39.4%'],
          ['태클 / 인터셉트', '18 / 9'],
          ['평균 평점', '6.86'],
        ],
        events: [],
        sources: [
          ['FotMob FC 안도라 시즌 기록', 'https://www.fotmob.com/tr/players/1684578/min-su-kim'],
          ['FBref 2025-26 경기 로그', 'https://fbref.com/en/players/11e36e68/matchlogs/2025-2026/Kim-Minsu-Match-Logs'],
        ],
      },
    ],
    scoutingReport: {
      role: '공격형 미드필더 / 측면 공격수',
      strengths: '제공된 자료에서 키패스, 드리블, 라인을 깨는 패스와 압박이 강점으로 언급됨.',
      development: '10월 현지 보도 요약에서 득점 판단을 서두르고 파이널 서드에서 무리한 패스를 시도한다는 지적이 있었음.',
      fit: '중앙과 측면을 오가는 공격 역할로 기록됨. 전술 적합성은 추가 경기 영상과 역할별 지표 확인 필요.',
      observedAt: '2026',
      sourceNote: '사용자 제공 자료 · 검증 전',
    },
  },
  'yang-minhyeok-kvc-westernlo-2026': {
    ratingSeason: '2026',
    ratingHistory: [{
      year: '2025',
      attack: 73,
      estimated: true,
      method: '5골·2도움 / 1,370분 → 공격포인트 per90 환산',
    }],
    seasonRecords: [
      {
        id: 'yang-2025-26-coventry',
        season: '2025-26',
        club: '코번트리',
        competition: '공식전',
        appearances: 4,
        starts: null,
        minutes: null,
        goals: 0,
        assists: 0,
        sourceNote: '사용자 제공 자료 · 검증 전',
      },
      {
        id: 'yang-2024-25-qpr-2025',
        season: '2024-25',
        club: 'QPR',
        competition: '잉글랜드 챔피언십',
        appearances: 14,
        starts: 8,
        minutes: 695,
        goals: 2,
        assists: 1,
        sourceNote: '2025년 상반기 기록 · 사용자 제공 자료',
        metrics: [
          ['90분당 득점', '0.26'],
          ['90분당 공격포인트', '0.39'],
        ],
        events: [],
        sources: [
          ['Opta Analyst 선수 기록', 'https://theanalyst.com/players/4304/yang-min-hyeok/career'],
        ],
      },
      {
        id: 'yang-2025-26-portsmouth-2025-partial',
        season: '2025-26 (2025년 말까지)',
        club: '포츠머스',
        competition: '잉글랜드 챔피언십',
        appearances: 15,
        starts: 9,
        minutes: 675,
        goals: 3,
        assists: 1,
        sourceNote: '2025년 말까지 집계 · 사용자 제공 자료',
        metrics: [
          ['90분당 득점', '0.40'],
          ['90분당 공격포인트', '0.53'],
        ],
        events: [
          ['2025-10-01', '왓포드', '1골 · 2-2 무승부'],
          ['2025-10-04', '미들즈브러', '1골 · 1-0 승리'],
          ['2025-10-18', '레스터 시티', '1도움 · 1-1 무승부'],
          ['2025-12-29 현지 (한국시간 12-30)', '찰턴 애슬레틱', '1골 · 2-1 승리'],
        ],
        sources: [
          ['FBref 2025-26 경기 기록', 'https://fbref.com/en/players/fe3db176/matchlogs/2025-2026/Yang-Min-hyeok-Match-Logs'],
          ['연합뉴스 찰턴전 보도', 'https://www.yna.co.kr/view/AKR20251230026800007'],
        ],
      },
      {
        id: 'yang-calendar-2025-league-total',
        season: '2025 (달력연도 합계)',
        club: 'QPR + 포츠머스',
        competition: '리그 합계 · 컵/친선 제외',
        appearances: 29,
        starts: 17,
        minutes: 1370,
        goals: 5,
        assists: 2,
        sourceNote: '서로 다른 시즌 구간의 사용자 제공 합산 · 검증 전',
        metrics: [
          ['90분당 득점', '0.33'],
          ['90분당 도움', '0.13'],
          ['90분당 공격포인트', '0.46'],
        ],
        events: [],
        sources: [
          ['Opta Analyst 선수 기록', 'https://theanalyst.com/players/4304/yang-min-hyeok/career'],
          ['FBref 2025-26 경기 기록', 'https://fbref.com/en/players/fe3db176/matchlogs/2025-2026/Yang-Min-hyeok-Match-Logs'],
        ],
      },
      {
        id: 'yang-2026-27-westerlo',
        season: '2026-27',
        club: 'KVC 베스테를로',
        competition: '벨기에 리그',
        appearances: 6,
        starts: 0,
        minutes: null,
        goals: 1,
        assists: 0,
        sourceNote: '사용자 제공 자료 · 출전 시간은 출처별 96~102분으로 차이, 검증 전',
      },
    ],
    scoutingReport: {
      role: '오른쪽 / 왼쪽 윙어',
      strengths: '사용자 제공 경기 메모에서 앤트워프전 역습 돌파 후 득점 사례가 언급됨.',
      development: '2026-27시즌 출전 표본이 적어 능력치와 경기 영향력 판단에 추가 관찰이 필요함.',
      fit: '측면에서 전환 공격을 수행하는 역할이 자료에 나타남. 상대 수비가 정돈된 상황의 기여도는 추가 자료 필요.',
      observedAt: '2026',
      sourceNote: '사용자 제공 자료 · 검증 전',
    },
  },
  'yoon-do-young-magdeburg-2026': {
    ratingSeason: '2026',
    ratingHistory: [{
      year: '2025',
      attack: 58,
      passing: 75,
      dribble: 36,
      defense: 65,
      vision: 60,
      estimated: true,
      method: 'K리그1 2025 원자료를 임시 점수로 환산; 체력 지표는 없어 2026 값을 유지',
    }],
    seasonRecords: [
      {
        id: 'yoon-2026-dordrecht',
        season: '2025-26',
        club: 'FC 도르드레흐트',
        competition: '네덜란드 2부 리그',
        appearances: 15,
        starts: null,
        minutes: 1098,
        goals: 1,
        assists: 3,
        sourceNote: '사용자 제공 자료 · 검증 전',
      },
      {
        id: 'yoon-2026-27-magdeburg-ii',
        season: '2026-27',
        club: '마그데부르크 II',
        competition: '지역 리그',
        appearances: 1,
        starts: null,
        minutes: null,
        goals: 1,
        assists: null,
        sourceNote: '사용자 제공 자료 · 검증 전',
      },
      {
        id: 'yoon-2025-daejeon-k1',
        season: '2025',
        club: '대전하나시티즌',
        competition: 'K리그1',
        appearances: 12,
        starts: 12,
        minutes: 592,
        goals: 0,
        assists: 1,
        sourceNote: '사용자 제공 자료 · 선발 12회/592분 수치 원자료 재확인 권장',
        metrics: [
          ['90분당 공격포인트', '0.15'],
          ['패스 성공률', '75%'],
          ['경기당 키패스', '0.4'],
          ['경기당 슈팅', '0.4'],
          ['경기당 태클', '1.0'],
          ['경기당 인터셉트', '0.4'],
          ['경기당 볼 회수', '2.3'],
          ['경기당 드리블 성공', '0.4'],
          ['드리블 성공률', '36%'],
          ['경기당 지상 경합 승리', '2.7'],
          ['지상 경합 승률', '38%'],
          ['경기당 소유권 상실', '8.2'],
        ],
        events: [
          ['2025-04-01', '울산 HD', '1도움 · 3-2 승리'],
        ],
        sources: [
          ['FBref 2025 경기 기록', 'https://fbref.com/en/players/446ae6a7/matchlogs/2025/Yoon-Do-young-Match-Logs'],
          ['Sofascore 선수 기록', 'https://www.sofascore.com/es-la/football/player/do-young-yun/1500752'],
        ],
      },
      {
        id: 'yoon-2025-26-excelsior-full-season',
        season: '2025-26 (시즌 전체)',
        club: '엑셀시오르',
        competition: '네덜란드 에레디비시',
        appearances: 6,
        starts: 0,
        minutes: 103,
        goals: 1,
        assists: 0,
        sourceNote: '시즌 전체 집계이며 2025년 달력연도 기록과 구분',
        metrics: [
          ['90분당 득점', '0.87'],
        ],
        events: [
          ['2025-08-24', 'FC 위트레흐트', '1골 · 1-4 패배 · 15분 출전'],
          ['2025-08-24 경기 세부', 'FC 위트레흐트', '슈팅 2 · 유효슈팅 1 · xG 0.8 · 태클 1 · 드리블 1회 시도/0회 성공'],
        ],
        sources: [
          ['FBref 2025-26 경기 기록', 'https://fbref.com/en/players/446ae6a7/matchlogs/2025-2026/Yoon-Doyong-Match-Logs'],
        ],
      },
      {
        id: 'yoon-2025-provisional-cross-league-total',
        season: '참고용 잠정 합계',
        club: '대전 + 엑셀시오르',
        competition: '혼합 리그 합계 · 달력연도 아님',
        appearances: 18,
        starts: 12,
        minutes: 695,
        goals: 1,
        assists: 1,
        sourceNote: '주의: 엑셀시오르 2025-26 시즌 전체 기록이 포함되어 2025년 달력연도 합계로 볼 수 없음',
        metrics: [
          ['90분당 득점', '0.13'],
          ['90분당 도움', '0.13'],
          ['90분당 공격포인트', '0.26'],
        ],
        events: [],
        sources: [
          ['FBref 윤도영 시즌별 기록', 'https://fbref.com/en/players/446ae6a7/Yoon-Doyong'],
          ['FBref 2025 경기 기록', 'https://fbref.com/en/players/446ae6a7/matchlogs/2025/Yoon-Do-young-Match-Logs'],
          ['FBref 2025-26 경기 기록', 'https://fbref.com/en/players/446ae6a7/matchlogs/2025-2026/Yoon-Doyong-Match-Logs'],
        ],
      },
    ],
    scoutingReport: {
      role: '오른발 기준 우측 윙어 / 공격형 미드필더',
      strengths: '제공된 스카우팅 요약에서 중앙 연계와 창의성이 장점으로 기술됨.',
      development: '수비 가담과 압박의 일관성이 발전 과제로 언급됨.',
      fit: '측면에서 중앙으로 들어오거나 중앙 연계에 참여하는 역할로 설명됨. 실제 전술 적합성은 영상과 추가 지표 확인 필요.',
      observedAt: '2026',
      sourceNote: '사용자 제공 자료 · 검증 전',
    },
  },
  'hwang-seo-woong-pohang-2026': {
    ratingSeason: '2026',
    ratingHistory: [
      {
        year: '2025',
        attack: 50,
        passing: 86,
        dribble: 25,
        defense: 57,
        vision: 55,
        estimated: true,
        method: 'K리그1 득점·도움 per90, Sofascore 패스·드리블 성공률, 경기당 수비 지표·키패스 환산. 10경기/173분 세부 표본이라 신뢰도 제한.',
      },
      {
        year: '2026',
        attack: 55,
        passing: 83,
        dribble: 58,
        defense: 69,
        physical: 71,
        vision: 62,
        estimated: true,
        method: '기록 기반 환산 추정: 공격포인트 per90, 패스·드리블 성공률, 경기당 수비 행동·기회 창출. 체력 71은 선발 비율(25/32)과 경기당 출전시간(1,868/32=58.4분을 90분 기준 정규화)의 평균인 출전량 대리지표이며 GPS 실측 점수가 아님.',
      },
    ],
    ratingNote: '25년 세부 지표는 Sofascore 10경기/173분 표본입니다. 체력 71은 2026 선발 비율·출전시간 기반 대리지표이지 실측 점수가 아닙니다. OVR은 점수가 있는 25·26 기록 환산치를 평균합니다.',
    dataStatus: '2025·2026 기록 기반 능력치 추정',
    seasonRecords: [
      {
        id: 'hwang-2025-k-league-1',
        season: '2025',
        club: '포항 스틸러스',
        competition: 'K리그1',
        appearances: 12,
        starts: 2,
        minutes: 187,
        goals: 0,
        assists: 0,
        sourceNote: 'FBref 최종 시즌 집계 · Sofascore 세부 지표는 별도 10경기/173분 표본 · 사용자 제공 자료 · 검증 전',
        metrics: [
          ['평균 출전 시간', '15.6분 (187/12)'],
          ['경고 / 퇴장', '1 / 0'],
          ['Sofascore 세부 지표 표본', '10경기 / 173분 · 최종 집계와 다름'],
          ['패스 성공률', '86%'],
          ['경기당 키패스', '0.2회'],
          ['드리블 성공 / 성공률', '0.1회 / 25%'],
          ['경기당 태클 / 인터셉트 / 볼 회수', '0.5 / 0.2 / 1.1회'],
          ['지상 / 공중 경합 승률', '35% / 57%'],
          ['경기당 볼 소유권 상실', '2.9회'],
          ['표본 주의', '출전 시간이 짧아 기술 지표는 확정 평가 근거로 보기 어려움'],
        ],
        sources: [
          ['FBref 2025 포항 기록', 'https://fbref.com/en/squads/82d18831/2025/Pohang-Steelers-Stats'],
          ['Sofascore 2025 표본', 'https://www.sofascore.com/football/player/seo-woong-hwang/1632975'],
          ['Flashscore 시즌별 기록', 'https://www.flashscore.co.kr/player/hwang-seo-woong/YcxhN1Ni/'],
        ],
      },
      {
        id: 'hwang-2025-acl2-kaya',
        season: '2025-26',
        club: '포항 스틸러스',
        competition: 'AFC 챔피언스리그2 · 조별리그',
        goals: 1,
        sourceNote: 'K리그1 기록과 분리 · 대회 출전 수/시간은 사용자 자료에 없어 미기재 · 검증 전',
        events: [
          ['2025-10-02', '카야 일로일로', '2-0 승리 · 후반 추가시간 헤딩골 · 프로 데뷔골'],
        ],
        sources: [
          ['SBS 카야전 보도', 'https://news.sbs.co.kr/news/endPage.do?news_id=N1008282265'],
          ['뉴스1 경기 보도', 'https://www.news1.kr/sports/soccer/5934159'],
        ],
      },
      {
        id: 'hwang-2026-k-league-1',
        season: '2026',
        club: '포항 스틸러스',
        competition: 'K리그1',
        appearances: 32,
        starts: 25,
        minutes: 1868,
        goals: 1,
        assists: 1,
        sourceNote: '사용자 제공 자료 · 2026-12-29 정리 · 출전 시간은 FotMob/FBref 집계 차이 · 검증 전',
        metrics: [
          ['출전 시간 (FotMob / FBref)', '1,868 / 1,857분'],
          ['FotMob 평균 평점', '6.71'],
          ['경고 / 퇴장', '0 / 0'],
          ['FBref 리그 출전 시간 (2025 → 2026)', '187분 → 1,857분 · 9.93배 (체력 향상 의미 아님)'],
          ['패스 성공 / 성공률', '532회 / 83.0%'],
          ['정확한 롱패스 / 성공률', '27회 / 60.0%'],
          ['기회 창출 / 기대도움 (xA)', '15회 / 1.31'],
          ['정확한 크로스 / 성공률', '5회 / 22.7%'],
          ['드리블 성공 / 성공률', '23회 / 57.5%'],
          ['상대 페널티박스 내 터치', '48회'],
          ['볼 뺏김 / 파울 획득', '17회 / 19회'],
          ['태클 / 인터셉트', '37회 / 17회'],
          ['볼 회수 / 수비적 행동', '94회 / 67회'],
          ['90분당 태클 / 인터셉트 / 볼 회수', '1.78 / 0.82 / 4.53회'],
          ['90분당 수비 행동 단순 합계', '7.13회 · 체력 점수가 아니며 항목 중복 가능'],
          ['공격 지역 볼 탈취', '12회'],
          ['슈팅 차단 / 걷어내기', '1회 / 12회'],
          ['ScoutingStats 드리블 횟수 백분위', '90백분위'],
          ['ScoutingStats 드리블 성공률 백분위', '84백분위'],
          ['ScoutingStats 볼 경합 승률 백분위', '81백분위'],
          ['2026년 9월 K리그 영플레이어상', '수상'],
          ['체력 추적 지표', '이동거리·HSR·스프린트·최고 속도·후반 유지율 미확보'],
          ['체력 대리지표', '71점 · 선발률 78.1과 경기당 출전시간 58.4분의 90분 환산 64.9 평균'],
          ['해석 주의', '출전량 대리지표이며 GPS 기반 체력 측정값이나 지구력 점수가 아님'],
          ['체력 점수 설계 예시', '90분당 거리 25% · HSR 30% · 스프린트 20% · 후반 유지 15% · 반복 스프린트 10%'],
          ['활동량 참고', '9월 리그 5경기 모두 출전 · 구단 보도상 활동량 및 수비 가담'],
        ],
        events: [
          ['2026-08-25', '제주', '1도움 · 77분 출전 · FotMob 평점 7.8'],
          ['2026-09-20', 'FC서울', '1골 · 90분 출전 · FotMob 평점 8.2 · 팀 2-1 승리'],
        ],
        sources: [
          ['FotMob 선수 기록', 'https://www.fotmob.com/players/1612389/hwang-seo-ung'],
          ['FBref 포항 2026 기록', 'https://fbref.com/en/squads/82d18831/2026/c55/Pohang-Steelers-Stats-K-League-1'],
          ['K리그 공식 기록', 'https://www.kleague.com'],
          ['K리그 데이터 포털', 'https://data.kleague.com'],
          ['K리그 API 경기별 선수 기록', 'https://api.kleague.com/docs/api_addon_match_playerRecord.jsp'],
          ['피지컬 데이터 지표 설명', 'https://kaisport.github.io/posts/week5-physical.html'],
          ['Transfermarkt 선수 프로필', 'https://www.transfermarkt.com/seo-woong-hwang/profil/spieler/875800'],
          ['ScoutingStats 선수 기록', 'https://scoutingstats.ai/player/seo-woong-hwang-37735451/'],
          ['영플레이어상 보도 (머니투데이)', 'https://www.mt.co.kr/sports/2026/10/07/2026100710241855261'],
          ['재계약 보도 (조선일보)', 'https://www.chosun.com/sports/football/2026/12/25/GZRDEMDGGJSWINZZG42TMMZVMM/'],
          ['경기력 분석 (오마이스타)', 'https://star.ohmynews.com/NWS_Web/OhmyStar/at_pg.aspx?CNTN_CD=A0003273409'],
        ],
      },
    ],
    scoutingReport: {
      role: '중앙 미드필더 (CM) · 공격형 미드필더 (AM) · 윙어',
      strengths: '사용자 제공 기록과 분석에서 드리블·볼 운반, 적극적인 수비 가담, 중앙과 측면을 오가는 전술적 유연성이 강점으로 제시됨.',
      development: '공격포인트 생산성, 결정적인 패스, 압박 상황의 볼 처리는 추가 관찰이 필요함. 표시한 체력 71은 선발률과 출전시간 기반 대리지표일 뿐이며, 이동거리·HSR·스프린트·최고 속도·후반 유지율 실측치가 없어 실제 체력 평가는 미정임.',
      fit: '다목적 미드필더 유형으로 평가됨. 기회 창출 15회와 xA 1.31은 참고 지표이며, 전진 패스의 질과 실제 전술 적합성은 경기 영상 및 추가 지표로 검증해야 함.',
      observedAt: '2026-12-29',
      sourceNote: '사용자 제공 자료 · 정성 평가이며 객관적 100점 능력치나 확정 순위가 아님 · 통계 검증 전',
    },
  },
}

const suppliedKimMinSu = {
  id: 'kim-min-su-rangers-2006',
  name: '김민수',
  photoUrl: `${import.meta.env.BASE_URL}players/kim-min-su.png`,
  club: 'Rangers FC',
  nation: '대한민국',
  position: 'AM / 윙어',
  age: 20,
  ratingSeason: '2026',
  attack: 78,
  passing: 82,
  dribble: 84,
  defense: 45,
  physical: 70,
  vision: 83,
  dataStatus: '사용자 제공 기록 기반 능력치 추정',
}

const suppliedProspects = [
  {
    id: 'yang-minhyeok-kvc-westernlo-2026',
    name: '양민혁',
    photoUrl: `${import.meta.env.BASE_URL}players/yang-min-hyeok.png`,
    club: 'KVC 베스테를로',
    nation: '대한민국',
    position: 'RW / LW',
    age: 20,
    ratingSeason: '2026',
    attack: 76,
    passing: 70,
    dribble: 82,
    defense: 48,
    physical: 68,
    vision: 72,
    dataStatus: '제공 기록 기반 능력치 추정',
  },
  {
    id: 'yoon-do-young-magdeburg-2026',
    name: '윤도영',
    photoUrl: `${import.meta.env.BASE_URL}players/yoon-do-young.png`,
    club: '1. FC 마그데부르크',
    nation: '대한민국',
    position: 'RW / AM',
    age: 20,
    ratingSeason: '2026',
    attack: 73,
    passing: 76,
    dribble: 84,
    defense: 52,
    physical: 74,
    vision: 78,
    dataStatus: '제공 기록 기반 능력치 추정',
  },
]

const suppliedHwangSeoWoong = {
  id: 'hwang-seo-woong-pohang-2026',
  name: '황서웅',
  photoUrl: `${import.meta.env.BASE_URL}players/hwang-seo-woong.png`,
  club: '포항 스틸러스',
  nation: '대한민국',
  position: 'CM / AM / 윙어',
  age: 21,
  ratingSeason: '2026',
  attack: 55,
  passing: 83,
  dribble: 58,
  defense: 69,
  physical: 71,
  vision: 62,
  birthDate: '2005-01-22',
  shirtNumber: 70,
  height: 177,
  profileDetails: '생년월일 2005-01-22 · 177cm · 등번호 70 · 2024년 프로 입단 · 포항 U-12 / U-15 / U-18 출신 · 2026-12-25 재계약 발표',
}

function RadarChart({ left, right }) {
  const size = 320
  const center = size / 2
  const radius = 112
  const [animatedValues, setAnimatedValues] = useState({ left: {}, right: {} })

  useEffect(() => {
    const startedAt = performance.now()
    const duration = 520

    const animate = (now) => {
      const progress = Math.min((now - startedAt) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const next = { left: {}, right: {} }

      ;['left', 'right'].forEach((side) => {
        const player = side === 'left' ? left : right
        STAT_KEYS.forEach(([key]) => {
          const value = Number(player?.[key])
          next[side][key] = player?.[key] != null && Number.isFinite(value) ? value * eased : null
        })
      })

      setAnimatedValues(next)
      if (progress < 1) frameId = requestAnimationFrame(animate)
    }

    let frameId = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frameId)
  }, [left, right])

  const points = (side) => STAT_KEYS.flatMap(([key], index) => {
    const value = animatedValues[side][key]
    if (value == null) return []
    const angle = -Math.PI / 2 + (Math.PI * 2 * index) / STAT_KEYS.length
    const distance = radius * value / 100
    return [`${center + Math.cos(angle) * distance},${center + Math.sin(angle) * distance}`]
  }).join(' ')

  return (
    <svg className="radar" viewBox={`0 0 ${size} ${size}`} aria-label="선수 능력치 레이더 차트">
      {[25, 50, 75, 100].map((level) => (
        <polygon
          key={level}
          points={STAT_KEYS.map(([,], index) => {
            const angle = -Math.PI / 2 + (Math.PI * 2 * index) / STAT_KEYS.length
            const distance = radius * level / 100
            return `${center + Math.cos(angle) * distance},${center + Math.sin(angle) * distance}`
          }).join(' ')}
          className="radar-grid"
        />
      ))}
      {STAT_KEYS.map(([key], index) => {
        const angle = -Math.PI / 2 + (Math.PI * 2 * index) / STAT_KEYS.length
        const x = center + Math.cos(angle) * (radius + 26)
        const y = center + Math.sin(angle) * (radius + 26)
        return (
          <text key={key} x={x} y={y} textAnchor="middle" dominantBaseline="middle" className="radar-label">
            {STAT_KEYS[index][1]}
          </text>
        )
      })}
      {left && <polygon points={points('left')} className="radar-area left" />}
      {right && <polygon points={points('right')} className="radar-area right" />}
    </svg>
  )
}

function StatRow({ label, left, right }) {
  return (
    <div className="stat-row">
      <div className="stat-value left">{left ?? '—'}</div>
      <div className="stat-center">
        <span>{label}</span>
        <div className="dual-bar">
          <div className="bar-left" style={{ width: `${left ?? 0}%` }} />
          <div className="bar-right" style={{ width: `${right ?? 0}%` }} />
        </div>
      </div>
      <div className="stat-value right">{right ?? '—'}</div>
    </div>
  )
}

function playerMatchesRole(player, role) {
  const position = (player.position || '').toLowerCase()
  if (role === 'wing') return /rw|lw|wing|윙어|측면/.test(position)
  if (role === 'attacking-midfield') return /am|공격형 미드필더/.test(position)
  return true
}

function ActivityTrack({ left, right }) {
  const [running, setRunning] = useState(true)
  const [progress, setProgress] = useState(0)
  const [speed, setSpeed] = useState(1)
  const progressRef = useRef(0)

  const routes = useMemo(() => [left, right].map((player, playerIndex) => {
    if (!player) return null
    const position = String(player.position || '').toLowerCase()
    const name = String(player.name || '?')
    const isCentral = /cm|dm|중앙/.test(position)
    const isWide = /rw|lw|wing|윙어|측면/.test(position)
    const isAttackingMid = /am|공격형/.test(position)
    const isForward = /st|striker|cf|fw|공격수/.test(position)
    const baseX = isCentral ? 0.52 : isAttackingMid ? 0.64 : isWide ? 0.72 : isForward ? 0.8 : 0.38
    const baseY = position.includes('rw') ? 0.34 : position.includes('lw') ? 0.66 : 0.5
    const seed = [...String(player.id ?? player.name ?? playerIndex)]
      .reduce((sum, character) => sum + character.charCodeAt(0), 0)
    const phase = (seed % 360) * Math.PI / 180
    const phaseTwo = phase + 1.7 + playerIndex * 0.8
    const attack = Number(player.attack) || 50
    const dribble = Number(player.dribble) || 50
    const defense = Number(player.defense) || 50
    const vision = Number(player.vision) || 50
    const physical = Number(player.physical) || 50
    const movementScale = 0.7 + physical / 100 * 0.5
    const xRange = (0.07 + (attack + dribble) / 200 * 0.06) * movementScale
    const yRange = (0.09 + (defense + vision) / 200 * 0.05) * movementScale
    const points = Array.from({ length: 181 }, (_, index) => {
      const minute = index * 0.5
      const x = baseX
        + Math.sin(minute * 0.25 + phase) * xRange
        + Math.sin(minute * 0.071 + phaseTwo) * xRange * 0.45
      const y = baseY
        + Math.sin(minute * 0.17 + phaseTwo) * yRange
        + Math.sin(minute * 0.053 + phase) * yRange * 0.4
      return [
        24 + Math.max(0.04, Math.min(x, 0.96)) * 672,
        22 + Math.max(0.04, Math.min(y, 0.96)) * 416,
      ]
    })
    return { player, name, className: playerIndex === 0 ? 'track-left' : 'track-right', points }
  }).filter(Boolean), [left, right])

  useEffect(() => {
    if (!running) return undefined

    let frameId
    let previous = performance.now()
    const animate = (now) => {
      const elapsed = Math.min(now - previous, 80)
      previous = now
      const nextProgress = Math.min(1, progressRef.current + elapsed / 90000 * speed)
      progressRef.current = nextProgress
      setProgress(nextProgress)
      if (nextProgress >= 1) {
        setRunning(false)
        return
      }
      frameId = requestAnimationFrame(animate)
    }
    frameId = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frameId)
  }, [running, speed])

  return (
    <section className="tracking-panel">
      <div className="tracking-heading">
        <div>
          <h3>90분 이동 경로 시뮬레이션</h3>
          <span>통계 기반 가상 경로 · 실측 GPS/광학 트래킹이 아닙니다.</span>
        </div>
        <div className="tracking-controls">
          <label>
            속도
            <select value={speed} onChange={(event) => setSpeed(Number(event.target.value))}>
              <option value="0.5">0.5×</option>
              <option value="1">1×</option>
              <option value="2">2×</option>
            </select>
          </label>
          <button type="button" className="secondary-button" onClick={() => {
            progressRef.current = 0
            setProgress(0)
            setRunning(true)
          }}>처음부터</button>
          <button type="button" className="primary-button" onClick={() => {
            if (progress >= 1) {
              progressRef.current = 0
              setProgress(0)
              setRunning(true)
              return
            }
            setRunning((current) => !current)
          }}>
            {running ? '일시정지' : '재생'}
          </button>
        </div>
      </div>

      <div className="pitch-wrap">
        <svg className="pitch" viewBox="0 0 720 460" aria-label="통계 기반 90분 가상 이동 경로">
          <rect className="pitch-base" x="0" y="0" width="720" height="460" rx="8" />
          <rect className="pitch-outside" x="24" y="22" width="672" height="416" />
          <line className="pitch-line" x1="360" y1="22" x2="360" y2="438" />
          <circle className="pitch-line" cx="360" cy="230" r="62" />
          <circle className="pitch-center" cx="360" cy="230" r="4" />
          <rect className="pitch-line" x="24" y="138" width="126" height="184" />
          <rect className="pitch-line" x="570" y="138" width="126" height="184" />
          <rect className="pitch-line" x="24" y="184" width="54" height="92" />
          <rect className="pitch-line" x="642" y="184" width="54" height="92" />
          <circle className="pitch-line" cx="150" cy="230" r="44" />
          <circle className="pitch-line" cx="570" cy="230" r="44" />
          {routes.map(({ player, name, className, points }) => {
            const scaled = progress * (points.length - 1)
            const index = Math.floor(scaled)
            const amount = scaled - index
            const current = index < points.length - 1
              ? [
                points[index][0] + (points[index + 1][0] - points[index][0]) * amount,
                points[index][1] + (points[index + 1][1] - points[index][1]) * amount,
              ]
              : points[points.length - 1]
            const visiblePoints = points.slice(0, index + 1)
            if (progress > 0 && index < points.length - 1) visiblePoints.push(current)
            const path = visiblePoints
              .map(([x, y], pointIndex) => `${pointIndex === 0 ? 'M' : 'L'} ${x} ${y}`)
              .join(' ')
            return (
              <g key={player.id}>
                {path && <path className={`track-path ${className}`} d={path} />}
                <circle className={`track-pulse ${className}`} cx={current[0]} cy={current[1]} r="22" />
                <g className={`track-marker ${className}`} transform={`translate(${current[0]} ${current[1]})`}>
                  <circle r="18" />
                  <text textAnchor="middle" dominantBaseline="middle">{name.slice(0, 1)}</text>
                </g>
              </g>
            )
          })}
        </svg>
        <div className="tracking-legend">
          {left && <span><i className="dot left-dot" />{left.name}</span>}
          {right && <span><i className="dot right-dot" />{right.name}</span>}
          <small>{Math.min(90, Math.floor(progress * 90))}′ / 90′ · 공격 방향 좌→우 정규화</small>
        </div>
        <input
          className="tracking-timeline"
          type="range"
          min="0"
          max="1"
          step="0.001"
          value={progress}
          aria-label="시뮬레이션 경기 시간"
          onChange={(event) => {
            const nextProgress = Number(event.target.value)
            progressRef.current = nextProgress
            setProgress(nextProgress)
            if (nextProgress >= 1) setRunning(false)
          }}
        />
      </div>
      <p className="tracking-note">포지션과 2026 능력치로 구역·이동 폭을 구성한 가상 경로입니다. 90분 풀타임 가정이며, 같은 경기의 실제 기록이나 선수의 정확한 위치를 뜻하지 않습니다.</p>
    </section>
  )
}

function getRatingSnapshot(player, year) {
  return (player.ratingHistory || []).find((item) => String(item.year) === String(year))
}

function getDisplayedRating(player, key, year) {
  const snapshot = getRatingSnapshot(player, year)
  if (snapshot?.[key] != null) return { score: snapshot[key], fallback: false }
  if (String(year) !== '2026') {
    const baseline = getRatingSnapshot(player, '2026')
    if (baseline?.[key] != null) return { score: baseline[key], fallback: true }
  }
  return { score: null, fallback: false }
}

function getCombinedOverallScore(player) {
  const categoryScores = STAT_KEYS.map(([key]) => {
    const score2025 = getRatingSnapshot(player, '2025')?.[key]
    const score2026 = getRatingSnapshot(player, '2026')?.[key]
    const available = [score2025, score2026].filter((score) => score != null && Number.isFinite(Number(score)))
    return available.length ? available.reduce((sum, score) => sum + Number(score), 0) / available.length : null
  }).filter((score) => score != null)
  return categoryScores.length
    ? Math.round(categoryScores.reduce((sum, score) => sum + score, 0) / categoryScores.length)
    : null
}

function App() {
  const [players, setPlayers] = useState(() => {
    try {
      const stored = JSON.parse(localStorage.getItem('football-player-analysis') || '[]')
      let next = stored

      if (localStorage.getItem('kim-min-su-supplied-v1') !== 'registered') {
        localStorage.setItem('kim-min-su-supplied-v1', 'registered')
        next = [suppliedKimMinSu, ...next]
      }
      if (localStorage.getItem('yang-yoon-supplied-v1') !== 'registered') {
        localStorage.setItem('yang-yoon-supplied-v1', 'registered')
        next = [...suppliedProspects, ...next]
      }
      if (localStorage.getItem('hwang-seo-woong-supplied-v1') !== 'registered') {
        localStorage.setItem('hwang-seo-woong-supplied-v1', 'registered')
        next = [suppliedHwangSeoWoong, ...next]
      }

      const suppliedPhotos = {
        'kim-min-su-rangers-2006': `${import.meta.env.BASE_URL}players/kim-min-su.png`,
        'yang-minhyeok-kvc-westernlo-2026': `${import.meta.env.BASE_URL}players/yang-min-hyeok.png`,
        'yoon-do-young-magdeburg-2026': `${import.meta.env.BASE_URL}players/yoon-do-young.png`,
        'hwang-seo-woong-pohang-2026': `${import.meta.env.BASE_URL}players/hwang-seo-woong.png`,
      }

      return next.map((player) => {
        const supplied = SUPPLIED_PLAYER_ANALYSIS[player.id]
        const existingRecords = player.seasonRecords || []
        const existingRecordIds = new Set(existingRecords.map((record) => record.id))
        const existingRatings = player.ratingHistory || []
        const existingRatingYears = new Set(existingRatings.map((item) => String(item.year)))
        const hasSuppliedRatings = STAT_KEYS.some(([key]) =>
          player[key] != null && player[key] !== '' && Number.isFinite(Number(player[key])),
        )
        const hasSuppliedRatingForSeason = supplied?.ratingSeason != null && supplied.ratingHistory?.some((item) =>
          String(item.year) === String(supplied.ratingSeason),
        )
        const suppliedCurrentRating = supplied?.ratingHistory?.find((item) =>
          String(item.year) === String(supplied.ratingSeason || '2026'),
        )
        const suppliedRatingDefaults = suppliedCurrentRating
          ? Object.fromEntries(STAT_KEYS
            .filter(([key]) => player[key] == null && suppliedCurrentRating[key] != null)
            .map(([key]) => [key, suppliedCurrentRating[key]]))
          : {}
        const defaultRatings = supplied ? [
          ...(supplied.ratingHistory || []),
          ...(supplied.ratingSeason && hasSuppliedRatings && !hasSuppliedRatingForSeason ? [{
            year: supplied.ratingSeason,
            ...Object.fromEntries(STAT_KEYS.map(([key]) => [key, Number(player[key]) || 0])),
            estimated: true,
            method: '사용자 제공 자료 기반 2026 능력치 추정',
          }] : []),
        ] : []
        return {
          ...player,
          ...suppliedRatingDefaults,
          ...(suppliedPhotos[player.id] ? { photoUrl: suppliedPhotos[player.id] } : {}),
          ...(supplied ? {
            ratingSeason: player.ratingSeason || supplied.ratingSeason,
            dataStatus: player.dataStatus || supplied.dataStatus,
            ratingNote: player.ratingNote || supplied.ratingNote,
            seasonRecords: [
              ...existingRecords,
              ...supplied.seasonRecords.filter((record) => !existingRecordIds.has(record.id)),
            ],
            scoutingReport: player.scoutingReport || supplied.scoutingReport,
            ratingHistory: [
              ...existingRatings,
              ...defaultRatings.filter((item) => !existingRatingYears.has(String(item.year))),
            ],
          } : {}),
        }
      }).filter((player, index, all) =>
        all.findIndex((item) => item.id === player.id) === index,
      )
    } catch {
      return []
    }
  })
  const [selected, setSelected] = useState([])
  const [query, setQuery] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [detailTab, setDetailTab] = useState('seasons')
  const [showSeasonForm, setShowSeasonForm] = useState(false)
  const [seasonDraft, setSeasonDraft] = useState(emptySeasonDraft)
  const [editingReportId, setEditingReportId] = useState(null)
  const [reportDraft, setReportDraft] = useState({})
  const [cohortAge, setCohortAge] = useState('all')
  const [cohortPosition, setCohortPosition] = useState('all')
  const [cohortYear, setCohortYear] = useState('2026')

  useEffect(() => {
    localStorage.setItem('football-player-analysis', JSON.stringify(players))
  }, [players])

  const filtered = useMemo(() => {
    const value = query.trim().toLowerCase()
    if (!value) return players
    return players.filter((player) =>
      [player.name, player.club, player.nation, player.position].some((field) =>
        field?.toLowerCase().includes(value),
      ),
    )
  }, [players, query])

  const left = selected[0] ? players.find((player) => player.id === selected[0]) : null
  const right = selected[1] ? players.find((player) => player.id === selected[1]) : null
  const seasonRows = players.flatMap((player) =>
    (player.seasonRecords || []).map((record) => ({ ...record, player })),
  ).sort((a, b) => b.season.localeCompare(a.season) || a.player.name.localeCompare(b.player.name))
  const ageOptions = [...new Set(players
    .filter((player) => player.age !== '' && player.age != null)
    .map((player) => Number(player.age))
    .filter(Number.isFinite))]
    .sort((a, b) => a - b)
  const ratingYearOptions = [...new Set(players.flatMap((player) =>
    (player.ratingHistory || []).map((item) => String(item.year)),
  ))].sort((a, b) => b.localeCompare(a))
  const cohortPlayers = players.filter((player) =>
    (cohortAge === 'all' || Number(player.age) === Number(cohortAge)) &&
    playerMatchesRole(player, cohortPosition),
  )

  const togglePlayer = (id) => {
    setSelected((current) => {
      if (current.includes(id)) return current.filter((item) => item !== id)
      if (current.length === 2) return [current[1], id]
      return [...current, id]
    })
  }

  const updateForm = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const submitPlayer = (event) => {
    event.preventDefault()
    if (!form.name.trim()) return
    const player = {
      ...form,
      id: crypto.randomUUID(),
      name: form.name.trim(),
      club: form.club.trim(),
      nation: form.nation.trim(),
      position: form.position.trim(),
      age: form.age ? Number(form.age) : '',
      photoUrl: form.photoUrl.trim(),
      ratingSeason: '2026',
      ratingHistory: [{
        year: '2026',
        ...Object.fromEntries(STAT_KEYS.map(([key]) => [key, Math.min(100, Math.max(0, Number(form[key]) || 0))])),
        estimated: true,
        method: '사용자 입력 능력치',
      }],
    }
    STAT_KEYS.forEach(([key]) => {
      player[key] = Math.min(100, Math.max(0, Number(player[key]) || 0))
    })
    setPlayers((current) => [player, ...current])
    setForm(emptyForm)
    setShowForm(false)
  }

  const deletePlayer = (id) => {
    setPlayers((current) => current.filter((player) => player.id !== id))
    setSelected((current) => current.filter((item) => item !== id))
  }

  const updateSeasonDraft = (event) => {
    const { name, value } = event.target
    setSeasonDraft((current) => ({ ...current, [name]: value }))
  }

  const submitSeasonRecord = (event) => {
    event.preventDefault()
    if (!seasonDraft.playerId || !seasonDraft.season.trim() || !seasonDraft.competition.trim()) return
    const record = {
      id: crypto.randomUUID(),
      season: seasonDraft.season.trim(),
      club: seasonDraft.club.trim(),
      competition: seasonDraft.competition.trim(),
      sourceNote: seasonDraft.sourceNote.trim() || '사용자 직접 입력',
    }
    ;['appearances', 'starts', 'minutes', 'goals', 'assists'].forEach((key) => {
      record[key] = seasonDraft[key] === '' ? null : Number(seasonDraft[key])
    })
    const ratings = Object.fromEntries(STAT_KEYS
      .filter(([key]) => seasonDraft[key] !== '')
      .map(([key]) => [key, Math.min(100, Math.max(0, Number(seasonDraft[key]) || 0))]))
    const ratingYear = seasonDraft.ratingYear.trim() || (Object.keys(ratings).length ? seasonDraft.season.trim() : '')
    if (ratingYear && Object.keys(ratings).length) {
      record.ratingYear = ratingYear
      setPlayers((current) => current.map((player) => {
        if (player.id !== seasonDraft.playerId) return player
        const ratingHistory = [...(player.ratingHistory || [])]
        const index = ratingHistory.findIndex((item) => String(item.year) === ratingYear)
        if (index >= 0) ratingHistory[index] = { ...ratingHistory[index], ...ratings }
        else ratingHistory.push({
          year: ratingYear,
          ...ratings,
          estimated: true,
          method: '사용자 제공 시즌 능력치 입력',
        })
        return {
          ...player,
          seasonRecords: [...(player.seasonRecords || []), record],
          ratingHistory,
        }
      }))
    } else {
      setPlayers((current) => current.map((player) => player.id === seasonDraft.playerId
        ? { ...player, seasonRecords: [...(player.seasonRecords || []), record] }
        : player,
      ))
    }
    setSeasonDraft(emptySeasonDraft)
    setShowSeasonForm(false)
  }

  const openReportEditor = (player) => {
    setEditingReportId(player.id)
    setReportDraft({
      role: player.scoutingReport?.role || '',
      strengths: player.scoutingReport?.strengths || '',
      development: player.scoutingReport?.development || '',
      fit: player.scoutingReport?.fit || '',
      observedAt: player.scoutingReport?.observedAt || '',
      sourceNote: player.scoutingReport?.sourceNote || '',
    })
  }

  const updateReportDraft = (event) => {
    const { name, value } = event.target
    setReportDraft((current) => ({ ...current, [name]: value }))
  }

  const submitScoutingReport = (event) => {
    event.preventDefault()
    setPlayers((current) => current.map((player) => player.id === editingReportId
      ? {
        ...player,
        scoutingReport: {
          ...reportDraft,
          sourceNote: reportDraft.sourceNote.trim() || '사용자 직접 기록',
        },
      }
      : player,
    ))
    setEditingReportId(null)
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark">FA</div>
          <div>
            <strong>Next Eleven</strong>
            <span>KOREAN YOUTH SCOUTING</span>
          </div>
        </div>
        <button className="primary-button" onClick={() => setShowForm(true)}>
          <span>＋</span> 선수 등록
        </button>
      </header>

      <section className="workspace">
        <aside className="sidebar">
          <div className="sidebar-heading">
            <div>
              <span className="eyebrow">PROSPECT DATABASE</span>
              <h2>대한민국 유망주</h2>
            </div>
            <span className="count-badge">{players.length}</span>
          </div>
          <label className="search-box">
            <span aria-hidden="true">⌕</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="이름, 구단, 포지션 검색"
            />
          </label>

          <div className="player-list">
            {filtered.length === 0 ? (
              <div className="empty-list">
                <div className="empty-icon">＋</div>
                <strong>등록된 선수 없음</strong>
                <p>선수 등록으로 분석 데이터를 추가하세요.</p>
              </div>
            ) : (
              filtered.map((player) => (
                <article key={player.id} className={`player-row ${selected.includes(player.id) ? 'selected' : ''}`}>
                  <button className="select-player" onClick={() => togglePlayer(player.id)}>
                    <div className="player-avatar">
                      {player.photoUrl
                        ? <img src={player.photoUrl} alt={player.name} referrerPolicy="no-referrer" />
                        : player.name.slice(0, 1)}
                    </div>
                    <div className="player-info">
                      <strong>{player.name}</strong>
                      <span>{[player.position, player.club].filter(Boolean).join(' · ') || '정보 없음'}</span>
                      {player.dataStatus && <small className="estimate-label">추정치</small>}
                    </div>
                    <span className="selection-check">{selected.includes(player.id) ? '✓' : '+'}</span>
                  </button>
                  <button className="delete-player" onClick={() => deletePlayer(player.id)} aria-label={`${player.name} 삭제`}>
                    ×
                  </button>
                </article>
              ))
            )}
          </div>
        </aside>

        <section className="analysis">
          <div className="analysis-heading">
            <div>
              <span className="eyebrow">KOREAN YOUTH SCOUTING</span>
              <h1>유망주 비교 분석</h1>
            </div>
            {selected.length > 0 && (
              <button className="clear-button" onClick={() => setSelected([])}>선택 초기화</button>
            )}
          </div>

          <div className="comparison-players">
            {[left, right].map((player, index) => (
              <div className={`comparison-card ${index === 0 ? 'card-left' : 'card-right'}`} key={index}>
                {player ? (
                  <>
                    <div className="comparison-avatar">
                      {player.photoUrl
                        ? <img src={player.photoUrl} alt={player.name} referrerPolicy="no-referrer" />
                        : player.name.slice(0, 1)}
                    </div>
                    <div>
                      <strong>{player.name}</strong>
                      <span>{[player.position, player.age && `${player.age}세`, player.club].filter(Boolean).join(' · ')}</span>
                    </div>
                    <div className="player-overall-score">
                      <small>25·26 OVR</small>
                      <strong>{getCombinedOverallScore(player) ?? '—'}</strong>
                    </div>
                    <span className="nation">{player.nation || '—'}</span>
                  </>
                ) : (
                  <>
                    <div className="comparison-avatar empty-avatar">{index + 1}</div>
                    <div>
                      <strong>선수 선택</strong>
                      <span>목록에서 선수 선택</span>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>

          {left || right ? (
            <>
              <div className="analysis-grid">
                <div className="radar-panel">
                  <h3>능력치 분포</h3>
                  <RadarChart left={left} right={right} />
                  <div className="chart-legend">
                    {left && <span><i className="dot left-dot" />{left.name}</span>}
                    {right && <span><i className="dot right-dot" />{right.name}</span>}
                  </div>
                </div>
                <div className="stats-panel">
                  <h3>스탯 비교 <span className="stat-season-label">2026 시즌 추정치</span></h3>
                  {STAT_KEYS.map(([key, label]) => (
                    <StatRow key={key} label={label} left={left?.[key]} right={right?.[key]} />
                  ))}
                  {(left?.ratingNote || right?.ratingNote) && (
                    <p className="stat-rating-note">
                      {[left, right]
                        .filter((player) => player?.ratingNote)
                        .map((player) => `${player.name}: ${player.ratingNote}`)
                        .join(' ')}
                    </p>
                  )}
                </div>
              </div>
              <ActivityTrack
                key={`${left?.id || 'empty'}-${right?.id || 'empty'}`}
                left={left}
                right={right}
              />
            </>
          ) : (
            <div className="empty-analysis">
              <div className="empty-radar">
                <RadarChart left={null} right={null} />
              </div>
              <strong>비교할 선수 두 명을 선택하세요</strong>
              <p>왼쪽 선수 목록에서 선수 카드를 선택하면 분석 차트가 표시됩니다.</p>
            </div>
          )}

          <section className="scouting-workbench">
            <div className="workbench-heading">
              <div>
                <span className="eyebrow">PLAYER DEVELOPMENT</span>
                <h2>시즌 분석 센터</h2>
              </div>
              <span className="workbench-note">평가와 기록은 사용자 제공 자료 기준 · 검증 여부 별도 확인</span>
            </div>
            <div className="detail-tabs" role="tablist" aria-label="선수 상세 분석">
              <button className={detailTab === 'seasons' ? 'active' : ''} onClick={() => setDetailTab('seasons')} role="tab" aria-selected={detailTab === 'seasons'}>
                시즌별 기록 <span>{seasonRows.length}</span>
              </button>
              <button className={detailTab === 'cohort' ? 'active' : ''} onClick={() => setDetailTab('cohort')} role="tab" aria-selected={detailTab === 'cohort'}>
                포지션·연령 비교
              </button>
              <button className={detailTab === 'reports' ? 'active' : ''} onClick={() => setDetailTab('reports')} role="tab" aria-selected={detailTab === 'reports'}>
                스카우팅 리포트
              </button>
            </div>

            {detailTab === 'seasons' && (
              <div className="workbench-panel">
                <div className="panel-toolbar">
                  <div>
                    <h3>선수별 시즌 / 대회 기록</h3>
                    <p>기록은 시즌 단위로 누적됩니다. 기존 시즌 스탯은 덮어쓰지 않습니다.</p>
                  </div>
                  <button className="secondary-button" onClick={() => {
                    setSeasonDraft({ ...emptySeasonDraft, playerId: left?.id || players[0]?.id || '' })
                    setShowSeasonForm(true)
                  }}>＋ 기록 추가</button>
                </div>
                {seasonRows.length ? (
                  <div className="table-scroll">
                    <table className="season-table">
                      <thead>
                        <tr>
                          <th>선수</th><th>시즌</th><th>구단 / 대회</th>
                          <th>경기</th><th>선발</th><th>분</th><th>골</th><th>도움</th><th>자료 상태</th>
                        </tr>
                      </thead>
                      <tbody>
                        {seasonRows.map(({ player, ...record }) => (
                          <tr key={record.id}>
                            <td className="season-player">{player.name}</td>
                            <td className="season-year">{record.season}</td>
                            <td><strong>{record.club || player.club}</strong><small>{record.competition}</small></td>
                            <td>{record.appearances ?? '—'}</td>
                            <td>{record.starts ?? '—'}</td>
                            <td>{record.minutes?.toLocaleString('ko-KR') ?? '—'}</td>
                            <td>{record.goals ?? '—'}</td>
                            <td>{record.assists ?? '—'}</td>
                            <td className="record-evidence">
                              <small className="source-note">{record.sourceNote || '출처 미입력'}</small>
                              {(record.metrics?.length || record.events?.length || record.sources?.length) ? (
                                <details className="record-details">
                                  <summary>세부 기록 · 출처</summary>
                                  {record.metrics?.length > 0 && (
                                    <div className="record-metrics">
                                      {record.metrics.map(([label, value]) => <span key={label}>{label}<b>{value}</b></span>)}
                                    </div>
                                  )}
                                  {record.events?.length > 0 && (
                                    <div className="record-events">
                                      <strong>경기 메모</strong>
                                      {record.events.map(([date, opponent, note]) => (
                                        <p key={`${date}-${opponent}`}><b>{date}</b> {opponent} · {note}</p>
                                      ))}
                                    </div>
                                  )}
                                  {record.sources?.length > 0 && (
                                    <div className="record-sources">
                                      <strong>참고 출처</strong>
                                      {record.sources.map(([label, url]) => (
                                        <a key={url} href={url} target="_blank" rel="noreferrer">{label}</a>
                                      ))}
                                    </div>
                                  )}
                                </details>
                              ) : null}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="workbench-empty">등록된 시즌 기록이 없습니다. 경기 기록을 추가해 주세요.</div>
                )}
              </div>
            )}

            {detailTab === 'cohort' && (
              <div className="workbench-panel">
                <div className="panel-toolbar cohort-toolbar">
                  <div>
                    <h3>동일 연령·포지션 그룹 비교</h3>
                    <p>연도별 추정 능력치 비교이며, 전체 선수 모집단 백분위가 아닙니다.</p>
                  </div>
                  <div className="cohort-filters">
                    <label>능력치 기준 연도
                      <select value={cohortYear} onChange={(event) => setCohortYear(event.target.value)}>
                        {ratingYearOptions.map((year) => <option key={year} value={year}>{year}</option>)}
                      </select>
                    </label>
                    <label>연령
                      <select value={cohortAge} onChange={(event) => setCohortAge(event.target.value)}>
                        <option value="all">전체</option>
                        {ageOptions.map((age) => <option key={age} value={age}>{age}세</option>)}
                      </select>
                    </label>
                    <label>포지션 그룹
                      <select value={cohortPosition} onChange={(event) => setCohortPosition(event.target.value)}>
                        <option value="all">전체 포지션</option>
                        <option value="wing">측면 공격수</option>
                        <option value="attacking-midfield">공격형 미드필더</option>
                      </select>
                    </label>
                  </div>
                </div>
                <div className="table-scroll">
                  <table className="cohort-table">
                    <thead>
                      <tr>
                        <th>선수</th><th>25·26 통합 OVR</th><th>나이</th><th>포지션</th>
                        {STAT_KEYS.map(([, label]) => <th key={label}>{label}</th>)}
                      </tr>
                    </thead>
                    <tbody>
                      {cohortPlayers.map((player) => (
                        <tr key={player.id}>
                          <td className="season-player">{player.name}<small>{player.club}</small></td>
                          <td><span className="cohort-overall">{getCombinedOverallScore(player) ?? '—'}</span></td>
                          <td>{player.age ? `${player.age}세` : '—'}</td>
                          <td>{player.position || '—'}</td>
                          {STAT_KEYS.map(([key]) => {
                            const { score, fallback } = getDisplayedRating(player, key, cohortYear)
                            return (
                              <td key={key}>
                                <span className="cohort-score">
                                  {score ?? '—'}
                                  {fallback && <small className="fallback-year">26 only</small>}
                                </span>
                                <span className="cohort-meter"><i style={{ width: `${Math.min(100, Number(score) || 0)}%` }} /></span>
                              </td>
                            )
                          })}
                        </tr>
                      ))}
                      {cohortPlayers.length === 0 && (
                        <tr><td className="cohort-no-results" colSpan={STAT_KEYS.length + 4}>선택한 조건에 해당하는 선수가 없습니다.</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
                <div className="cohort-footnote">
                  임시 환산식: 공격=50+50×min((골+도움) per90, 1), 패스·드리블=제공된 성공률, 수비=50+4×(경기당 태클+인터셉트+볼 회수), 시야=50+25×경기당 키패스/기회 창출. 근거 없는 항목은 미평가로 제외합니다. 통합 OVR은 항목별 2025·2026 평균 후 평가 가능한 항목끼리 평균한 잠정 추정치이며, 표본 크기·리그 수준은 보정하지 않습니다.
                </div>
              </div>
            )}

            {detailTab === 'reports' && (
              <div className="report-grid">
                {players.map((player) => {
                  const report = player.scoutingReport || {}
                  return (
                    <article className="report-card" key={player.id}>
                      <div className="report-card-heading">
                        <div className="report-player">
                          <div className="report-avatar">
                            {player.photoUrl ? <img src={player.photoUrl} alt="" /> : player.name.slice(0, 1)}
                          </div>
                          <div><strong>{player.name}</strong><span>{player.position} · {player.age || '나이 미입력'}</span></div>
                        </div>
                        <button className="report-edit" onClick={() => openReportEditor(player)}>편집</button>
                      </div>
                      <div className="report-role">{report.role || '플레이 역할 미기록'}</div>
                      {player.profileDetails && (
                        <div className="report-field"><span>선수 정보</span><p>{player.profileDetails}</p></div>
                      )}
                      <div className="report-field"><span>강점</span><p>{report.strengths || '관찰 내용 미입력'}</p></div>
                      <div className="report-field"><span>개선 과제</span><p>{report.development || '관찰 내용 미입력'}</p></div>
                      <div className="report-field"><span>전술 적합성</span><p>{report.fit || '추가 분석 필요'}</p></div>
                      <footer>{report.observedAt || '기준 연도 미입력'} · {report.sourceNote || '근거 출처 미입력'}</footer>
                    </article>
                  )
                })}
                {players.length === 0 && <div className="workbench-empty">선수를 등록하면 리포트를 작성할 수 있습니다.</div>}
              </div>
            )}
          </section>
        </section>
      </section>

      {showSeasonForm && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setShowSeasonForm(false)}>
          <form className="player-form data-entry-form" onSubmit={submitSeasonRecord}>
            <div className="form-heading">
              <div><span className="eyebrow">SEASON DATA</span><h2>시즌 기록 추가</h2></div>
              <button type="button" className="modal-close" onClick={() => setShowSeasonForm(false)}>×</button>
            </div>
            <div className="form-grid">
              <label>선수 *
                <select name="playerId" value={seasonDraft.playerId} onChange={updateSeasonDraft} required>
                  <option value="">선택</option>
                  {players.map((player) => <option key={player.id} value={player.id}>{player.name}</option>)}
                </select>
              </label>
              <label>시즌 *<input name="season" value={seasonDraft.season} onChange={updateSeasonDraft} placeholder="예: 2026-27" required /></label>
              <label>소속 구단<input name="club" value={seasonDraft.club} onChange={updateSeasonDraft} /></label>
              <label>대회 *<input name="competition" value={seasonDraft.competition} onChange={updateSeasonDraft} required /></label>
              <label>출전 경기<input name="appearances" type="number" min="0" value={seasonDraft.appearances} onChange={updateSeasonDraft} /></label>
              <label>선발<input name="starts" type="number" min="0" value={seasonDraft.starts} onChange={updateSeasonDraft} /></label>
              <label>출전 시간(분)<input name="minutes" type="number" min="0" value={seasonDraft.minutes} onChange={updateSeasonDraft} /></label>
              <label>골<input name="goals" type="number" min="0" value={seasonDraft.goals} onChange={updateSeasonDraft} /></label>
              <label>도움<input name="assists" type="number" min="0" value={seasonDraft.assists} onChange={updateSeasonDraft} /></label>
              <label>출처 / 메모<input name="sourceNote" value={seasonDraft.sourceNote} onChange={updateSeasonDraft} placeholder="출처 URL, 입력자, 검증 상태 등" /></label>
              <label>능력치 기준 연도 (선택)<input name="ratingYear" value={seasonDraft.ratingYear} onChange={updateSeasonDraft} placeholder="비우면 시즌명 사용" /></label>
            </div>
            <div className="season-rating-entry">
              <strong>해당 연도 능력치 스냅샷 <span>입력 항목만 저장 · 기존 연도 데이터는 유지</span></strong>
              <div className="season-rating-grid">
                {STAT_KEYS.map(([key, label]) => (
                  <label key={key}>{label}
                    <input name={key} type="number" min="0" max="100" value={seasonDraft[key]} onChange={updateSeasonDraft} placeholder="—" />
                  </label>
                ))}
              </div>
            </div>
            <div className="form-actions">
              <button type="button" className="secondary-button" onClick={() => setShowSeasonForm(false)}>취소</button>
              <button type="submit" className="primary-button">시즌 기록 저장</button>
            </div>
          </form>
        </div>
      )}

      {editingReportId && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setEditingReportId(null)}>
          <form className="player-form report-form" onSubmit={submitScoutingReport}>
            <div className="form-heading">
              <div><span className="eyebrow">SCOUTING REPORT</span><h2>{players.find((player) => player.id === editingReportId)?.name} 리포트</h2></div>
              <button type="button" className="modal-close" onClick={() => setEditingReportId(null)}>×</button>
            </div>
            <div className="form-grid">
              <label>관찰 기준 연도<input name="observedAt" value={reportDraft.observedAt || ''} onChange={updateReportDraft} placeholder="예: 2026" /></label>
              <label>플레이 역할<input name="role" value={reportDraft.role || ''} onChange={updateReportDraft} /></label>
              <label className="full-width-field">강점<textarea name="strengths" value={reportDraft.strengths || ''} onChange={updateReportDraft} rows="3" /></label>
              <label className="full-width-field">개선 과제<textarea name="development" value={reportDraft.development || ''} onChange={updateReportDraft} rows="3" /></label>
              <label className="full-width-field">전술 적합성<textarea name="fit" value={reportDraft.fit || ''} onChange={updateReportDraft} rows="3" /></label>
              <label className="full-width-field">출처 / 관찰 근거<input name="sourceNote" value={reportDraft.sourceNote || ''} onChange={updateReportDraft} placeholder="출처 URL, 경기 일자, 입력자 등" /></label>
            </div>
            <div className="form-actions">
              <button type="button" className="secondary-button" onClick={() => setEditingReportId(null)}>취소</button>
              <button type="submit" className="primary-button">리포트 저장</button>
            </div>
          </form>
        </div>
      )}

      {showForm && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setShowForm(false)}>
          <form className="player-form" onSubmit={submitPlayer}>
            <div className="form-heading">
              <div>
                <span className="eyebrow">NEW PLAYER</span>
                <h2>선수 등록</h2>
              </div>
              <button type="button" className="modal-close" onClick={() => setShowForm(false)}>×</button>
            </div>
            <div className="form-grid">
              <label>이름 *<input name="name" value={form.name} onChange={updateForm} required autoFocus /></label>
              <label>포지션<input name="position" value={form.position} onChange={updateForm} placeholder="예: ST, CM" /></label>
              <label>소속 구단<input name="club" value={form.club} onChange={updateForm} /></label>
              <label>국적<input name="nation" value={form.nation} onChange={updateForm} /></label>
              <label>나이<input name="age" type="number" min="15" max="50" value={form.age} onChange={updateForm} /></label>
              <label>사진 URL<input name="photoUrl" type="url" value={form.photoUrl} onChange={updateForm} placeholder="라이선스가 확인된 이미지 주소" /></label>
            </div>
            <div className="range-grid">
              {STAT_KEYS.map(([key, label]) => (
                <label key={key}>
                  <span>{label}<b>{form[key]}</b></span>
                  <input name={key} type="range" min="0" max="100" value={form[key]} onChange={updateForm} />
                </label>
              ))}
            </div>
            <div className="form-actions">
              <button type="button" className="secondary-button" onClick={() => setShowForm(false)}>취소</button>
              <button type="submit" className="primary-button">선수 추가</button>
            </div>
          </form>
        </div>
      )}
    </main>
  )
}

export default App
