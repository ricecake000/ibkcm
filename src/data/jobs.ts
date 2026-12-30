import { tr } from '../i18n'

export const jobs = [
  {
    id: 'loan-officer-individual',
    role: 'officer',
    posts: 4,
    deadline: '2027-06-13',
    areas: ['Yangon', 'Mandalay', 'Shan'],
    detail: tr(
      'Meet individual borrowers, visit their businesses and explain repayment schedules. We welcome candidates with local language skills, basic bookkeeping experience and the ability to travel within the township.',
      '개인 고객을 상담하고 사업장을 방문해 상환 일정을 안내합니다. 지역 언어로 소통하고 기초 장부를 작성할 수 있으며 관할 지역 내 출장이 가능한 분을 찾습니다.',
      'တစ်ဦးချင်းချေးယူသူများနှင့် တွေ့ဆုံ၍ လုပ်ငန်းသို့ သွားရောက်ပြီး ပြန်ဆပ်ဇယား ရှင်းပြရမည်။ ဒေသသုံးဘာသာစကား၊ အခြေခံစာရင်းကိုင် အတွေ့အကြုံရှိပြီး မြို့နယ်အတွင်း ခရီးသွားနိုင်သူကို ဖိတ်ခေါ်ပါသည်။'
    ),
  },
  {
    id: 'loan-officer-group',
    role: 'officer',
    posts: 5,
    deadline: '2027-06-07',
    areas: ['Shan', 'Mandalay', 'Yangon', 'Ayeyarwaddy'],
    detail: tr(
      'Organise borrower group meetings, check household documents and maintain payment records. The role suits a careful communicator with experience in community work and spreadsheets.',
      '그룹대출 설명회를 열고 세대 서류를 확인하며 상환 내역을 관리합니다. 지역사회 활동과 스프레드시트 사용 경험이 있고 꼼꼼하게 소통하는 분을 찾습니다.',
      'ချေးငွေအဖွဲ့ အစည်းအဝေးများ စီစဉ်၍ အိမ်ထောင်စုစာရွက်စာတမ်းများ စစ်ဆေးပြီး ပြန်ဆပ်မှတ်တမ်း ထိန်းသိမ်းရမည်။ ရပ်ရွာလုပ်ငန်းနှင့် စာရင်းဇယား အတွေ့အကြုံရှိပြီး ဂရုတစိုက် ဆက်ဆံတတ်သူ ဖြစ်ရမည်။'
    ),
  },
  {
    id: 'risk-officer',
    role: 'risk',
    posts: 1,
    deadline: '2027-07-15',
    areas: ['Yangon'],
    detail: tr(
      'Review customer due diligence files, investigate exceptions and prepare training for branch teams. Applicants should have experience in financial compliance or internal audit and clear report writing skills.',
      '고객확인 서류를 검토하고 예외 사항을 조사하며 영업점 교육을 준비합니다. 금융권 준법 또는 내부감사 경험과 보고서 작성 능력이 필요합니다.',
      'ဖောက်သည်စိစစ်မှုတွဲများ စစ်ဆေး၍ ခြွင်းချက်များ စုံစမ်းပြီး ရုံးခွဲသင်တန်း ပြင်ဆင်ရမည်။ ငွေကြေးစည်းမျဉ်း သို့မဟုတ် ဌာနတွင်းစာရင်းစစ် အတွေ့အကြုံနှင့် အစီရင်ခံစာ ရေးသားနိုင်စွမ်း လိုအပ်ပါသည်။'
    ),
  },
] as const

export type Job = (typeof jobs)[number]
