/*
 * 재난·응급 분기형 시뮬레이션 V9 — 시나리오 데이터
 * ─────────────────────────────────────────────
 * 선택지 문구·피드백·배점·지연 시간은 이 파일만 고치면 됩니다.
 * clips: 실제 영상 경로(이 파일 기준 상대경로). 비어 있으면 "임시 컷"(장면 설명 + 자막)으로 재생.
 * 영상이 완성되면 clips 에 파일 경로만 추가하세요.
 *
 * 효과(effects): cprDelay(초), sceneDelay(초), flag('lateEMS' | 'extraRed' | 'hypoglycemia' | 'ntgFail' | 'momHypo' | 'momHyper' | 'momDelay')
 * vitalsIf: { 플래그: {항목: 값} } → 그 플래그가 켜져 있으면 활력징후 값을 바꿔 표시 (12-10 당뇨 분기)
 * 12-10 V9 한글본 반영: 당뇨병 환자(일반인의 어머니, 65세) 분기 추가 · 흉통 환자는 차 안 → 안전구역 · 환자 나이 52세 유지
 * 판정(verdict): correct 정답 / partial 부분 / wrong 오답 / critical 치명
 */
window.SCENARIO = {
  version: 'V9',
  title: '폭우로 인한 터널 붕괴 — 다수사상자 대응, 당뇨병 환자의 고혈당 관리와 심정지 환자 소생',
  start: 'N01',
  placeholderSeconds: 6, // 임시 컷 기본 재생 시간(초). 설정에서 변경 가능

  nodes: {
    // ───────────── 재난 영역 ─────────────
    N01: { type: 'video', title: '폭우 속 터널 진입', clips: ['media/clip-55e283a2ce.mp4'],
      desc: '집중호우가 내리는 국도. 차량들이 천천히 터널로 들어간다.',
      lines: [['라디오', '현재 집중호우로 일부 지역에 호우경보가 발효되었습니다. 외출을 자제하시고 기상 정보에 귀 기울여 주시기 바랍니다.'],
              ['간호사', '비가 너무 많이 오네.']],
      next: 'N01B' },
    N01B: { type: 'video', title: '차 안 간식 (당뇨병 어머니)', clips: ['media/clip-5098664f21.mp4'],
      desc: '앞서가는 승용차. 아들(검은 후드티)이 운전하고, 조수석의 어머니가 빵과 과자를 계속 먹는다. 뒷좌석에 당뇨 관리 가방이 보인다.',
      banner: '제2형 당뇨병 · 인슐린 치료 중',
      lines: [['일반인', '엄마, 아침도 드셨는데 간식 너무 많이 드시는 거 아니에요? 혈당 올라가겠어요.'], ['어머니', '여행 가니까 자꾸 먹고 싶네. 조금만 더 먹을게.']],
      next: 'N02' },
    N02: { type: 'video', title: '누수 · 낙석 · 붕괴',
      // A|B 형식 = A가 있으면 A, 없으면 B (새 컷이 통과하기 전까지 예전 클립 사용). 예전 Scene 3-2는 낙석 반복이라 뺌(2026-11-27)
      clips: ['media/clip-d3853b35b4.mp4', 'media/clip-2001780c10.mp4', 'media/clip-b0dc1a119a.mp4'],
      desc: '터널 천장에서 물이 새고, 콘크리트 조각이 떨어지다가 터널 일부가 무너진다.',
      lines: [['환자', '물이 새는 것 같은데…'], ['일반인', '돌이 떨어지고 있어요!'], ['행인', '터널이 무너졌어요!']],
      next: 'N03' },
    N03: { type: 'video', title: '혼란', clips: ['media/clip-e09d0a3224.mp4', 'media/clip-73b3606464.mp4'],
      desc: '조명이 꺼지고 비상등만 깜박인다. 사람들이 비명을 지르며 차에서 나온다. 어디선가 신음 소리가 들린다.',
      lines: [['일반인', '다들 괜찮으세요?'], ['???', '살려주세요…']],
      next: 'N03B' },
    N03B: { type: 'video', title: '아들이 어머니 상태 확인', clips: ['media/clip-a726da20ca.mp4'],
      desc: '멈춘 차 안. 아들이 조수석 어머니의 얼굴과 팔을 살피며 다친 곳이 없는지 확인한다.',
      lines: [['일반인', '엄마, 제 말 들려요? 어디 부딪힌 데 없어요?'], ['어머니', '응, 다친 데는 없는 것 같은데… 너무 놀랐다.'], ['일반인', '움직이지 말고 잠깐 기다려요.']],
      next: 'DP1' },

    DP1: { type: 'decision', dp: 'DP1', ui: 'single', points: 10, timeLimit: 20, timeoutKey: 'C',
      prompt: '터널이 무너졌습니다. 어디선가 신음 소리가 들립니다. 간호사인 당신이 가장 먼저 할 일은?',
      options: [
        { key: 'A', text: '천장·바닥·전기시설 등 현장의 위험요인을 먼저 확인한다', verdict: 'correct', next: 'N04',
          fb: '재난 현장의 첫 원칙은 자기 안전 → 현장 안전 → 환자입니다.' },
        { key: 'B', text: '신음 소리가 나는 차량으로 즉시 달려간다', verdict: 'critical', next: 'W1',
          fb: '현장 안전을 확인하지 않고 진입하면 2차 붕괴에 휘말릴 수 있습니다. 구조자가 환자가 되면 아무도 구할 수 없습니다.' },
        { key: 'C', text: '차 안에서 구조대가 올 때까지 기다린다', verdict: 'wrong', next: 'W2', effects: { sceneDelay: 60 },
          fb: '의료인이 있는 현장에서 리더가 없으면 대응 전체가 늦어집니다.' },
        { key: 'D', text: '모두 터널 밖으로 뛰어나가라고 외친다', verdict: 'wrong', next: 'W3', effects: { flag: 'extraRed' },
          fb: '공황 상태의 군중을 한꺼번에 움직이면 넘어짐·압사 같은 2차 사고가 생깁니다.' }
      ] },

    N04: { type: 'video', title: '위험요인 확인', clips: ['media/clip-33ef1ea732.mp4', 'media/clip-6d1a28d877.mp4'],
      desc: '간호사가 갈라진 천장과 떨어지는 콘크리트를 살핀다. 행인이 물웅덩이 위에서 불꽃이 튀는 전선을 발견한다.',
      banner: '위험요인: 낙석 · 누수 · 전기',
      lines: [['간호사', '천장에서 계속 떨어지고 있습니다. 추가 붕괴 위험이 있어요.'], ['행인', '전선에서 불꽃이 나요!'],
              ['간호사', '젖은 바닥과 전기시설 근처에는 가지 마세요!']],
      next: 'N05' },
    N05: { type: 'video', title: '군중 통제 · 리더 선언', clips: ['media/clip-ad3c7e7ce4.mp4', 'media/clip-4b5287a361.mp4', 'media/clip-3f1c0ec0d7.mp4'],
      desc: '간호사가 손을 들어 사람들을 멈추고, 일반인(검은 후드티)이 안전한 쪽으로 사람들을 안내한다. 간호사가 자신이 간호사임을 밝힌다.',
      lines: [['간호사', '모두 침착하세요. 낙석이 없는 곳으로 이동하세요.'], ['일반인', '이쪽으로 오세요!'],
              ['간호사', '저는 간호사입니다. 제가 응급처치를 맡겠습니다. 모두 제 지시에 따라 주세요.']],
      next: 'DP2' },

    DP2: { type: 'decision', dp: 'DP2', ui: 'triage', points: 12,
      prompt: 'START 분류를 시작합니다. 각 환자에게 알맞은 중증도 색을 지정하세요.',
      patients: [
        { key: '가', info: '스스로 걸어서 안전구역으로 이동함', answer: 'green' },
        { key: '나', info: '다리 부상으로 보행 불가 · 호흡 24회/분 · 요골맥박 촉지 · "손을 쥐어보세요" 지시 이행', answer: 'yellow' },
        { key: '다', info: '의식 없음 · 호흡 34회/분', answer: 'red' },
        { key: '라', info: '호흡 없음 → 기도 개방 후에도 호흡 없음', answer: 'black' },
        { key: '마', info: '공황 중 넘어져 머리 부상 · 의식 저하 · 지시 이행 불가', answer: 'red', onlyIf: 'extraRed' }
      ],
      fb: 'START = 보행(R) → 호흡 30회/분 기준 → 순환(요골맥박·CRT 2초) → 의식(지시 이행)',
      next: 'N06' },

    N06: { type: 'video', title: '분류 결과', clips: ['media/clip-29c6b141ce.mp4', 'media/clip-753bc9d819.mp4', 'media/clip-8fa478aa81.mp4', 'media/clip-a704d2305b.mp4'],
      desc: '걸을 수 있는 경상자들이 안전구역으로 이동하고, 간호사가 다리 부상자와 의식 저하자를 차례로 확인한다. 천장에서 작은 낙석이 다시 떨어진다.',
      showTriage: true,
      lines: [['간호사', '추가 붕괴 위험이 있습니다. 절대로 위험구역 안으로 들어가지 마세요.']],
      next: 'DP3' },

    DP3: { type: 'decision', dp: 'DP3', ui: 'single', points: 10,
      prompt: '분류를 마쳤습니다. 119 신고와 환자 관찰을 맡길 사람이 필요합니다. 어떻게 지시할까요?',
      options: [
        { key: 'A', text: '"흰 셔츠 입으신 분, 119에 신고해 주세요. 검은 후드티 입으신 분은 환자들 상태를 계속 봐 주세요."', verdict: 'correct', next: 'N07',
          fb: '지목 + 구체적 행동 + 복창 확인이 지시의 원칙입니다.' },
        { key: 'B', text: '"누가 119 좀 불러주세요!"', verdict: 'wrong', next: 'W4', effects: { flag: 'lateEMS' },
          fb: '불특정 다수에게 요청하면 모두가 "누군가 했겠지" 하고 미룹니다(방관자 효과).' },
        { key: 'C', text: '간호사가 직접 119에 전화하면서 환자 곁을 떠난다', verdict: 'wrong', next: 'W4', effects: { flag: 'lateEMS', sceneDelay: 30 },
          fb: '현장 리더가 자리를 비우면 환자 관찰과 현장 통제가 함께 무너집니다.' }
      ] },

    N07: { type: 'video', title: '119 신고 · 출동', clips: ['media/clip-8e66e2158a.mp4', 'media/clip-568779b569.mp4', 'media/clip-4a464807f6.mp4'],
      desc: '행인(흰 셔츠)이 119에 신고한다. 소방서에서 구조대가 장비를 챙겨 빗속으로 출동한다.',
      lines: [['행인', '여보세요, 119입니까? 폭우로 터널 일부가 붕괴되었습니다. 다수의 부상자가 발생했습니다.'],
              ['119', '현재 상황을 보고받고 출동 중입니다.']],
      next: 'D1' },

    // ───────────── 당뇨병 환자 (V9 한글본 Scene 20~31, 12-10 추가) ─────────────
    D1: { type: 'video', title: '어머니의 어지러움 · 도움 요청', clips: ['media/clip-34a136fe7d.mp4', 'media/clip-0fb812a294.mp4'],
      desc: '안전구역 벽에 기대앉은 어머니가 이마를 짚으며 물병을 찾는다. 아들이 간호사를 부른다.',
      lines: [['어머니', '얘야… 갑자기 머리가 어지럽고 입이 너무 마르다.'],
              ['일반인', '간호사 선생님! 저희 어머니가 당뇨병 환자인데 갑자기 어지럽다고 하세요.'], ['간호사', '지금 가겠습니다.']],
      next: 'D2' },
    D2: { type: 'video', title: '초기 사정 · 병력 · 활력징후', clips: ['media/clip-a70c06de22.mp4', 'media/clip-4347051409.mp4', 'media/clip-50fddadff1.mp4'],
      desc: '간호사가 어머니의 의식·호흡·맥박과 다친 곳을 확인하고, 아들에게 치료·식사·인슐린 투여 내역을 묻는다. 혈압을 재고 황색 분류표를 붙인다.',
      banner: '의식 명료 · 보행 곤란 → 황색(Delayed)',
      vitals: { BP: '145/90 mmHg', PR: '104 회/분', RR: '22 회/분', SpO2: '97 %', BT: '36.7 ℃' },
      lines: [['간호사', '어머니, 제 말 들리세요? 성함을 말씀해 주세요.'], ['어머니', '네… 김순자예요. 어지럽고 목이 너무 말라요.'],
              ['간호사', '평소 당뇨로 어떤 치료를 받고 계세요? 오늘 식사와 인슐린은요?'],
              ['일반인', '인슐린 맞으세요. 아침 드시고 주사도 맞으셨는데, 차에서 빵이랑 과자를 계속 드셨어요.'],
              ['간호사', '의식은 명료하고 호흡과 순환은 유지됩니다. 걷기 어려우시니 황색으로 분류하겠습니다.']],
      next: 'D3' },
    D3: { type: 'video', title: '당뇨 키트 · 간이 혈당측정', clips: ['media/clip-789e701d4e.mp4', 'media/clip-b79f6013ff.mp4'],
      desc: '아들이 당뇨 관리 가방을 열어 혈당측정기·검사지·채혈침·인슐린·처방카드를 꺼낸다. 어머니의 손을 물티슈로 닦고 말린 뒤 손가락 옆면을 채혈한다.',
      vitals: { BST: '328 mg/dL ⚠' },
      lines: [['간호사', '간식을 드셨으니 손에 당분이 남지 않게 깨끗이 닦고 말린 다음 재세요.'],
              ['일반인', '엄마, 손가락 조금 따끔해요.'], ['일반인', '선생님! 혈당이 328이에요!'],
              ['간호사', '많이 올랐네요. 간식과 사고 스트레스 때문일 수 있어요. 어지러움의 다른 원인도 확인해야 합니다.']],
      next: 'DP10-1' },

    'DP10-1': { type: 'decision', dp: 'DP10-1', ui: 'single', points: 6, keepVitals: true,
      prompt: '어머니의 혈당은 328 mg/dL, 의식은 명료하지만 어지러움과 갈증을 호소합니다. 아들이 "인슐린 놓을까요?"라고 묻습니다. 가장 적절한 지시는?',
      options: [
        { key: 'A', text: '기존 처방(개인별 교정 인슐린 계획)과 인슐린 종류·용량·마지막 투여 시간을 확인하고, 119 의료지도를 받은 뒤 처방대로 투여하게 한다', verdict: 'correct', next: 'DP10-2',
          fb: '혈당 수치만으로 인슐린을 임의 투여하지 않습니다. 처방·마지막 투여 시간(중복투여)·의료지도를 확인한 뒤 투여합니다.' },
        { key: 'B', text: '혈당이 많이 높으니 평소 용량의 두 배를 바로 주사하게 한다', verdict: 'wrong', next: 'DP10-2', effects: { flag: 'momHypo' },
          fb: '처방 없이 용량을 늘리면 아침 인슐린과 겹쳐 심한 저혈당이 올 수 있습니다(중복투여).' },
        { key: 'C', text: '어지러워하시니 우선 주스나 사탕을 드시게 한다', verdict: 'wrong', next: 'DP10-2', effects: { flag: 'momHyper' },
          fb: '어지러움은 저혈당·고혈당 모두에서 나타나므로 혈당부터 확인합니다. 이미 328 mg/dL인 고혈당에 당을 주면 더 오릅니다.' },
        { key: 'D', text: '구조대가 올 때까지 투약 없이 지켜보기만 한다', verdict: 'partial', points: 2, next: 'DP10-2', effects: { flag: 'momDelay' },
          fb: '관찰은 필요하지만, 개인별 처방과 의료지도가 있다면 교정 인슐린을 미룰 이유가 없습니다.' }
      ] },
    'DP10-2': { type: 'decision', dp: 'DP10-2', ui: 'multi', points: 4, keepVitals: true,
      prompt: '아들이 인슐린 피하주사를 합니다. 투여 전·후 확인하거나 안내할 것을 모두 고르세요.',
      options: [
        { key: 'A', text: '대상자·약물·용량·경로·시간 (5 rights)', verdict: 'correct' },
        { key: 'B', text: '마지막 인슐린 투여 시간 (중복투여 확인)', verdict: 'correct' },
        { key: 'C', text: '주사 후 주사 부위를 문지르지 않는다', verdict: 'correct' },
        { key: 'D', text: '식은땀·손 떨림·의식 변화(저혈당) 관찰 후 혈당 재측정', verdict: 'correct' },
        { key: 'E', text: '10분 뒤 혈당이 그대로면 한 번 더 투여한다', verdict: 'wrong' },
        { key: 'F', text: '저혈당 예방을 위해 주사 직후 간식을 더 드시게 한다', verdict: 'wrong' }
      ],
      fb: '인슐린은 고위험 약물입니다. 투여 후 혈당은 바로 정상이 되지 않으므로 임의 추가투여 없이 관찰·기록·인계합니다.',
      route: function (s) {
        if (s.flags.momHypo) return 'W10';
        if (s.flags.momHyper) return 'W11';
        if (s.flags.momDelay) return 'N08';
        return 'D4';
      } },
    D4: { type: 'video', title: '처방 확인 · 의료지도 · 인슐린 피하주사', clips: ['media/clip-e6c0644ab3.mp4', 'media/clip-55fd9ec4fb.mp4', 'media/clip-798abeb313.mp4'],
      desc: '아들이 처방카드와 투약기록을 보여 준다. 간호사가 119 의료지도를 받고, 아들이 5 rights를 확인한 뒤 어머니의 복부에 인슐린 펜으로 피하주사한다. 간호사가 투여 후 관찰할 것을 설명한다.',
      banner: '★ 혈당 수치만으로 인슐린을 임의 투여하지 않는다',
      lines: [['일반인', '혈당이 많이 오르면 병원에서 알려 준 교정 인슐린을 쓰세요. 마지막 주사는 아침 7시예요.'],
              ['119 의료지도', '기존 개인별 교정 처방과 중복투여 위험을 확인한 후, 그 계획대로 관리하십시오.'],
              ['간호사', '대상자, 약, 용량, 경로, 시간 확인하셨죠? 주사 부위는 문지르지 마세요.'],
              ['간호사', '식은땀, 손 떨림, 의식 변화가 있으면 바로 알려 주시고 혈당을 다시 재세요.']],
      next: 'N08' },


    // ───────────── 응급 영역 ─────────────
    N08: { type: 'video', title: '흉통 환자 발견',
      clips: ['media/clip-edbe72182a.mp4'], // 12-10 안전구역 새 컷 (예전 차 안 클립 2개 대신)
      desc: '안전구역 벽에 기대앉은 남성이 가슴을 움켜쥐고 식은땀을 흘린다. 행인이 간호사를 부른다.',
      lines: [['환자', '가슴이 너무 아픕니다… 숨쉬기가 힘듭니다.'], ['행인', '간호사 선생님! 여기 가슴이 아프다는 분이 있어요!'], ['간호사', '지금 가겠습니다.']],
      next: 'N09' },
    N09: { type: 'video', title: '환자 확인 · 병력 · 통증 사정', clips: ['media/clip-1eea9c6ef4.mp4', 'media/clip-59808712b9.mp4', 'media/clip-d578cdceec.mp4'],
      desc: '간호사가 의식을 확인하고, 환자의 상의 안주머니에서 심근경색 응급식별표·스텐트 시술 카드·NTG 약통을 찾는다.',
      overlay: 'idcard',
      lines: [['간호사', '환자분, 제 말 들리십니까? 성함을 말씀해 주세요.'], ['간호사', '심근경색 병력이 있으시네요. 스텐트 시술도 받으셨군요.'],
              ['간호사', '가장 심한 통증을 10점이라고 하면 지금 몇 점인가요?'], ['환자', '9점 정도입니다… 가슴을 누르는 것처럼 아픕니다.']],
      next: 'N10' },
    N10: { type: 'video', title: '활력징후 · 산소포화도 · 혈당', clips: ['media/clip-1f9609e30a.mp4', 'media/clip-513f35fd7c.mp4'],
      desc: '간호사가 혈압과 맥박·호흡을 측정하고 손가락에 산소포화도 측정기를 끼운다. 아들이 어머니의 당뇨 가방에서 새 일회용 채혈침과 검사지를 건넨다.',
      vitals: { BP: '160/100 mmHg', PR: '112 회/분', RR: '26 회/분', SpO2: '91 %', BST: '112 mg/dL' },
      lines: [['간호사', '혈압 160에 100, 맥박 112회, 호흡 26회입니다.'], ['일반인', '어머니 혈당기에 새 채혈침이랑 검사지 여기 있어요.'], ['간호사', '측정기는 알코올 솜으로 닦고, 새 채혈침으로 재겠습니다.'],
              ['간호사', '산소포화도 91%, 혈당은 112입니다.']],
      next: 'DP4-1' },

    'DP4-1': { type: 'decision', dp: 'DP4-1', ui: 'single', points: 7, keepVitals: true,
      prompt: '환자는 9점의 압박성 흉통을 호소하고, 평소 복용하던 NTG를 갖고 있습니다. 지금 가장 적절한 중재는?',
      options: [
        { key: 'A', text: '혈압 등 금기 여부를 확인한 뒤, 환자가 소지한 NTG를 설하 투여한다', verdict: 'correct', next: 'DP4-2',
          fb: 'NTG는 혀 밑에서 녹여 흡수시킵니다. 투여 전 수축기 혈압과 금기 약물을 반드시 확인합니다.' },
        { key: 'B', text: '통증이 심하니 NTG 2정을 물과 함께 삼키게 한다', verdict: 'wrong', next: 'DP4-2', effects: { flag: 'ntgFail' },
          fb: '삼키면 간에서 대부분 분해되어 효과가 거의 없습니다(경로 오류). 한 번에 1정이 원칙입니다(용량 오류).' },
        { key: 'C', text: '혈당측정기가 있으니 인슐린을 피하주사한다', verdict: 'wrong', next: 'DP4-2', effects: { flag: 'hypoglycemia' },
          fb: '혈당 112 mg/dL는 정상 범위입니다. 적응증 없는 인슐린 투여는 저혈당을 일으킵니다.' },
        { key: 'D', text: '구조대가 올 때까지 투약 없이 관찰만 한다', verdict: 'partial', points: 4, next: 'DP4-2', effects: { flag: 'ntgFail' },
          fb: '환자 본인의 처방약이 있고 금기가 없다면, 흉통 완화를 미룰 이유가 없습니다.' }
      ] },

    'DP4-2': { type: 'decision', dp: 'DP4-2', ui: 'multi', points: 5, keepVitals: true,
      prompt: 'NTG 투여 전 확인해야 할 항목을 모두 고르세요.',
      options: [
        { key: 'A', text: '수축기 혈압이 90 mmHg 이상인지', verdict: 'correct' },
        { key: 'B', text: '최근 발기부전 치료제(PDE-5 억제제) 복용 여부', verdict: 'correct' },
        { key: 'C', text: '오늘 이미 복용한 NTG 개수와 시간', verdict: 'correct' },
        { key: 'D', text: '본인 약인지, 약명·용량·경로 (5 rights)', verdict: 'correct' },
        { key: 'E', text: '공복 여부', verdict: 'wrong' },
        { key: 'F', text: '체온', verdict: 'wrong' }
      ],
      fb: '💬 디브리핑에서 이야기해 봅시다: 맥박 112회는 확인 항목에 넣었나요? 어떻게 판단했나요?',
      route: function (s) { // 4-1 선택에 따라 다음 장면
        if (s.flags.hypoglycemia) return 'W6';
        if (s.flags.ntgFail) return 'W5';
        return 'N11';
      } },

    N11: { type: 'video', title: 'NTG 설하 투여', clips: ['media/clip-afae6c75db.mp4', 'media/clip-b75472f8d2.mp4'],
      desc: '간호사가 혈압을 다시 확인하고, NTG 0.4 mg 한 알을 환자의 혀 밑에 넣는다. 환자가 벽에 기대며 조금 편안해진다.',
      banner: 'NTG 0.4 mg 설하',
      lines: [['간호사', '혀 밑에 두세요. 삼키지 마시고요.'], ['환자', '조금 편해지는 것 같습니다.']],
      next: 'N12' },
    N12: { type: 'video', title: '상태 악화 · 의식 소실', clips: ['media/clip-1fe5550109.mp4', 'media/clip-214263beff.mp4'],
      desc: '환자의 얼굴이 갑자기 잿빛이 되고 눈이 풀린다. 옆으로 쓰러지는 환자를 간호사가 붙잡아 단단하고 평평한 바닥에 눕힌다.',
      lines: [['환자', '갑자기… 어지럽습니다… 숨이…'], ['간호사', '환자분! 환자분, 들리십니까?'], ['일반인', '의식이 없습니다!']],
      next: 'DP5' },

    DP5: { type: 'decision', dp: 'DP5', ui: 'single', points: 9, timeLimit: 10, timeoutKey: 'TIMEOUT',
      prompt: '환자가 갑자기 쓰러졌습니다. 10초 안에 결정하세요.',
      options: [
        { key: 'A', text: '어깨를 두드리며 반응을 확인하고, 10초 이내로 호흡과 경동맥 맥박을 동시에 확인한다', verdict: 'correct', next: 'N13',
          fb: '반응 → 호흡·맥박 동시 확인(10초 이내)이 심정지 판단의 표준입니다.' },
        { key: 'B', text: '정신 차리게 물을 먹인다', verdict: 'wrong', next: 'W7', effects: { cprDelay: 30 },
          fb: '의식이 저하된 환자에게 물을 먹이면 흡인 위험이 큽니다.' },
        { key: 'C', text: 'NTG를 1정 더 투여한다', verdict: 'wrong', next: 'W7', effects: { cprDelay: 30 },
          fb: '의식 소실은 NTG 추가 투여 상황이 아닙니다. 심정지 여부부터 확인해야 합니다.' },
        { key: 'D', text: '혈압을 다시 측정한다', verdict: 'wrong', next: 'W7', effects: { cprDelay: 30 },
          fb: '혈압 측정에는 시간이 걸립니다. 지금은 반응·호흡·맥박 확인이 우선입니다.' }
      ],
      timeout: { verdict: 'wrong', points: 5, next: 'N13', effects: { cprDelay: 10 },
        fb: '10초 안에 결정하지 못했습니다. 망설인 시간만큼 압박 시작이 늦어집니다.' } },

    N13: { type: 'video', title: '심정지 확인', clips: ['media/clip-6c315856d1.mp4'],
      desc: '바닥에 누운 환자. 간호사가 경동맥을 촉지하며 가슴의 움직임을 지켜본다. 가슴이 올라오지 않는다.',
      lines: [['간호사', '반응 없습니다. 정상호흡이 없습니다. 맥박도 없습니다. 심정지입니다!']],
      next: 'DP6' },

    DP6: { type: 'decision', dp: 'DP6', ui: 'single', points: 14, timeLimit: 10, timeoutKey: 'TIMEOUT',
      prompt: '심정지입니다. 첫 행동은? (10초)',
      options: [
        { key: 'A', text: '즉시 가슴압박을 시작하면서, 사람을 지목해 AED를 가져오게 하고 119와 통화하게 한다', verdict: 'correct', next: 'N14',
          fb: '압박 시작이 1초라도 빨라야 합니다. 나머지 일은 지목해서 맡깁니다.' },
        { key: 'B', text: '인공호흡 2회부터 시행한다', verdict: 'wrong', next: 'W8', effects: { cprDelay: 30 },
          fb: '성인 심정지는 가슴압박부터 시작합니다(C-A-B).' },
        { key: 'C', text: '간호사가 직접 AED를 가지러 달려간다', verdict: 'critical', next: 'W8', effects: { cprDelay: 60 },
          fb: '그동안 아무도 압박하지 않습니다. AED는 다른 사람에게 맡기고 압박을 시작해야 합니다.' },
        { key: 'D', text: '맥박을 다시 10초간 확인한다', verdict: 'wrong', next: 'W8', effects: { cprDelay: 30 },
          fb: '이미 심정지를 확인했습니다. 재확인은 압박을 늦출 뿐입니다.' }
      ],
      timeout: { verdict: 'wrong', points: 7, next: 'N14', effects: { cprDelay: 10 },
        fb: '10초 안에 결정하지 못했습니다. 망설인 시간만큼 압박 시작이 늦어집니다.' } },

    N14: { type: 'video', title: '가슴압박 · 119 통화 · AED 도착', clips: ['media/clip-847d184f88.mp4', 'media/clip-db88789196.mp4', 'media/clip-0598226282.mp4', 'media/clip-2004ea4054.mp4'],
      desc: '간호사가 무릎을 꿇고 강하고 빠르게 가슴을 압박한다. 일반인은 119와 통화하고, 행인이 AED를 들고 뛰어온다.',
      metronome: true,
      lines: [['간호사', '흰 셔츠 입으신 분은 비상구역 AED를 가져와 주세요! 검은 후드티 입으신 분은 119와 통화해 주세요.'],
              ['일반인', '선생님, 저도 심폐소생술 배운 적 있어요!'], ['간호사', '어머니를 혼자 두지 말고 다른 분께 관찰을 부탁한 다음 도와주세요.'],
              ['일반인', '119 맞습니까? 52세 남성 환자가 흉통 후 심정지가 발생했습니다. 간호사가 심폐소생술을 하고 있습니다.'],
              ['행인', 'AED 가져왔습니다!']],
      next: 'DP7' },

    DP7: { type: 'decision', dp: 'DP7', ui: 'pads', points: 8,
      prompt: 'AED 패드 2장을 올바른 위치에 붙이세요. (그림을 눌러 패드를 놓고, 다시 누르면 위치가 바뀝니다)',
      fb: '패드 1: 환자의 오른쪽 쇄골 바로 아래 / 패드 2: 왼쪽 젖꼭지 아래 중간겨드랑선. 화면에서는 환자의 오른쪽이 보는 사람의 왼쪽입니다.',
      wrongEffects: { cprDelay: 20 },
      next: 'N15' },

    N15: { type: 'video', title: '패드 부착 · 심장리듬 분석', clips: ['media/clip-0bc7d6e5d5.mp4', 'media/clip-54e3b5f4be.mp4'],
      desc: '패드를 붙이자 AED가 리듬을 분석한다. 세 사람 모두 손을 들고 환자에게서 떨어진다.',
      overlay: 'aed-analyze',
      lines: [['AED', '심장리듬을 분석합니다. 환자에게서 떨어지십시오.'], ['간호사', '모두 환자에게서 떨어지세요!'], ['행인', '접촉하는 사람 없습니다.']],
      next: 'DP8-1' },

    'DP8-1': { type: 'decision', dp: 'DP8-1', ui: 'single', points: 4, overlay: 'aed-shock',
      prompt: 'AED: "제세동이 필요합니다. 충전 완료." 다음 행동은?',
      options: [
        { key: 'A', text: '"모두 떨어지세요!" 외치고 주변을 눈으로 확인한 뒤 버튼을 누른다', verdict: 'correct', next: 'DP8-2',
          fb: '제세동 직전 안전 확인은 구조자와 주변 사람을 지킵니다.' },
        { key: 'B', text: '압박을 계속하는 사람이 있는 상태에서 버튼을 누른다', verdict: 'critical', next: 'W9',
          fb: '환자에게 닿아 있는 사람은 감전될 수 있습니다.' },
        { key: 'C', text: '맥박을 한 번 더 확인한 후 누른다', verdict: 'wrong', next: 'DP8-2', effects: { cprDelay: 20 },
          fb: 'AED가 제세동이 필요하다고 판단했습니다. 맥박 재확인은 제세동을 늦출 뿐입니다.' }
      ] },

    'DP8-2': { type: 'decision', dp: 'DP8-2', ui: 'single', points: 4,
      prompt: '제세동을 시행했습니다. 바로 다음 행동은?',
      options: [
        { key: 'A', text: '즉시 가슴압박을 다시 시작한다', verdict: 'correct', next: 'N16',
          fb: '제세동 직후 2분간 바로 압박합니다. 리듬 재분석은 AED가 2분 뒤에 합니다.' },
        { key: 'B', text: '맥박과 호흡을 먼저 확인한다', verdict: 'wrong', next: 'N16', effects: { cprDelay: 15 },
          fb: '제세동 직후 확인하는 동안 압박이 멈춥니다(압박 중단 시간 증가).' },
        { key: 'C', text: 'AED로 바로 리듬을 다시 분석한다', verdict: 'wrong', next: 'N16', effects: { cprDelay: 15 },
          fb: '재분석은 2분 뒤입니다. 그동안 압박을 이어가야 합니다.' }
      ] },

    N16: { type: 'video', title: '제세동 · 압박 재개', clips: ['media/clip-a6048fc785.mp4', 'media/clip-d974e06fea.mp4'],
      desc: '간호사가 팔을 넓게 뻗어 주변을 막고 버튼을 누른다. 환자의 몸이 한 번 움찔한다. 곧바로 압박을 다시 시작한다.',
      metronome: true,
      lines: [['간호사', '제세동 시행합니다. 모두 떨어지세요. 3, 2, 1!'], ['간호사', '바로 가슴압박 다시 시작합니다.']],
      next: 'N17' },
    N17: { type: 'video', title: '2분 경과 · 압박 교대', clips: ['media/clip-ff991cbdab.mp4'],
      desc: '2분이 지나 아들이 압박을 교대한다. 간호사는 환자 머리 쪽으로 옮겨 포켓마스크를 대고, 압박 30회마다 인공호흡 2회를 한다.',
      banner: '⏱ 2분 경과', metronome: true,
      lines: [['간호사', '2분 지났습니다. 압박 교대합니다. 중단은 최소로!'], ['일반인', '네, 제가 하겠습니다.']],
      next: 'DP8-3' },

    'DP8-3': { type: 'decision', dp: 'DP8-3', ui: 'single', points: 2,
      prompt: '교대하는 아들은 "심폐소생술을 배운 적이 있다"고 합니다. 간호사는 포켓마스크를 갖고 있습니다. 어떻게 역할을 나눌까요?',
      options: [
        { key: 'A', text: '"압박만 맡아 주세요. 가슴 가운데 약 5 cm, 분당 100~120회로요. 30번마다 제가 마스크로 인공호흡 2번 하겠습니다."', verdict: 'correct', next: 'JUDGE',
          fb: '2인 구조에서는 압박과 인공호흡을 나눠 맡아 압박 중단을 줄입니다. 일반인은 압박에 집중하고, 인공호흡은 보호 장비(포켓마스크)를 가진 의료인이 합니다. 교육받지 않은 일반인이라면 처음부터 가슴압박소생술(압박만)을 안내합니다. (한국 심폐소생술 지침 2020)' },
        { key: 'B', text: '"배우셨으니 압박 30회와 인공호흡 2회를 혼자 다 해 주세요."', verdict: 'partial', points: 1, next: 'JUDGE',
          fb: '교육받은 일반인은 30:2를 할 수 있지만, 의료인이 옆에 있는데 한 사람이 다 하면 압박이 자주 끊기고 빨리 지칩니다. 역할을 나누는 것이 좋습니다.' },
        { key: 'C', text: '"힘드시면 중간중간 쉬었다가 다시 압박해 주세요."', verdict: 'wrong', points: 0, next: 'JUDGE',
          fb: '압박 중단은 관상동맥·뇌 관류를 바로 떨어뜨립니다. 지치면 2분마다 교대합니다.' }
      ] },

    // ───────────── 판정 ─────────────
    JUDGE: { type: 'judge', thresholds: { a: 30, b: 90 } }, // cprDelay ≤30 → A, ≤90 → B, 그 이상 → C

    N18: { type: 'video', title: 'ROSC · 재평가', clips: ['media/clip-a1d860e578.mp4', 'media/clip-009432af72.mp4'],
      desc: 'AED 재분석 후 환자가 깊게 숨을 몰아쉬고 가슴이 스스로 오르내린다. 잠시 후 눈을 뜬다.',
      banner: 'ROSC (자발순환 회복)',
      vitals: { BP: '110/70 mmHg', PR: '84 회/분', RR: '22 회/분', SpO2: '95 %', 의식: '명료 · 질문에 반응' },
      lines: [['간호사', '맥박이 돌아왔습니다. 자발호흡이 있습니다.'], ['환자', '여기가 어디죠?']],
      next: 'D5' },
    N18B: { type: 'video', title: '지연된 ROSC', clips: ['media/clip-f11d75f1b5.mp4'],
      desc: '맥박은 돌아왔지만 환자는 눈을 뜨지 못한다. 간호사가 어깨를 두드리며 불러도 반응이 없다.',
      banner: 'ROSC · 의식 없음',
      vitals: { BP: '98/62 mmHg', PR: '104 회/분', RR: '18 회/분', SpO2: '92 %', 의식: '통증에만 반응' },
      lines: [['간호사', '맥박은 돌아왔습니다… 환자분, 눈 떠 보세요!']],
      next: 'D5' },
    D5: { type: 'video', title: '어머니 재평가 · 투약기록 보고', clips: ['media/clip-aab17e0dfe.mp4', 'media/clip-daaa9ea492.mp4'],
      desc: '아들이 어머니 곁으로 돌아와 상태를 묻는다. 어머니를 봐 주던 경상자가 그동안의 상태를 전하고, 아들이 혈당·인슐린 기록을 간호사에게 보여 준다.',
      vitals: { 의식: '명료', BST: '271 mg/dL (재측정 · 서서히 감소)', 증상: '갈증·어지러움 조금 남음' },
      vitalsIf: { momHypo: { BST: '62 mg/dL ⚠', 증상: '식은땀·손 떨림 (저혈당)' }, momHyper: { BST: '395 mg/dL ⚠', 증상: '갈증·어지러움 악화' }, momDelay: { BST: '334 mg/dL ⚠', 증상: '인슐린 미투여 · 갈증 지속' } },
      lines: [['일반인', '엄마, 지금은 좀 어떠세요?'], ['어머니', '아까보다는 진정됐는데, 아직 목이 마르고 조금 어지럽다.'],
              ['일반인', '선생님, 혈당이랑 인슐린 종류, 용량, 시간 다 적어 뒀어요.'], ['간호사', '좋습니다. 구조대가 오면 같이 전달해 주세요.']],
      next: 'DP9' },

    DP9: { type: 'decision', dp: 'DP9', ui: 'sbar', points: 5,
      prompt: '구조대가 도착했습니다. 카드를 골라 S → B → A → R 순서로 인계하세요. (8장 중 4장)',
      cards: [
        { key: 'S', text: '52세 남성, 흉통 발생 후 심정지가 발생했습니다.' },
        { key: 'B', text: '관상동맥질환으로 스텐트 시술 병력이 있고, 소지하던 NTG 0.4 mg을 설하 투여했습니다.' },
        { key: 'A', text: 'CPR과 AED 1회 제세동 후 ROSC되었고, 재평가 활력징후와 의식 상태는 화면과 같습니다.' },
        { key: 'R', text: '급성 심근경색이 의심되어 PCI가 가능한 병원으로 즉시 이송이 필요하며, 이송 중 재심정지를 모니터링해 주십시오.' },
        { key: 'x1', text: '환자분이 많이 놀라신 것 같습니다.' },
        { key: 'x2', text: '혈당이 328이라 인슐린을 투여했습니다.' },
        { key: 'x3', text: '가까운 병원 아무 곳으로나 빨리 이송해 주세요.' },
        { key: 'x4', text: '터널 안이 많이 어두웠습니다.' }
      ],
      fb: 'S(상황) → B(배경: 병력·투약) → A(사정: 처치와 결과, 활력징후) → R(제언: 이송 병원과 모니터링)',
      next: 'D6' }, // 어머니 인계는 심정지 환자 결과와 관계없이 항상 (12-10)
    D6: { type: 'video', title: '당뇨병 환자 SBAR 인계', clips: ['media/clip-16f35ad265.mp4', 'media/clip-740c76659e.mp4'],
      desc: '간호사가 구조대원에게 어머니의 상태를 SBAR로 인계하고, 아들이 혈당·인슐린 기록을 건넨다.',
      banner: 'SBAR — 제2형 당뇨병 · BST 328 · 인슐린 피하주사 · 혈당 재평가',
      lines: [['간호사', '65세 여성, 터널 붕괴 후 어지러움과 심한 갈증을 호소했습니다. 제2형 당뇨병으로 인슐린 치료 중이고, 아침 인슐린 후 간식을 계속 드셨습니다.'],
              ['간호사', '처음 혈당 328이었고, 처방과 의료지도에 따라 보호자가 인슐린을 피하주사했습니다. 혈당 재측정과 저혈당 관찰 부탁드립니다.'],
              ['119', '확인했습니다. 이송 중에도 혈당과 의식을 보겠습니다.']],
      route: function (s) { return s.ending === 'END-B' ? 'ENDB_CLIP' : 'N19'; } },

    N19: { type: 'video', title: '인계 · 이송', clips: ['media/clip-14231f3323.mp4', 'media/clip-7de545d495.mp4', 'media/clip-75da665a04.mp4', 'media/clip-54fd5b36c4.mp4'],
      desc: '구조대가 환자를 들것에 옮겨 구급차에 태운다. 빗속 터널 출구에서 세 사람이 떠나는 구급차를 바라본다.',
      lines: [['119', '인계받았습니다. 출발합니다!'], ['간호사', '모두 수고하셨습니다.']],
      next: 'END' },

    // ───────────── 오답 경로 ─────────────
    W1: { type: 'video', title: '2차 낙석', clips: ['media/clip-3add394e15.mp4'], wrong: true,
      desc: '간호사가 차량으로 달려가는 순간, 천장에서 큰 콘크리트 덩어리가 떨어진다. 먼지가 화면을 덮고 모든 것이 어두워진다.',
      lines: [['', '(굉음… 정적… 멀리서 사이렌)']],
      next: 'END', ending: 'END-D' },
    W2: { type: 'video', title: '리더 없는 현장', clips: ['media/clip-d72f5f2b84.mp4'], wrong: true,
      desc: '사람들이 먼지 속에서 이리저리 흩어진다. 누구도 지시하지 않는다.', banner: '⏱ 1분 경과',
      lines: [['', '"누가 좀…" "어떡해…"']], next: 'N04' },
    W3: { type: 'video', title: '공황', clips: ['media/clip-e8397a2aa1.mp4'], wrong: true,
      desc: '사람들이 출구로 몰려가다 한 남성이 잔해에 걸려 넘어지며 머리를 부딪힌다.', banner: '적색 환자 1명 추가 발생',
      lines: [['', '(비명)']], next: 'N04' },
    W4: { type: 'video', title: '신고 지연', clips: ['media/clip-29a2dd1e42.mp4'], wrong: true,
      desc: '세 사람이 휴대전화를 들고 서로 눈치만 본다. 뒤늦게야 한 사람이 전화를 건다.', banner: '⏱ 신고가 3분 늦어졌습니다',
      lines: [['', '"신고했어요?" "누가 했겠죠…"']], next: 'N07' },
    W5: { type: 'video', title: '통증 지속', clips: ['media/clip-b37469c8fe.mp4'], wrong: true,
      desc: '시간이 지나도 환자는 가슴을 움켜쥐고 신음한다. 흉통이 줄지 않는다.',
      lines: [['환자', '아직도… 가슴이 너무 아픕니다…']], next: 'N12' },
    W6: { type: 'video', title: '저혈당 증상', clips: ['media/clip-3e4e4ca4a6.mp4', 'media/clip-5b40504fba.mp4'], wrong: true,
      desc: '인슐린 주사 후 환자가 식은땀을 흘리며 손을 떨고, 초점 없는 눈으로 횡설수설한다.',
      lines: [['환자', '여기가… 어디…']], next: 'N12' },
    W10: { type: 'video', title: '인슐린 두 배 투여', clips: ['media/clip-17dadd007f.mp4'], wrong: true,
      desc: '아들이 처방카드를 확인하지 않고 평소보다 두 배 용량을 맞춰 어머니의 복부에 주사한다. 간호사는 다른 환자 쪽으로 돌아선다.',
      banner: '⚠ 처방 확인 없이 용량 증가 · 중복투여 위험',
      lines: [['일반인', '많이 높으니까… 두 배로 놓을게요, 엄마.']], next: 'N08' },
    W11: { type: 'video', title: '주스 섭취', clips: ['media/clip-0b7758226a.mp4'], wrong: true,
      desc: '아들이 가방에서 오렌지 주스를 꺼내 어머니에게 건넨다. 어머니가 단숨에 들이킨다.',
      banner: '⚠ 고혈당 환자에게 당 섭취',
      lines: [['일반인', '엄마, 어지러우면 이거라도 드세요.'], ['어머니', '아이고, 목이 말랐는데 좋다.']], next: 'N08' },
    W7: { type: 'video', title: '시간 허비', clips: ['media/clip-77a8c0f9f4.mp4'], wrong: true,
      desc: '물병 뚜껑을 여는 동안 쓰러진 환자의 입술이 파랗게 변해 간다.', banner: '⏱ 30초 경과',
      lines: [['', '(심장박동 효과음이 느려진다)']], next: 'N13' },
    W8: { type: 'video', title: '압박 지연', clips: ['media/clip-e686dc524b.mp4'], wrong: true,
      desc: '바닥에 쓰러진 환자 곁에 아무도 없다. 멀어지는 발소리와 깜박이는 비상등.', banner: '⏱ 가슴압박 없이 시간이 흐릅니다',
      lines: [['', '(멀어지는 발소리)']], next: 'N14' },
    W9: { type: 'video', title: '감전', clips: ['media/clip-f2037bf9b4.mp4', 'media/clip-e23db8486b.mp4'], wrong: true,
      desc: '압박하던 일반인이 충격을 받고 뒤로 튕겨 나가 젖은 바닥에 쓰러진다.',
      lines: [['행인', '으악! 사람이 쓰러졌어요!']], next: 'END', ending: 'END-E' },

    ENDB_CLIP: { type: 'video', title: '서둘러 이송', clips: ['media/clip-5602fad8c9.mp4'],
      desc: '눈을 감은 환자를 구조대가 서둘러 들것에 올려 터널 밖으로 달려 나간다.',
      lines: [['119', '의식이 없습니다. 바로 이송합니다!']], next: 'END' },
    ENDC_CLIP: { type: 'video', title: '소생 실패', clips: ['media/clip-0b26640f2d.mp4', 'media/clip-8a7f7ce9fa.mp4'],
      desc: 'AED가 "제세동이 필요하지 않습니다"라고 말한다. 구조대가 도착해 처치를 이어받고, 간호사는 고개를 숙인다.',
      overlay: 'aed-noshock',
      lines: [['AED', '제세동이 필요하지 않습니다. 가슴압박을 계속하십시오.']], next: 'END' }
  },

  endings: {
    'END-A': { label: '최선의 소생', verdict: 'correct', msg: '침착한 판단과 협력이 생명을 살렸습니다.' },
    'END-B': { label: '지연된 소생', verdict: 'partial', msg: 'ROSC는 되었지만, 지체된 시간만큼 뇌 손상 위험이 커졌습니다.' },
    'END-C': { label: '소생 실패', verdict: 'critical', msg: '심정지 후 1분이 지날 때마다 생존율이 크게 떨어집니다.' },
    'END-D': { label: '구조자 부상', verdict: 'critical', msg: '구조자가 환자가 되면 아무도 구할 수 없습니다.' },
    'END-E': { label: '2차 사고(감전)', verdict: 'critical', msg: '제세동 직전 "모두 떨어지세요"는 생명을 지키는 확인입니다.' }
  },

  closing: [
    '재난현장에서는 자신의 안전을 가장 먼저 확보합니다.',
    'START 분류를 통해 다수사상자를 신속하게 분류합니다.',
    '당뇨병 환자는 혈당을 확인하고, 처방과 의료지도에 따라 안전하게 인슐린을 투여한 뒤 저혈당을 관찰합니다.',
    '심정지 환자는 즉시 CPR과 AED를 시행합니다.',
    '정확한 SBAR 인계는 환자의 생존율을 높입니다.',
    '침착한 판단과 협력은 생명을 살리는 가장 중요한 시작입니다.'
  ]
};

window.CLIP_NAMES = {"media/clip-55e283a2ce.mp4":"Seedance 2_5 - Scene 1_수정.mp4","media/clip-5098664f21.mp4":"N01-2.mp4","media/clip-d3853b35b4.mp4":"N02-1_0-6초.mp4","media/clip-2001780c10.mp4":"N02-2.mp4","media/clip-b0dc1a119a.mp4":"N02-4.mp4","media/clip-e09d0a3224.mp4":"N03-1.mp4","media/clip-73b3606464.mp4":"N03-2.mp4","media/clip-a726da20ca.mp4":"N03-3.mp4","media/clip-33ef1ea732.mp4":"N04-1.mp4","media/clip-6d1a28d877.mp4":"N04-2.mp4","media/clip-ad3c7e7ce4.mp4":"N05-1.mp4","media/clip-4b5287a361.mp4":"N05-2.mp4","media/clip-3f1c0ec0d7.mp4":"N05-3.mp4","media/clip-29c6b141ce.mp4":"N06-1.mp4","media/clip-753bc9d819.mp4":"N06-2.mp4","media/clip-8fa478aa81.mp4":"N06-3.mp4","media/clip-a704d2305b.mp4":"N06-4.mp4","media/clip-8e66e2158a.mp4":"N07-1.mp4","media/clip-568779b569.mp4":"N07-2.mp4","media/clip-4a464807f6.mp4":"N07-3.mp4","media/clip-34a136fe7d.mp4":"D1-1.mp4","media/clip-0fb812a294.mp4":"D1-2.mp4","media/clip-a70c06de22.mp4":"D2-1.mp4","media/clip-4347051409.mp4":"D2-2.mp4","media/clip-50fddadff1.mp4":"D2-3.mp4","media/clip-789e701d4e.mp4":"D3-1.mp4","media/clip-b79f6013ff.mp4":"D3-2.mp4","media/clip-e6c0644ab3.mp4":"D4-1.mp4","media/clip-55fd9ec4fb.mp4":"D4-2.mp4","media/clip-798abeb313.mp4":"D4-3.mp4","media/clip-edbe72182a.mp4":"N08-1.mp4","media/clip-1eea9c6ef4.mp4":"N09-1.mp4","media/clip-59808712b9.mp4":"N09-2.mp4","media/clip-d578cdceec.mp4":"N09-3.mp4","media/clip-1f9609e30a.mp4":"N10-1.mp4","media/clip-513f35fd7c.mp4":"N10-2.mp4","media/clip-afae6c75db.mp4":"N11-1.mp4","media/clip-b75472f8d2.mp4":"N11-2.mp4","media/clip-1fe5550109.mp4":"N12-1.mp4","media/clip-214263beff.mp4":"N12-2.mp4","media/clip-6c315856d1.mp4":"N13.mp4","media/clip-847d184f88.mp4":"N14-1.mp4","media/clip-db88789196.mp4":"N14-2.mp4","media/clip-0598226282.mp4":"N14-3.mp4","media/clip-2004ea4054.mp4":"N14-4.mp4","media/clip-0bc7d6e5d5.mp4":"N15-1_패드그림.mp4","media/clip-54e3b5f4be.mp4":"N15-2.mp4","media/clip-a6048fc785.mp4":"N16-1.mp4","media/clip-d974e06fea.mp4":"N16-2.mp4","media/clip-ff991cbdab.mp4":"N17.mp4","media/clip-a1d860e578.mp4":"N18-1.mp4","media/clip-009432af72.mp4":"N18-2.mp4","media/clip-f11d75f1b5.mp4":"END-B_1.mp4","media/clip-aab17e0dfe.mp4":"D5-1.mp4","media/clip-daaa9ea492.mp4":"D5-2.mp4","media/clip-16f35ad265.mp4":"D6_1.mp4","media/clip-740c76659e.mp4":"D6_2.mp4","media/clip-14231f3323.mp4":"N19-1_1.mp4","media/clip-7de545d495.mp4":"N19-1_2.mp4","media/clip-75da665a04.mp4":"N19-2.mp4","media/clip-54fd5b36c4.mp4":"N19-3.mp4","media/clip-3add394e15.mp4":"W1_1.mp4","media/clip-d72f5f2b84.mp4":"W2.mp4","media/clip-e8397a2aa1.mp4":"W3.mp4","media/clip-29a2dd1e42.mp4":"W4.mp4","media/clip-b37469c8fe.mp4":"W5.mp4","media/clip-3e4e4ca4a6.mp4":"W6_1.mp4","media/clip-5b40504fba.mp4":"W6_2.mp4","media/clip-17dadd007f.mp4":"W10.mp4","media/clip-0b7758226a.mp4":"W11.mp4","media/clip-77a8c0f9f4.mp4":"W7.mp4","media/clip-e686dc524b.mp4":"W8.mp4","media/clip-f2037bf9b4.mp4":"W9.mp4","media/clip-e23db8486b.mp4":"END-E.mp4","media/clip-5602fad8c9.mp4":"END-B_2.mp4","media/clip-0b26640f2d.mp4":"END-C_1.mp4","media/clip-8a7f7ce9fa.mp4":"END-C_2.mp4"};
