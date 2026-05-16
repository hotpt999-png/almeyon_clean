import { useState, useRef } from "react";

const TEMPLATES = {
  money: {
    label: "돈 못 받았을 때", icon: "💸", desc: "미수금·대여금 반환 청구",
    laws: "민법 제387조(이행지체의 효과), 제397조(금전채무불이행에 대한 특칙), 제603조(차주의 반환의무)",
    fields: [
      { key: "incidentDate", label: "거래·대여 날짜", placeholder: "예: 2025년 3월 15일" },
      { key: "loanReason", label: "왜 돈을 줬는지", placeholder: "예: 물품 구매 대금으로" },
    ],
    generate: (f) => `내  용  증  명  서\n\n보내는 사람: ${f.senderName}\n주          소: ${f.senderAddress}\n연  락  처: ${f.senderPhone}\n\n받는 사람: ${f.receiverName}\n주          소: ${f.receiverAddress || "○○○"}\n\n귀하에게 아래와 같이 통지합니다.\n\n1. 사실 관계\n\n본인(${f.senderName})은 ${f.incidentDate || "○○○"}에 귀하(${f.receiverName})에게 금 ${f.amount || "○○○"}원을 ${f.loanReason || "○○○"}하였으나, 귀하는 현재까지 이를 반환하지 않고 있습니다.\n\n${f.incident}\n\n2. 법적 근거\n\n민법 제387조(이행지체의 효과), 제397조(금전채무불이행에 대한 특칙), 제603조(차주의 반환의무)에 의거하여 귀하는 본인에게 위 금원을 반환할 의무가 있습니다.\n\n3. 요구 사항\n\n${f.demand}을 요청드리며, ${f.dueDate || "본 통지 수령일로부터 7일"}까지 이행하여 주시기 바랍니다.\n\n4. 미이행 시 조치\n\n위 기한 내에 이행하지 않을 경우, 지급명령 신청 및 민사소송 제기 등 모든 법적 조치를 취할 것임을 통지합니다.\n\n발신일: ${f.today}\n위 발신인: ${f.senderName} (인)`
  },
  contract: {
    label: "계약 해지·환불", icon: "📋", desc: "계약 취소 및 환불 요청",
    laws: "민법 제543조(해지·해제권), 제548조(해제의 효과·원상회복의무), 전자상거래 등에서의 소비자보호에 관한 법률 제17조(청약의 철회)",
    fields: [
      { key: "contractDate", label: "계약 체결일", placeholder: "예: 2025년 4월 1일" },
      { key: "contractContent", label: "계약 내용", placeholder: "예: 온라인 강의 수강권 구매" },
      { key: "cancelReason", label: "해지·환불 사유", placeholder: "예: 계약 내용과 다른 서비스 제공" },
    ],
    generate: (f) => `내  용  증  명  서\n\n보내는 사람: ${f.senderName}\n주          소: ${f.senderAddress}\n연  락  처: ${f.senderPhone}\n\n받는 사람: ${f.receiverName}\n주          소: ${f.receiverAddress || "○○○"}\n\n귀하에게 아래와 같이 통지합니다.\n\n1. 사실 관계\n\n본인(${f.senderName})은 ${f.contractDate || "○○○"}에 귀하(${f.receiverName})와 ${f.contractContent || "○○○"}에 관한 계약을 체결하였습니다.\n\n${f.incident}\n\n계약 해지 사유: ${f.cancelReason || "○○○"}\n\n2. 법적 근거\n\n민법 제543조(해지·해제권), 제548조(해제의 효과·원상회복의무) 및 전자상거래 등에서의 소비자보호에 관한 법률 제17조(청약의 철회)에 의거하여 본인은 위 계약을 해지함을 통지합니다.\n\n3. 요구 사항\n\n${f.demand}을 요청드리며, ${f.dueDate || "본 통지 수령일로부터 7일"}까지 이행하여 주시기 바랍니다.\n\n4. 미이행 시 조치\n\n위 기한 내에 이행하지 않을 경우, 소비자분쟁조정 신청 및 민사소송 제기 등 법적 조치를 취할 것임을 통지합니다.\n\n발신일: ${f.today}\n위 발신인: ${f.senderName} (인)`
  },
  rent: {
    label: "임대차 분쟁", icon: "🏠", desc: "보증금 반환·계약 해지",
    laws: "주택임대차보호법 제3조(대항력 등), 제4조(임대차기간 등), 민법 제618조(임대차의 의의), 제654조(준용규정)",
    fields: [
      { key: "contractDate", label: "임대차 계약일", placeholder: "예: 2023년 6월 1일" },
      { key: "moveOutDate", label: "계약 만료(이사) 날짜", placeholder: "예: 2025년 5월 31일" },
      { key: "depositType", label: "보증금 종류", placeholder: "예: 전세 보증금, 월세 보증금" },
    ],
    generate: (f) => `내  용  증  명  서\n\n보내는 사람(임차인): ${f.senderName}\n주          소: ${f.senderAddress}\n연  락  처: ${f.senderPhone}\n\n받는 사람(임대인): ${f.receiverName}\n주          소: ${f.receiverAddress || "○○○"}\n\n귀하에게 아래와 같이 통지합니다.\n\n1. 사실 관계\n\n본인(${f.senderName})은 ${f.contractDate || "○○○"}에 귀하(${f.receiverName})와 ${f.senderAddress} 소재 부동산에 대하여 ${f.depositType || "보증금"} 금 ${f.amount || "○○○"}원에 임대차 계약을 체결하였으며, ${f.moveOutDate || "○○○"}에 계약이 만료되어 퇴거 완료하였습니다.\n\n${f.incident}\n\n2. 법적 근거\n\n주택임대차보호법 제3조, 제4조 및 민법 제618조에 의거하여 귀하는 임대차 계약 종료 시 보증금을 즉시 반환할 의무가 있습니다.\n\n3. 요구 사항\n\n${f.demand}을 요청드리며, ${f.dueDate || "본 통지 수령일로부터 7일"}까지 이행하여 주시기 바랍니다.\n\n4. 미이행 시 조치\n\n위 기한 내에 이행하지 않을 경우, 임차권등기명령 신청, 보증금반환청구 소송 등 법적 조치를 취할 것임을 통지합니다.\n\n발신일: ${f.today}\n위 발신인: ${f.senderName} (인)`
  },
  product: {
    label: "제품·서비스 불량", icon: "📦", desc: "하자 보수 또는 환불",
    laws: "민법 제580조(매도인의 하자담보책임), 제581조(종류매매와 하자담보책임), 소비자기본법 제8조(안전의 기준)",
    fields: [
      { key: "purchaseDate", label: "구매일", placeholder: "예: 2025년 4월 10일" },
      { key: "productName", label: "제품·서비스명", placeholder: "예: LG 냉장고, 인테리어 시공" },
      { key: "defectContent", label: "하자·불량 내용", placeholder: "예: 구매 3일 후 작동 불량 발생" },
    ],
    generate: (f) => `내  용  증  명  서\n\n보내는 사람: ${f.senderName}\n주          소: ${f.senderAddress}\n연  락  처: ${f.senderPhone}\n\n받는 사람: ${f.receiverName}\n주          소: ${f.receiverAddress || "○○○"}\n\n귀하에게 아래와 같이 통지합니다.\n\n1. 사실 관계\n\n본인(${f.senderName})은 ${f.purchaseDate || "○○○"}에 귀하(${f.receiverName})로부터 ${f.productName || "○○○"}을(를) 금 ${f.amount || "○○○"}원에 구매하였습니다.\n\n하자·불량 내용: ${f.defectContent || "○○○"}\n\n${f.incident}\n\n2. 법적 근거\n\n민법 제580조(매도인의 하자담보책임), 제581조(종류매매와 하자담보책임) 및 소비자기본법 제8조에 의거하여 귀하는 위 하자에 대한 책임을 부담합니다.\n\n3. 요구 사항\n\n${f.demand}을 요청드리며, ${f.dueDate || "본 통지 수령일로부터 14일"}까지 이행하여 주시기 바랍니다.\n\n4. 미이행 시 조치\n\n위 기한 내에 이행하지 않을 경우, 한국소비자원 분쟁조정 신청 및 민사소송 제기 등 법적 조치를 취할 것임을 통지합니다.\n\n발신일: ${f.today}\n위 발신인: ${f.senderName} (인)`
  },
  harassment: {
    label: "괴롭힘·명예훼손", icon: "🚫", desc: "행위 중단 및 손해배상",
    laws: "민법 제750조(불법행위의 내용), 제764조(명예훼손의 특칙), 형법 제307조(명예훼손)",
    fields: [
      { key: "harassDate", label: "최초 발생일", placeholder: "예: 2025년 3월 1일" },
      { key: "harassType", label: "행위 유형", placeholder: "예: SNS 허위사실 유포, 직장 내 괴롭힘" },
      { key: "damage", label: "피해 내용", placeholder: "예: 직장 내 평판 훼손, 정신적 고통" },
    ],
    generate: (f) => `내  용  증  명  서\n\n보내는 사람: ${f.senderName}\n주          소: ${f.senderAddress}\n연  락  처: ${f.senderPhone}\n\n받는 사람: ${f.receiverName}\n주          소: ${f.receiverAddress || "○○○"}\n\n귀하에게 아래와 같이 통지합니다.\n\n1. 사실 관계\n\n귀하(${f.receiverName})는 ${f.harassDate || "○○○"}부터 본인(${f.senderName})에게 아래와 같은 행위를 지속하고 있습니다.\n\n행위 유형: ${f.harassType || "○○○"}\n피해 내용: ${f.damage || "○○○"}\n\n${f.incident}\n\n2. 법적 근거\n\n민법 제750조(불법행위의 내용), 제764조(명예훼손의 특칙) 및 형법 제307조(명예훼손)에 의거하여 귀하의 행위는 불법행위에 해당합니다.\n\n3. 요구 사항\n\n${f.demand}을 요청드리며, ${f.dueDate || "본 통지 수령일 즉시"}부터 위 행위를 중단하여 주시기 바랍니다.\n\n4. 미이행 시 조치\n\n위 요구에 응하지 않을 경우, 형사고소 및 민사상 손해배상 청구 소송을 제기할 것임을 통지합니다.\n\n발신일: ${f.today}\n위 발신인: ${f.senderName} (인)`
  },
  work: {
    label: "임금·산재 분쟁", icon: "👷", desc: "체불임금 지급 요청",
    laws: "근로기준법 제36조(금품 청산), 제43조(임금 지급), 제109조(벌칙)",
    fields: [
      { key: "workPeriod", label: "근무 기간", placeholder: "예: 2024년 1월 ~ 2025년 3월" },
      { key: "unpaidPeriod", label: "미지급 기간", placeholder: "예: 2025년 2월, 3월분 임금" },
      { key: "position", label: "직위·직책", placeholder: "예: 영업사원, 일용직 근로자" },
    ],
    generate: (f) => `내  용  증  명  서\n\n보내는 사람(근로자): ${f.senderName}\n주          소: ${f.senderAddress}\n연  락  처: ${f.senderPhone}\n\n받는 사람(사용자): ${f.receiverName}\n주          소: ${f.receiverAddress || "○○○"}\n\n귀하에게 아래와 같이 통지합니다.\n\n1. 사실 관계\n\n본인(${f.senderName})은 ${f.workPeriod || "○○○"} 기간 동안 귀하(${f.receiverName})의 사업장에서 ${f.position || "근로자"}로 근무하였습니다.\n\n미지급 기간: ${f.unpaidPeriod || "○○○"}\n체불 임금액: 금 ${f.amount || "○○○"}원\n\n${f.incident}\n\n2. 법적 근거\n\n근로기준법 제36조(금품 청산), 제43조(임금 지급)에 의거하여 사용자는 근로자에게 임금을 지급할 의무가 있으며, 이를 위반할 경우 동법 제109조에 따라 3년 이하의 징역 또는 3천만원 이하의 벌금에 처해질 수 있습니다.\n\n3. 요구 사항\n\n${f.demand}을 요청드리며, ${f.dueDate || "본 통지 수령일로부터 5일"}까지 이행하여 주시기 바랍니다.\n\n4. 미이행 시 조치\n\n위 기한 내에 이행하지 않을 경우, 관할 노동청 진정 및 형사고발, 민사소송 제기 등 모든 법적 조치를 취할 것임을 통지합니다.\n\n발신일: ${f.today}\n위 발신인: ${f.senderName} (인)`
  },
  traffic: {
    label: "교통사고", icon: "🚗", desc: "손해배상 및 합의 요청",
    laws: "자동차손해배상 보장법 제3조(자동차보유자의 손해배상책임), 민법 제750조(불법행위의 내용), 제751조(재산이외의 손해의 배상)",
    fields: [
      { key: "accidentDate", label: "사고 발생일", placeholder: "예: 2025년 5월 10일" },
      { key: "accidentPlace", label: "사고 장소", placeholder: "예: 서울시 강남구 테헤란로 교차로" },
      { key: "injuryContent", label: "부상 내용", placeholder: "예: 경추 염좌, 요추 부상 (전치 4주)" },
    ],
    generate: (f) => `손  해  배  상  청  구  서\n\n청구인(피해자): ${f.senderName}\n주          소: ${f.senderAddress}\n연  락  처: ${f.senderPhone}\n\n피청구인(가해자): ${f.receiverName}\n주          소: ${f.receiverAddress || "○○○"}\n\n귀하에게 아래와 같이 손해배상을 청구합니다.\n\n1. 사고 내용\n\n사고 일시: ${f.accidentDate || "○○○"}\n사고 장소: ${f.accidentPlace || "○○○"}\n부상 내용: ${f.injuryContent || "○○○"}\n\n${f.incident}\n\n2. 법적 근거\n\n자동차손해배상 보장법 제3조에 의거하여 자기를 위하여 자동차를 운행하는 자는 그 운행으로 인하여 타인에게 발생한 손해를 배상할 책임이 있습니다. 민법 제750조(불법행위), 제751조(재산이외의 손해배상)에 의거하여 위자료를 포함한 모든 손해에 대한 배상 의무가 있습니다.\n\n3. 청구 내용\n\n${f.demand}을 청구하며, ${f.dueDate || "본 통지 수령일로부터 14일"}까지 성실히 협의하여 주시기 바랍니다.\n\n4. 미이행 시 조치\n\n위 기한 내에 합의가 이루어지지 않을 경우, 민사소송 제기 및 필요 시 형사고소 등 모든 법적 조치를 취할 것임을 통지합니다.\n\n발신일: ${f.today}\n위 청구인: ${f.senderName} (인)`
  },
  divorce: {
    label: "이혼·가사", icon: "💔", desc: "위자료·양육권·재산분할",
    laws: "민법 제840조(재판상 이혼원인), 제839조의2(재산분할청구권), 제843조(준용규정), 제909조(친권자)",
    fields: [
      { key: "marriageDate", label: "혼인 신고일", placeholder: "예: 2015년 5월 1일" },
      { key: "divorceReason", label: "이혼 사유", placeholder: "예: 배우자의 부정행위, 악의적 유기" },
      { key: "childrenInfo", label: "자녀 현황", placeholder: "예: 자녀 1명 (10세), 자녀 없음" },
    ],
    generate: (f) => `내  용  증  명  서\n\n보내는 사람: ${f.senderName}\n주          소: ${f.senderAddress}\n연  락  처: ${f.senderPhone}\n\n받는 사람: ${f.receiverName}\n주          소: ${f.receiverAddress || "○○○"}\n\n귀하에게 아래와 같이 통지합니다.\n\n1. 사실 관계\n\n본인(${f.senderName})과 귀하(${f.receiverName})는 ${f.marriageDate || "○○○"}에 혼인 신고를 마쳤으나, 아래와 같은 사유로 혼인 관계를 유지하기 어려운 상황에 이르렀습니다.\n\n이혼 사유: ${f.divorceReason || "○○○"}\n자녀 현황: ${f.childrenInfo || "○○○"}\n\n${f.incident}\n\n2. 법적 근거\n\n민법 제840조(재판상 이혼원인) 및 제839조의2(재산분할청구권)에 의거하여 본인은 이혼 및 위자료, 재산분할, 양육권 등을 청구할 권리가 있습니다.\n\n3. 요구 사항\n\n${f.demand}을 요청드리며, ${f.dueDate || "본 통지 수령일로부터 14일"}까지 협의 의사를 밝혀 주시기 바랍니다.\n\n4. 미이행 시 조치\n\n성실한 협의가 이루어지지 않을 경우, 가정법원에 이혼 소송을 제기할 것임을 통지합니다.\n\n발신일: ${f.today}\n위 발신인: ${f.senderName} (인)`
  },
  criminal: {
    label: "형사·고소", icon: "⚖️", desc: "고소장 작성 (경찰 제출용)",
    laws: "형사소송법 제223조(고소권자), 제234조(고발), 형법 제2조(국내범)",
    fields: [
      { key: "crimeDate", label: "범죄 발생일", placeholder: "예: 2025년 4월 15일" },
      { key: "crimeType", label: "범죄 유형", placeholder: "예: 사기, 폭행, 협박, 횡령" },
      { key: "evidence", label: "주요 증거", placeholder: "예: 카카오톡 캡처, 계좌이체 내역, 목격자" },
    ],
    generate: (f) => `고          소          장\n\n고소인: ${f.senderName}\n주  소: ${f.senderAddress}\n연락처: ${f.senderPhone}\n\n피고소인: ${f.receiverName}\n주     소: ${f.receiverAddress || "○○○"}\n\n위 고소인은 피고소인을 아래와 같이 고소합니다.\n\n1. 고소 취지\n\n피고소인 ${f.receiverName}을(를) ${f.crimeType || "○○○"} 혐의로 고소하오니 엄중히 수사하여 처벌하여 주시기 바랍니다.\n\n2. 범죄 사실\n\n범죄 일시: ${f.crimeDate || "○○○"}\n범죄 유형: ${f.crimeType || "○○○"}\n주요 증거: ${f.evidence || "○○○"}\n\n${f.incident}\n\n3. 고소 이유\n\n${f.demand}\n\n4. 증거 자료\n\n본 고소장 제출 시 관련 증거 자료를 첨부합니다.\n\n위 고소 내용은 모두 사실임을 확인합니다.\n\n${f.today}\n고소인: ${f.senderName} (인)\n\n관할 경찰서장 귀중`
  },
  admin: {
    label: "관공서·행정 불복", icon: "🏛️", desc: "행정심판·민원 이의신청",
    laws: "행정심판법 제3조(행정심판의 대상), 행정소송법 제19조(취소소송의 대상), 민원 처리에 관한 법률 제35조(거부처분에 대한 이의신청)",
    fields: [
      { key: "agencyName", label: "해당 기관명", placeholder: "예: ○○시청, ○○구청, ○○세무서" },
      { key: "disposalDate", label: "처분·결정 날짜", placeholder: "예: 2025년 4월 20일" },
      { key: "disposalContent", label: "처분·결정 내용", placeholder: "예: 허가 거부, 민원 무처리, 과태료 부과" },
    ],
    generate: (f) => `행  정  처  분  이  의  신  청  서\n\n신청인: ${f.senderName}\n주  소: ${f.senderAddress}\n연락처: ${f.senderPhone}\n\n피신청기관: ${f.receiverName || f.agencyName || "○○○"}\n\n위 신청인은 아래와 같이 이의를 신청합니다.\n\n1. 처분 내용\n\n처분 기관: ${f.agencyName || "○○○"}\n처분 일자: ${f.disposalDate || "○○○"}\n처분 내용: ${f.disposalContent || "○○○"}\n\n${f.incident}\n\n2. 이의 신청 이유\n\n행정심판법 제3조에 의거하여 행정청의 위법·부당한 처분에 대해 이의를 신청합니다.\n\n${f.demand}\n\n3. 신청 취지\n\n위 처분을 취소·변경하여 주시기 바랍니다.\n\n4. 불수용 시 조치\n\n본 이의신청이 수용되지 않을 경우, 행정심판 청구 및 행정소송 제기 등 모든 법적 조치를 취할 것임을 통지합니다.\n\n${f.today}\n위 신청인: ${f.senderName} (인)\n\n${f.agencyName || "해당 기관"} 귀중`
  },
  transit: {
    label: "대중교통 사고", icon: "🚌", desc: "버스·택시·지하철 부상",
    laws: "자동차손해배상 보장법 제3조(자동차보유자의 손해배상책임), 여객자동차운수사업법 제19조 제1항(사상자 발생 시 운송사업자 조치 의무), 민법 제750조(불법행위의 내용)",
    notice: "※ 버스 공제조합: 1588-4784 / 택시 공제조합: 1588-7049\n플랫폼 이용료는 무료입니다. 우체국 발송비 등 실제 절차 비용은 별도입니다.",
    fields: [
      { key: "transitType", label: "교통수단 종류", placeholder: "예: 시내버스, 택시, 지하철, KTX" },
      { key: "accidentDate", label: "사고 발생일", placeholder: "예: 2025년 5월 12일" },
      { key: "injuryContent", label: "부상 내용", placeholder: "예: 급정거로 인한 요추 부상, 낙상으로 인한 골절" },
    ],
    generate: (f) => `손  해  배  상  청  구  서\n\n청구인(피해자): ${f.senderName}\n주          소: ${f.senderAddress}\n연  락  처: ${f.senderPhone}\n\n피청구인(운송사업자): ${f.receiverName}\n주          소: ${f.receiverAddress || "○○○"}\n\n귀하에게 아래와 같이 손해배상을 청구합니다.\n\n1. 사고 내용\n\n교통수단: ${f.transitType || "○○○"}\n사고 일시: ${f.accidentDate || "○○○"}\n부상 내용: ${f.injuryContent || "○○○"}\n\n${f.incident}\n\n2. 법적 근거\n\n자동차손해배상 보장법 제3조에 의거하여 운행자는 운행으로 인하여 타인에게 발생한 손해를 배상할 책임이 있습니다. 여객자동차운수사업법 제19조 제1항에 의거하여 사상자가 발생한 경우 운송사업자는 신속히 필요한 조치를 하여야 합니다.\n\n3. 청구 내용\n\n${f.demand}을 청구하며, ${f.dueDate || "본 통지 수령일로부터 7일"}까지 공제조합을 통한 성실한 보상 처리를 요청합니다.\n\n※ 자비 치료비 포함 전액 소급 청구 가능합니다.\n\n4. 미이행 시 조치\n\n성실한 처리가 이루어지지 않을 경우, 국토교통부 교통민원24 신고(1588-2100) 및 민사소송 제기 등 법적 조치를 취할 것임을 통지합니다.\n\n발신일: ${f.today}\n위 청구인: ${f.senderName} (인)`
  },
  school: {
    label: "학교폭력", icon: "🏫", desc: "피해학생 보호 및 조치 요구",
    laws: "학교폭력예방 및 대책에 관한 법률 제16조(피해학생의 보호), 제17조(가해학생에 대한 조치), 제19조 제2항(학교장의 축소·은폐 금지), 제20조(학교폭력의 신고의무)",
    notice: "※ 보호자(부모) 명의로 작성합니다.\n심의위원회는 학교 동의 없이 교육지원청에 직접 신청 가능합니다.\n학교폭력 신고: 117",
    fields: [
      { key: "violenceDate", label: "학교폭력 발생일", placeholder: "예: 2025년 4월 1일부터 현재" },
      { key: "violenceType", label: "폭력 유형", placeholder: "예: 신체폭력, 언어폭력, 사이버폭력, 따돌림" },
      { key: "schoolName", label: "학교명", placeholder: "예: ○○중학교" },
    ],
    generate: (f) => `학교폭력 피해 학생 보호 요청 및 가해학생 조치 요구서\n\n보내는 사람(보호자): ${f.senderName}\n주          소: ${f.senderAddress}\n연  락  처: ${f.senderPhone}\n\n받는 사람: ${f.receiverName || f.schoolName + " 학교장" || "학교장"}\n학  교  명: ${f.schoolName || "○○○"}\n\n아래와 같이 학교폭력 피해 사실을 통보하고 법적 조치를 요청합니다.\n\n1. 피해 사실\n\n발생 기간: ${f.violenceDate || "○○○"}\n폭력 유형: ${f.violenceType || "○○○"}\n\n${f.incident}\n\n2. 법적 근거\n\n학교폭력예방 및 대책에 관한 법률 제16조에 의거하여 학교의 장은 피해학생을 즉시 보호하여야 하며, 제17조에 의거하여 가해학생에 대한 적절한 조치를 하여야 합니다. 또한 동법 제19조 제2항에 의거하여 학교의 장은 학교폭력을 축소 또는 은폐해서는 아니 됩니다.\n\n3. 요구 사항\n\n${f.demand}을 요청드리며, ${f.dueDate || "본 통지 수령일로부터 7일"}까지 공식적인 조치 결과를 서면으로 통보하여 주시기 바랍니다.\n\n4. 미이행 시 조치\n\n조치가 이루어지지 않거나 축소·은폐가 의심되는 경우, 교육지원청 학교폭력대책심의위원회에 직접 신청하고 교육청·교육부에 민원을 제기할 것임을 통지합니다.\n\n${f.today}\n위 보호자: ${f.senderName} (인)\n\n${f.schoolName || "해당 학교"} 학교장 귀중`
  },
  class: {
    label: "집단소송 모집", icon: "👥", desc: "동일 피해자 집결·공동 대응",
    laws: "소비자기본법 제68조(집단분쟁조정), 민사소송법 제65조(공동소송인의 추가)",
    notice: "※ 집단분쟁조정은 50인 이상 동일 피해자가 필요합니다.\n알면이긴다 커뮤니티에서 같은 피해자를 찾아 함께 신청할 수 있습니다.\n한국소비자원 집단분쟁조정 신청: 1372",
    fields: [
      { key: "damageCompany", label: "피해 기업·기관명", placeholder: "예: ○○건설, ○○보험, ○○학원" },
      { key: "damageType", label: "피해 유형", placeholder: "예: 허위 광고로 인한 집단 피해" },
      { key: "victimCount", label: "예상 피해자 수", placeholder: "예: 50명 이상, 수백 명 추정" },
    ],
    generate: (f) => `집단분쟁조정 신청 및 공동 대응 통보서\n\n신청인 대표: ${f.senderName}\n연  락  처: ${f.senderPhone}\n\n피신청인: ${f.receiverName || f.damageCompany || "○○○"}\n\n아래와 같이 집단 피해 사실을 통보하고 공동 대응을 안내합니다.\n\n1. 집단 피해 현황\n\n피해 기업·기관: ${f.damageCompany || "○○○"}\n피해 유형: ${f.damageType || "○○○"}\n예상 피해자: ${f.victimCount || "50인 이상"}\n\n${f.incident}\n\n2. 법적 근거\n\n소비자기본법 제68조에 의거하여 동일·유사한 피해를 입은 50인 이상의 소비자는 한국소비자원에 집단분쟁조정을 신청할 수 있습니다. 피해자들이 집결하면 민사소송법 제65조에 의거한 공동소송으로도 진행이 가능합니다.\n\n3. 공동 대응 절차\n\n① 동일 피해자 50인 이상 집결\n② 한국소비자원 집단분쟁조정 신청 (1372)\n③ 조정 불성립 시 공동소송 제기\n④ 언론 제보를 통한 사회적 압박 병행\n\n4. 요구 사항\n\n${f.demand}\n\n${f.today}\n신청인 대표: ${f.senderName} (인)`
  },
};

const AMOUNT_TYPES = ["money","rent","work","contract","product","traffic","transit","divorce"];
const STEPS = ["유형 선택", "증거 확인", "내용 입력", "발송 방법", "완료"];

export default function App() {
  const [step, setStep] = useState(0);
  const [caseType, setCaseType] = useState(null);
  const [files, setFiles] = useState([]);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisNote, setAnalysisNote] = useState("");
  const [form, setForm] = useState({
    senderName:"", senderAddress:"", senderPhone:"",
    receiverName:"", receiverAddress:"",
    amount:"", dueDate:"", incident:"", demand:"",
    incidentDate:"", loanReason:"", contractDate:"", contractContent:"",
    cancelReason:"", moveOutDate:"", depositType:"", purchaseDate:"",
    productName:"", defectContent:"", harassDate:"", harassType:"",
    damage:"", workPeriod:"", unpaidPeriod:"", position:"",
    accidentDate:"", accidentPlace:"", injuryContent:"",
    marriageDate:"", divorceReason:"", childrenInfo:"",
    crimeDate:"", crimeType:"", evidence:"",
    agencyName:"", disposalDate:"", disposalContent:"",
    transitType:"", violenceDate:"", violenceType:"", schoolName:"",
    damageCompany:"", damageType:"", victimCount:""
  });
  const [sendMethod, setSendMethod] = useState(null);
  const [result, setResult] = useState("");
  const [copied, setCopied] = useState(false);
  const [focused, setFocused] = useState(null);
  const fileRef = useRef();

  const sel = TEMPLATES[caseType];
  const today = new Date().toLocaleDateString('ko-KR', { year:'numeric', month:'long', day:'numeric' });
  const canNext = form.senderName && form.receiverName && form.incident && form.demand;

  const toBase64 = f => new Promise((res,rej) => { const r=new FileReader(); r.onload=()=>res(r.result.split(",")[1]); r.onerror=rej; r.readAsDataURL(f); });
  const getMT = f => f.type || (f.name.match(/\.jpe?g$/i)?"image/jpeg":f.name.match(/\.png$/i)?"image/png":"image/jpeg");

  const handleFileAdd = async e => {
    const picked = Array.from(e.target.files||[]); if (!picked.length) return;
    const nf = await Promise.all(picked.map(async f => ({ name:f.name, base64:await toBase64(f), mediaType:getMT(f), preview:f.type?.startsWith("image/")?URL.createObjectURL(f):null })));
    setFiles(p=>[...p,...nf]); e.target.value="";
  };

  const handleAnalyze = async () => {
    if (!files.length) { setStep(2); return; }
    setAnalyzing(true);
    try {
      const imgs = files.filter(f=>f.mediaType.startsWith("image/"));
      if (!imgs.length) { setAnalysisNote("⚠️ 이미지가 없어요. 직접 입력해주세요."); setAnalyzing(false); setStep(2); return; }
      const content = [
        ...imgs.map(f=>({ type:"image", source:{ type:"base64", media_type:f.mediaType, data:f.base64 } })),
        { type:"text", text:`이미지에서 텍스트를 인식하여 아래 JSON 형식으로만 추출하세요.\n법적 판단이나 해석 없이, 이미지에 보이는 텍스트 내용만 그대로 추출하세요.\n없는 정보는 빈 문자열로 두세요.\n{"senderName":"","receiverName":"","amount":"","incidentDate":"","incident":"원문 그대로","demand":""}` }
      ];
      const res = await fetch("/api/claude", {
        method:"POST", headers:{"Content-Type":"application/json"},
        body: JSON.stringify({ model:"claude-sonnet-4-20250514", max_tokens:600, messages:[{role:"user",content}] })
      });
      const data = await res.json();
      const parsed = JSON.parse((data.content?.map(b=>b.text||"").join("")||"{}").replace(/```json|```/g,"").trim());
      setForm(p=>({...p,...Object.fromEntries(Object.entries(parsed).filter(([,v])=>v))}));
      setAnalysisNote(`✅ ${imgs.length}개 이미지에서 텍스트 인식 완료`);
    } catch { setAnalysisNote("⚠️ 인식 오류. 직접 입력해주세요."); }
    setAnalyzing(false); setStep(2);
  };

  const handleGenerate = () => { setResult(sel.generate({ ...form, today })); setStep(4); };

  const handlePrint = () => {
    const w = window.open("","_blank");
    w.document.write(`<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8"><style>@page{size:A4 portrait;margin:20mm 15mm 40mm 15mm;}*{margin:0;padding:0;box-sizing:border-box;}body{font-family:'Malgun Gothic','Apple SD Gothic Neo',sans-serif;font-size:12pt;line-height:1.9;color:#000;}pre{font-family:inherit;white-space:pre-wrap;word-break:keep-all;}</style></head><body><pre>${result}</pre><script>window.onload=function(){window.print();}<\/script></body></html>`);
    w.document.close();
  };

  const reset = () => {
    setStep(0); setCaseType(null); setFiles([]); setAnalysisNote(""); setResult(""); setCopied(false); setSendMethod(null);
    setForm({ senderName:"",senderAddress:"",senderPhone:"",receiverName:"",receiverAddress:"",amount:"",dueDate:"",incident:"",demand:"",incidentDate:"",loanReason:"",contractDate:"",contractContent:"",cancelReason:"",moveOutDate:"",depositType:"",purchaseDate:"",productName:"",defectContent:"",harassDate:"",harassType:"",damage:"",workPeriod:"",unpaidPeriod:"",position:"",accidentDate:"",accidentPlace:"",injuryContent:"",marriageDate:"",divorceReason:"",childrenInfo:"",crimeDate:"",crimeType:"",evidence:"",agencyName:"",disposalDate:"",disposalContent:"",transitType:"",violenceDate:"",violenceType:"",schoolName:"",damageCompany:"",damageType:"",victimCount:"" });
  };

  const inp = id => ({ width:"100%", padding:"11px 13px", boxSizing:"border-box", background:"#0b1624", border:`1.5px solid ${focused===id?"#4a9eff":"#1a2e45"}`, borderRadius:"8px", color:"#ddeeff", fontSize:"14px", outline:"none", fontFamily:"inherit", transition:"border-color 0.2s", resize:"vertical" });
  const lbl = { display:"block", fontSize:"11px", fontWeight:"700", color:"#4a9eff", marginBottom:"5px", letterSpacing:"0.05em", textTransform:"uppercase" };
  const sec = { background:"#0a1628", border:"1px solid #1a2e45", borderRadius:"12px", padding:"16px", marginBottom:"12px" };

  return (
    <div style={{ minHeight:"100vh", background:"#060d14", color:"#ddeeff", fontFamily:"'Noto Sans KR',sans-serif" }}>
      <style>{`@keyframes spin{to{transform:rotate(360deg);}}@keyframes fadeIn{from{opacity:0;transform:translateY(8px);}to{opacity:1;transform:translateY(0);}}input::placeholder,textarea::placeholder{color:#2a4a6a;}`}</style>

      <div style={{ background:"#091220", borderBottom:"1px solid #1a2e45", padding:"16px 20px", display:"flex", alignItems:"center", gap:"10px" }}>
        <div style={{ width:"34px", height:"34px", background:"linear-gradient(135deg,#4a9eff,#0055cc)", borderRadius:"9px", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"17px" }}>⚖️</div>
        <div>
          <div style={{ fontWeight:"800", fontSize:"15px" }}>알면이긴다</div>
          <div style={{ fontSize:"10px", color:"#4a9eff" }}>Knowing is Victory!</div>
        </div>
        <div style={{ marginLeft:"auto", background:"#071428", border:"1px solid #1a3a5a", borderRadius:"20px", padding:"3px 10px", fontSize:"10px", color:"#4a9eff" }}>이용료 무료 · 13개 유형</div>
      </div>

      <div style={{ display:"flex", padding:"14px 20px 0" }}>
        {STEPS.map((s,i) => (
          <div key={i} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center" }}>
            <div style={{ display:"flex", alignItems:"center", width:"100%" }}>
              {i>0&&<div style={{ flex:1, height:"1px", background:i<=step?"#4a9eff":"#1a2e45" }}/>}
              <div style={{ width:"20px", height:"20px", borderRadius:"50%", flexShrink:0, background:i<step?"#4a9eff":i===step?"#0d3060":"#0b1624", border:`2px solid ${i<=step?"#4a9eff":"#1a2e45"}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"9px", fontWeight:"800", color:i<=step?"#fff":"#2a4a6a" }}>{i<step?"✓":i+1}</div>
              {i<STEPS.length-1&&<div style={{ flex:1, height:"1px", background:i<step?"#4a9eff":"#1a2e45" }}/>}
            </div>
            <div style={{ fontSize:"8px", color:i===step?"#4a9eff":"#2a4a6a", marginTop:"4px", whiteSpace:"nowrap" }}>{s}</div>
          </div>
        ))}
      </div>

      <div style={{ padding:"20px", maxWidth:"560px", margin:"0 auto" }}>

        {step===0&&<div style={{ animation:"fadeIn 0.3s ease" }}>
          <h2 style={{ fontSize:"19px", fontWeight:"800", marginBottom:"4px" }}>어떤 문제가 생겼나요?</h2>
          <p style={{ fontSize:"13px", color:"#2a5a8a", marginBottom:"16px" }}>13개 유형 중 선택하면 맞춤 문서를 만들어드려요 — <span style={{ color:"#4a9eff" }}>이용료 무료</span></p>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"9px", marginBottom:"14px" }}>
            {Object.entries(TEMPLATES).map(([id,c]) => (
              <div key={id} onClick={()=>setCaseType(id)} style={{ padding:"14px 12px", borderRadius:"11px", cursor:"pointer", background:caseType===id?"linear-gradient(135deg,#0d2e5e,#163d7a)":"#0a1628", border:`1.5px solid ${caseType===id?"#4a9eff":"#1a2e45"}`, transition:"all 0.2s" }}>
                <div style={{ fontSize:"22px", marginBottom:"6px" }}>{c.icon}</div>
                <div style={{ fontSize:"13px", fontWeight:"700", marginBottom:"2px" }}>{c.label}</div>
                <div style={{ fontSize:"11px", color:"#2a5a8a" }}>{c.desc}</div>
              </div>
            ))}
          </div>
          {caseType&&<div style={{ background:"#071428", border:"1px solid #1a3a5a", borderRadius:"10px", padding:"11px 13px", marginBottom:"14px" }}>
            <div style={{ fontSize:"11px", color:"#4a9eff", fontWeight:"700", marginBottom:"5px" }}>📌 적용 법조항 (국가법령정보센터 검증)</div>
            <div style={{ fontSize:"11px", color:"#7aaad0", lineHeight:"1.7" }}>{sel.laws}</div>
          </div>}
          <button onClick={()=>caseType&&setStep(1)} disabled={!caseType} style={{ width:"100%", padding:"13px", background:caseType?"linear-gradient(135deg,#4a9eff,#0055cc)":"#1a2e45", color:caseType?"#fff":"#2a4a6a", border:"none", borderRadius:"10px", fontSize:"15px", fontWeight:"800", cursor:caseType?"pointer":"not-allowed" }}>다음 →</button>
        </div>}

        {step===1&&<div style={{ animation:"fadeIn 0.3s ease" }}>
          <div style={{ display:"flex", alignItems:"center", gap:"8px", marginBottom:"4px" }}><span style={{ fontSize:"20px" }}>📎</span><h2 style={{ fontSize:"17px", fontWeight:"800" }}>증거자료 (선택)</h2></div>
          <p style={{ fontSize:"13px", color:"#2a5a8a", marginBottom:"14px" }}>카톡 캡처, 계약서 사진 등을 올리면 <span style={{ color:"#4a9eff", fontWeight:"700" }}>텍스트를 인식해서 입력을 도와드려요</span></p>
          <div onClick={()=>fileRef.current.click()} style={{ border:"2px dashed #1a3a6a", borderRadius:"14px", padding:"24px 20px", textAlign:"center", cursor:"pointer", background:"#0a1628", marginBottom:"12px" }} onMouseEnter={e=>e.currentTarget.style.borderColor="#4a9eff"} onMouseLeave={e=>e.currentTarget.style.borderColor="#1a3a6a"}>
            <div style={{ fontSize:"28px", marginBottom:"8px" }}>📂</div>
            <div style={{ fontSize:"14px", fontWeight:"700", marginBottom:"3px" }}>클릭해서 이미지 선택</div>
            <div style={{ fontSize:"11px", color:"#2a5a8a" }}>JPG · PNG</div>
          </div>
          <input ref={fileRef} type="file" multiple accept="image/*" onChange={handleFileAdd} style={{ display:"none" }}/>
          {files.length>0&&<div style={{ marginBottom:"12px" }}>
            {files.map((f,i)=>(
              <div key={i} style={{ display:"flex", alignItems:"center", gap:"10px", background:"#0a1628", border:"1px solid #1a2e45", borderRadius:"9px", padding:"9px 12px", marginBottom:"6px" }}>
                {f.preview&&<img src={f.preview} alt="" style={{ width:"40px", height:"40px", objectFit:"cover", borderRadius:"6px" }}/>}
                <div style={{ flex:1, overflow:"hidden" }}><div style={{ fontSize:"12px", fontWeight:"600", whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{f.name}</div></div>
                <button onClick={()=>setFiles(p=>p.filter((_,j)=>j!==i))} style={{ background:"transparent", border:"none", color:"#4a4a6a", fontSize:"16px", cursor:"pointer" }}>✕</button>
              </div>
            ))}
          </div>}
          <div style={{ display:"flex", gap:"9px" }}>
            <button onClick={()=>setStep(0)} style={{ flex:"0 0 64px", padding:"13px 0", background:"transparent", border:"1px solid #1a2e45", borderRadius:"10px", color:"#2a5a8a", fontSize:"13px", cursor:"pointer" }}>← 이전</button>
            {files.length>0
              ?<button onClick={handleAnalyze} disabled={analyzing} style={{ flex:1, padding:"13px", background:analyzing?"#1a2e45":"linear-gradient(135deg,#4a9eff,#0055cc)", color:"#fff", border:"none", borderRadius:"10px", fontSize:"14px", fontWeight:"800", cursor:analyzing?"not-allowed":"pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:"8px" }}>
                {analyzing?<><span style={{ width:"14px", height:"14px", border:"2px solid rgba(255,255,255,0.3)", borderTop:"2px solid #fff", borderRadius:"50%", display:"inline-block", animation:"spin 0.8s linear infinite" }}></span>인식 중...</>:"🔍 텍스트 인식 →"}
              </button>
              :<button onClick={()=>setStep(2)} style={{ flex:1, padding:"13px", background:"linear-gradient(135deg,#3a6a9a,#1a4a7a)", color:"#fff", border:"none", borderRadius:"10px", fontSize:"14px", fontWeight:"800", cursor:"pointer" }}>건너뛰고 직접 입력 →</button>
            }
          </div>
        </div>}

        {step===2&&<div style={{ animation:"fadeIn 0.3s ease" }}>
          <div style={{ display:"flex", alignItems:"center", gap:"8px", marginBottom:"4px" }}><span>{sel?.icon}</span><h2 style={{ fontSize:"17px", fontWeight:"800" }}>{sel?.label}</h2></div>
          <div style={{ fontSize:"11px", color:"#4a9eff", marginBottom:"10px", lineHeight:"1.6" }}>{sel?.laws}</div>
          {analysisNote&&<div style={{ background:analysisNote.startsWith("✅")?"#071a07":"#1a0f07", border:`1px solid ${analysisNote.startsWith("✅")?"#1a4a1a":"#4a2a1a"}`, borderRadius:"9px", padding:"10px 13px", marginBottom:"12px", fontSize:"12px", color:analysisNote.startsWith("✅")?"#44cc44":"#cc8844" }}>{analysisNote}</div>}
          {sel?.notice&&<div style={{ background:"#071428", border:"1px solid #1a3a5a", borderRadius:"9px", padding:"10px 13px", marginBottom:"12px", fontSize:"12px", color:"#7aaad0", lineHeight:"1.7" }}>ℹ️ {sel.notice}</div>}

          <div style={sec}>
            <div style={{ fontSize:"11px", color:"#4a9eff", fontWeight:"800", marginBottom:"12px" }}>📤 발신인</div>
            {[["senderName","이름","홍길동"],["senderAddress","주소","서울시 강남구 테헤란로 123"],["senderPhone","연락처","010-0000-0000"]].map(([k,l,p])=>(
              <div key={k} style={{ marginBottom:"10px" }}><label style={lbl}>{l}</label><input style={inp(k)} value={form[k]} placeholder={p} onChange={e=>setForm({...form,[k]:e.target.value})} onFocus={()=>setFocused(k)} onBlur={()=>setFocused(null)}/></div>
            ))}
          </div>
          <div style={sec}>
            <div style={{ fontSize:"11px", color:"#ff6b6b", fontWeight:"800", marginBottom:"12px" }}>📥 수신인 (상대방)</div>
            {[["receiverName","이름 또는 상호","상대방 이름 / ○○회사 / ○○학교장"],["receiverAddress","주소","상대방 주소"]].map(([k,l,p])=>(
              <div key={k} style={{ marginBottom:"10px" }}><label style={lbl}>{l}</label><input style={inp(k)} value={form[k]} placeholder={p} onChange={e=>setForm({...form,[k]:e.target.value})} onFocus={()=>setFocused(k)} onBlur={()=>setFocused(null)}/></div>
            ))}
          </div>
          <div style={sec}>
            <div style={{ fontSize:"11px", color:"#ffd700", fontWeight:"800", marginBottom:"12px" }}>📝 사건 내용</div>
            {sel?.fields?.map(({key,label,placeholder})=>(
              <div key={key} style={{ marginBottom:"10px" }}><label style={lbl}>{label}</label><input style={inp(key)} value={form[key]||""} placeholder={placeholder} onChange={e=>setForm({...form,[key]:e.target.value})} onFocus={()=>setFocused(key)} onBlur={()=>setFocused(null)}/></div>
            ))}
            {AMOUNT_TYPES.includes(caseType)&&<div style={{ marginBottom:"10px" }}><label style={lbl}>금액</label><input style={inp("amount")} value={form.amount} placeholder="예: 500만원" onChange={e=>setForm({...form,amount:e.target.value})} onFocus={()=>setFocused("amount")} onBlur={()=>setFocused(null)}/></div>}
            <div style={{ marginBottom:"10px" }}><label style={lbl}>이행 요청 기한</label><input style={inp("dueDate")} value={form.dueDate} placeholder="예: 2026년 6월 20일" onChange={e=>setForm({...form,dueDate:e.target.value})} onFocus={()=>setFocused("dueDate")} onBlur={()=>setFocused(null)}/></div>
            <div style={{ marginBottom:"10px" }}><label style={lbl}>사건 경위 *</label><textarea rows={4} style={inp("incident")} value={form.incident} placeholder="언제, 어떤 일이 있었는지 직접 입력해주세요" onChange={e=>setForm({...form,incident:e.target.value})} onFocus={()=>setFocused("incident")} onBlur={()=>setFocused(null)}/></div>
            <div><label style={lbl}>요구 사항 *</label><textarea rows={2} style={inp("demand")} value={form.demand} placeholder="예: 500만원 즉시 반환" onChange={e=>setForm({...form,demand:e.target.value})} onFocus={()=>setFocused("demand")} onBlur={()=>setFocused(null)}/></div>
          </div>
          <div style={{ display:"flex", gap:"9px" }}>
            <button onClick={()=>setStep(1)} style={{ flex:"0 0 64px", padding:"13px 0", background:"transparent", border:"1px solid #1a2e45", borderRadius:"10px", color:"#2a5a8a", fontSize:"13px", cursor:"pointer" }}>← 이전</button>
            <button onClick={()=>canNext&&setStep(3)} disabled={!canNext} style={{ flex:1, padding:"13px", background:canNext?"linear-gradient(135deg,#4a9eff,#0055cc)":"#1a2e45", color:canNext?"#fff":"#2a4a6a", border:"none", borderRadius:"10px", fontSize:"15px", fontWeight:"800", cursor:canNext?"pointer":"not-allowed" }}>발송 방법 선택 →</button>
          </div>
          <p style={{ fontSize:"10px", color:"#1a3a5a", textAlign:"center", marginTop:"10px" }}>※ 플랫폼 이용료는 무료입니다. 우체국 발송비·법원 인지대 등 실제 절차 비용은 별도입니다.</p>
        </div>}

        {step===3&&<div style={{ animation:"fadeIn 0.3s ease" }}>
          <h2 style={{ fontSize:"18px", fontWeight:"800", marginBottom:"16px" }}>발송 방법 선택</h2>
          <div onClick={()=>setSendMethod(sendMethod==="post"?null:"post")} style={{ padding:"16px", borderRadius:"14px", cursor:"pointer", background:sendMethod==="post"?"linear-gradient(135deg,#0d2e5e,#163d7a)":"#0a1628", border:`2px solid ${sendMethod==="post"?"#4a9eff":"#1a2e45"}`, marginBottom:"10px" }}>
            <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:"8px" }}>
              <div style={{ display:"flex", alignItems:"center", gap:"10px" }}><span style={{ fontSize:"24px" }}>📮</span><div><div style={{ fontWeight:"800", fontSize:"14px" }}>우체국 내용증명</div><div style={{ fontSize:"12px", color:"#4a7abf" }}>PDF → 인터넷우체국 업로드</div></div></div>
              <div style={{ background:"linear-gradient(135deg,#00cc66,#009944)", color:"#fff", fontSize:"11px", fontWeight:"800", padding:"4px 10px", borderRadius:"20px" }}>즉시 이용</div>
            </div>
            <div style={{ padding:"9px 12px", background:"rgba(0,0,0,0.3)", borderRadius:"8px", display:"flex", justifyContent:"space-between" }}>
              <span style={{ fontSize:"12px", color:"#aaccff" }}>플랫폼 이용료</span>
              <span style={{ fontSize:"18px", fontWeight:"800", color:"#4a9eff" }}>무료</span>
            </div>
            <div style={{ marginTop:"6px", fontSize:"11px", color:"#2a5a8a" }}>※ 우체국 발송 시 우편 요금이 별도 발생합니다</div>
          </div>
          <div style={{ display:"flex", gap:"9px" }}>
            <button onClick={()=>setStep(2)} style={{ flex:"0 0 64px", padding:"13px 0", background:"transparent", border:"1px solid #1a2e45", borderRadius:"10px", color:"#2a5a8a", fontSize:"13px", cursor:"pointer" }}>← 이전</button>
            <button onClick={handleGenerate} disabled={!sendMethod} style={{ flex:1, padding:"13px", background:sendMethod?"linear-gradient(135deg,#4a9eff,#0055cc)":"#1a2e45", color:sendMethod?"#fff":"#2a4a6a", border:"none", borderRadius:"10px", fontSize:"15px", fontWeight:"800", cursor:sendMethod?"pointer":"not-allowed" }}>⚡ 문서 완성</button>
          </div>
        </div>}

        {step===4&&<div style={{ animation:"fadeIn 0.3s ease" }}>
          <div style={{ display:"flex", alignItems:"center", gap:"9px", marginBottom:"12px" }}>
            <div style={{ width:"28px", height:"28px", background:"linear-gradient(135deg,#00cc66,#009944)", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"14px" }}>✓</div>
            <h2 style={{ fontSize:"16px", fontWeight:"800" }}>문서 완성!</h2>
          </div>
          <div style={{ background:"#071a07", border:"1px solid #1a4a1a", borderRadius:"8px", padding:"9px 13px", marginBottom:"12px", fontSize:"11px", color:"#44cc44", lineHeight:"1.7" }}>✅ 법조항 국가법령정보센터 검증 완료 · AI 임의 생성 없음</div>
          <div style={{ background:"#fff", color:"#111", borderRadius:"10px", padding:"20px", marginBottom:"12px", fontFamily:"'Malgun Gothic','Apple SD Gothic Neo',sans-serif", fontSize:"12px", lineHeight:"1.9", whiteSpace:"pre-wrap", maxHeight:"340px", overflowY:"auto", border:"1px solid #ddd" }}>{result}</div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"9px", marginBottom:"9px" }}>
            <button onClick={()=>{navigator.clipboard.writeText(result);setCopied(true);setTimeout(()=>setCopied(false),2000);}} style={{ padding:"12px", background:copied?"linear-gradient(135deg,#00cc66,#009944)":"#0a1628", border:`1px solid ${copied?"#00cc66":"#1a2e45"}`, borderRadius:"9px", color:"#ddeeff", fontSize:"12px", fontWeight:"700", cursor:"pointer" }}>{copied?"✓ 복사됨":"📋 텍스트 복사"}</button>
            <button onClick={handlePrint} style={{ padding:"12px", background:"linear-gradient(135deg,#2a7a2a,#1a5a1a)", border:"none", borderRadius:"9px", color:"#fff", fontSize:"12px", fontWeight:"800", cursor:"pointer" }}>🖨️ PDF (우체국용)</button>
          </div>
          <button onClick={reset} style={{ width:"100%", padding:"12px", background:"linear-gradient(135deg,#4a9eff,#0055cc)", border:"none", borderRadius:"9px", color:"#fff", fontSize:"13px", fontWeight:"800", cursor:"pointer", marginBottom:"12px" }}>+ 새 문서 작성</button>
          <p style={{ fontSize:"10px", color:"#1a3a5a", textAlign:"center", lineHeight:"1.7" }}>
            플랫폼 이용료는 무료입니다. 우체국 발송비·법원 인지대 등 실제 절차 비용은 별도입니다.<br/>
            본 서비스는 법률 조언이 아닌 문서 작성 도구입니다.
          </p>
        </div>}
      </div>
    </div>
  );
}
