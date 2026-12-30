import { tr, type Localized } from '../i18n'

export const categories = {
  law: tr('Law/Rules/Directive', '법률·규정·지침', 'ဥပဒေ၊ နည်းဥပဒေ၊ ညွှန်ကြားချက်'),
  guidance: tr('Guidance', '가이드라인', 'လမ်းညွှန်'),
  sanction: tr('Sanction', '제재', 'ပိတ်ဆို့အရေးယူမှု'),
  training: tr('Training', '교육', 'သင်တန်း'),
  others: tr('Others', '기타', 'အခြား'),
}

export type AmlCategory = keyof typeof categories
type BaseEntry = { id: string; category: AmlCategory; title: Localized }
export type AmlEntry = BaseEntry &
  ({ kind: 'external'; url: string } | { kind: 'summary'; summary: Localized })
function sanction(id: string): AmlEntry {
  return {
    id,
    category: 'sanction',
    title: tr(
      'UNSCR Sanction (' + id + ')',
      '유엔 안보리 제재 (' + id + ')',
      'ကုလသမဂ္ဂ လုံခြုံရေးကောင်စီ ပိတ်ဆို့မှု (' + id + ')'
    ),
    kind: 'external',
    url: 'https://main.un.org/securitycouncil/en/sanctions/' + id + '/press-releases',
  }
}

export const entries: AmlEntry[] = [
  {
    id: 'aml-2026',
    category: 'law',
    title: tr('AML Law 2026', '2026년 자금세탁방지법', '၂၀၂၆ ငွေကြေးခဝါချမှုတိုက်ဖျက်ရေးဥပဒေ'),
    kind: 'summary',
    summary: tr(
      'An introduction to the 2026 law for branch teams, with a focus on recognising unusual transactions.',
      '영업점 직원을 위해 이상 거래 식별을 중심으로 2026년 법률을 소개합니다.',
      'ပုံမှန်မဟုတ်သော ငွေကြေးလွှဲပြောင်းမှု ခွဲခြားသိရှိရေးကို အဓိကထားသည့် ၂၀၂၆ ဥပဒေမိတ်ဆက်။'
    ),
  },
  {
    id: 'order-4',
    category: 'law',
    title: tr('Order (4/2023)', '명령 제4/2023호', 'အမိန့်အမှတ် (၄/၂၀၂၃)'),
    kind: 'summary',
    summary: tr(
      'Order reference for compliance teams reviewing internal procedures and staff responsibilities.',
      '내부 절차와 직원의 역할을 점검할 때 참고할 명령입니다.',
      'အတွင်းလုပ်ထုံးလုပ်နည်းနှင့် ဝန်ထမ်းတာဝန်များ ပြန်လည်စစ်ဆေးရာတွင် ကိုးကားရန် အမိန့်။'
    ),
  },
  {
    id: 'aml-rules',
    category: 'law',
    title: tr('AML Rules 2015', '2015년 자금세탁방지 규정', '၂၀၁၅ ငွေကြေးခဝါချမှုတိုက်ဖျက်ရေးနည်းဥပဒေ'),
    kind: 'summary',
    summary: tr(
      'A practice session on applying AML procedures to customer records and internal referrals.',
      '고객 기록 관리와 내부 보고에 자금세탁방지 절차를 적용하는 실습입니다.',
      'ဖောက်သည်မှတ်တမ်းနှင့် ဌာနတွင်းတင်ပြမှုများတွင် နည်းဥပဒေသုံးပုံ လေ့ကျင့်ရန်။'
    ),
  },
  {
    id: 'aml-2014',
    category: 'law',
    title: tr('AML Law 2014', '2014년 자금세탁방지법', '၂၀၁၄ ငွေကြေးခဝါချမှုတိုက်ဖျက်ရေးဥပဒေ'),
    kind: 'summary',
    summary: tr(
      'Historical reference for studying the development of Myanmar’s anti-money laundering framework.',
      '미얀마 자금세탁방지 제도의 변천을 살펴보는 과거 법령 자료입니다.',
      'မြန်မာနိုင်ငံ၏ ငွေကြေးခဝါချမှု တိုက်ဖျက်ရေးသမိုင်းကို လေ့လာရန် ဥပဒေဟောင်း။'
    ),
  },
  {
    id: 'cft-rules',
    category: 'law',
    title: tr(
      'CFT Rules 2015',
      '2015년 테러자금조달방지 규정',
      '၂၀၁၅ အကြမ်းဖက်မှုကို ငွေကြေးထောက်ပံ့မှု တိုက်ဖျက်ရေးနည်းဥပဒေ'
    ),
    kind: 'summary',
    summary: tr(
      'Staff exercise on documenting and escalating concerns about terrorist financing.',
      '테러자금조달 의심 사례를 기록하고 보고하는 직원 실습입니다.',
      'အကြမ်းဖက်ငွေကြေး သံသယဖြစ်မှုများ မှတ်တမ်းတင်၍ တင်ပြပုံ လေ့ကျင့်ရန်။'
    ),
  },
  {
    id: 'cft-law',
    category: 'law',
    title: tr(
      'CFT Law 2014',
      '2014년 테러자금조달방지법',
      '၂၀၁၄ အကြမ်းဖက်မှုကို ငွေကြေးထောက်ပံ့မှု တိုက်ဖျက်ရေးဥပဒေ'
    ),
    kind: 'summary',
    summary: tr(
      'Background reading on the legal framework for preventing funds from reaching terrorist groups.',
      '테러 단체에 대한 자금 유입을 막기 위한 법적 체계의 배경을 소개합니다.',
      'အကြမ်းဖက်အဖွဲ့များထံ ငွေကြေးမရောက်ရှိရေး ဥပဒေမူဘောင်ကို လေ့လာရန်။'
    ),
  },
  {
    id: 'cdd',
    category: 'law',
    title: tr(
      'Directive for CDD Measures',
      '고객확인제도(CDD) 시행 지침',
      'ဖောက်သည် စိစစ်ရေး (CDD) ညွှန်ကြားချက်'
    ),
    kind: 'summary',
    summary: tr(
      'A walkthrough of customer due diligence, from confirming identity to understanding the purpose of a loan.',
      '신원 확인부터 대출 목적 파악까지 고객확인 절차를 살펴봅니다.',
      'မည်သူမည်ဝါ စစ်ဆေးခြင်းမှ ချေးငွေရည်ရွယ်ချက် သိရှိခြင်းအထိ ဖောက်သည်စိစစ်ပုံ။'
    ),
  },
  {
    id: 'pep',
    category: 'guidance',
    title: tr(
      'FATF Guidance for Politically Exposed Persons',
      'FATF 정치적 주요 인물 지침',
      'နိုင်ငံရေးအရ ဩဇာရှိသူများဆိုင်ရာ FATF လမ်းညွှန်'
    ),
    kind: 'summary',
    summary: tr(
      'Case examples explore how public roles can affect a customer risk review.',
      '공직 수행 이력이 고객 위험 평가에 어떤 영향을 주는지 사례로 살펴봅니다.',
      'အများပြည်သူဆိုင်ရာ ရာထူးများနှင့် ဖောက်သည်အန္တရာယ် အကဲဖြတ်ပုံ ဥပမာများ။'
    ),
  },
  {
    id: 'risk',
    category: 'guidance',
    title: tr(
      'FATF Guidance for a Risk-Based Approach',
      'FATF 위험기반 접근법 지침',
      'အန္တရာယ်အခြေပြု ချဉ်းကပ်နည်းဆိုင်ရာ FATF လမ်းညွှန်'
    ),
    kind: 'summary',
    summary: tr(
      'Examples of matching the depth of checks to the risks identified in each customer relationship.',
      '고객별 위험 수준에 따라 확인 절차의 강도를 조정하는 예시입니다.',
      'ဖောက်သည်တစ်ဦးချင်း၏ အန္တရာယ်အဆင့်အလိုက် စိစစ်မှု ပြောင်းလဲပုံ ဥပမာများ။'
    ),
  },
  sanction('1267'),
  sanction('1718'),
  {
    id: 'photos',
    category: 'training',
    title: tr('Training Photos', '교육 사진', 'သင်တန်းဓာတ်ပုံများ'),
    kind: 'summary',
    summary: tr(
      'Training gallery preview featuring branch workshops and group discussions on customer checks.',
      '영업점 워크숍과 고객확인 토론을 소개하는 교육 사진 모음입니다.',
      'ရုံးခွဲသင်တန်းနှင့် ဖောက်သည်စိစစ်ရေး ဆွေးနွေးပွဲ ပုံရိပ်များ မိတ်ဆက်။'
    ),
  },
  {
    id: 'guide-24',
    category: 'training',
    title: tr('2024 – Training Guide Book', '2024년 교육 안내서', '၂၀၂၄ သင်တန်းလမ်းညွှန်စာအုပ်'),
    kind: 'summary',
    summary: tr(
      'Introductory exercises on identity records and spotting incomplete applications.',
      '신분증 기록과 신청서 누락 항목을 확인하는 기초 실습입니다.',
      'သက်သေခံမှတ်တမ်းနှင့် လျှောက်လွှာ မပြည့်စုံမှု စစ်ဆေးနည်း အခြေခံလေ့ကျင့်ခန်း။'
    ),
  },
  {
    id: 'guide-25',
    category: 'training',
    title: tr('2025 – Training Guide Book', '2025년 교육 안내서', '၂၀၂၅ သင်တန်းလမ်းညွှန်စာအုပ်'),
    kind: 'summary',
    summary: tr(
      'Refresher cases for discussing unusual repayment patterns with the compliance team.',
      '이례적인 상환 패턴을 준법 부서와 검토하는 보수교육 사례입니다.',
      'ပုံမှန်မဟုတ်သော ပြန်ဆပ်မှုများကို သက်ဆိုင်ရာဌာနနှင့် ဆွေးနွေးရန် မွမ်းမံလေ့ကျင့်ခန်း။'
    ),
  },
  {
    id: 'strategy',
    category: 'others',
    title: tr(
      'National Strategy (2024–2028)',
      '국가 전략 (2024~2028년)',
      'အမျိုးသားမဟာဗျူဟာ (၂၀၂၄–၂၀၂၈)'
    ),
    kind: 'summary',
    summary: tr(
      'Discussion of national priorities and cooperation between institutions to prevent financial crime.',
      '금융범죄 예방을 위한 국가 차원의 우선 과제와 기관 간 협력을 다룹니다.',
      'ငွေကြေးရာဇဝတ်မှု ကာကွယ်ရန် နိုင်ငံအဆင့် ဦးစားပေးလုပ်ငန်းနှင့် အဖွဲ့အစည်းအချင်းချင်း ပူးပေါင်းမှု။'
    ),
  },
]
