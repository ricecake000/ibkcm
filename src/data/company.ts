import { tr, type Localized } from '../i18n'

export const company = {
  story: tr(
    'IBK Capital Myanmar brings the small-business banking experience of Korea’s IBK Financial Group to local microfinance. From our Yangon head office, our network reaches eight states and regions, serving households, farmers and small enterprises.',
    'IBK캐피탈 미얀마는 IBK금융그룹이 한국에서 쌓아 온 중소기업 금융 경험을 미얀마의 소액금융에 접목했습니다. 양곤 본사를 중심으로 8개 주와 지역에서 가계와 농가, 소상공인을 지원합니다.',
    'IBK Capital Myanmar သည် ကိုရီးယား IBK ဘဏ်လုပ်ငန်းစု၏ လုပ်ငန်းငယ် ငွေကြေးဝန်ဆောင်မှု အတွေ့အကြုံကို မြန်မာ့အသေးစားငွေရေးကြေးရေးတွင် အသုံးချပါသည်။ ရန်ကုန်ရုံးချုပ်မှတစ်ဆင့် တိုင်းနှင့်ပြည်နယ် ၈ ခုရှိ မိသားစုများ၊ တောင်သူများနှင့် လုပ်ငန်းငယ်များကို ဝန်ဆောင်မှုပေးပါသည်။'
  ),
  philosophy: tr('Philosophy', '경영이념', 'ခံယူချက်'),
  philosophyText: tr(
    'Sharing Dreams and Prosperity with Community',
    '지역사회와 나누는 꿈과 번영',
    'ရပ်ရွာလူထုနှင့် အိပ်မက်များ၊ ကြွယ်ဝချမ်းသာမှုများ မျှဝေရန်'
  ),
  vision: tr('Vision', '비전', 'မျှော်မှန်းချက်'),
  visionText: tr(
    'Best Partner Building the Future Together',
    '미래를 함께 만드는 최고의 동반자',
    'အနာဂတ်ကို အတူတည်ဆောက်မည့် အကောင်းဆုံး မိတ်ဖက်'
  ),
  strategy: tr('Strategic Policy', '전략 방향', 'မဟာဗျူဟာ မူဝါဒ'),
  signature: tr(
    'Managing Director & CEO, IBK Capital Myanmar Co., Ltd.',
    'IBK캐피탈 미얀마 대표이사 사장',
    'အုပ်ချုပ်မှုဒါရိုက်တာနှင့် အမှုဆောင်အရာရှိချုပ်၊ IBK Capital Myanmar Co., Ltd.'
  ),
}

export const policies: readonly [heading: Localized, ...items: Localized[]][] = [
  [
    tr('Responsible management', '책임경영', 'တာဝန်ယူမှုရှိသော စီမံခန့်ခွဲမှု'),
    tr(
      'Respond to changing local needs',
      '지역의 변화에 신속히 대응',
      'ဒေသလိုအပ်ချက်ကို လျင်မြန်စွာ တုံ့ပြန်ရန်'
    ),
    tr(
      'Connect branches and communities',
      '영업점과 지역사회 간 소통 확대',
      'ရုံးခွဲနှင့် ရပ်ရွာ ဆက်ဆံရေး တိုးမြှင့်ရန်'
    ),
  ],
  [
    tr('Stronger partnerships', '협업 강화', 'ပူးပေါင်းဆောင်ရွက်မှု အားကောင်းရေး'),
    tr(
      'Improve digital finance services',
      '디지털 금융 서비스 고도화',
      'ဒစ်ဂျစ်တယ် ငွေကြေးဝန်ဆောင်မှု မြှင့်တင်ရန်'
    ),
    tr('Manage risk consistently', '체계적인 위험 관리', 'အန္တရာယ်ကို စနစ်တကျ စီမံရန်'),
  ],
  [
    tr('Financial expertise', '금융 전문가 육성', 'ငွေကြေးကျွမ်းကျင်သူများ မွေးထုတ်ရေး'),
    tr(
      'Build digital, financial and global skills',
      '디지털·금융·글로벌 역량 개발',
      'ဒစ်ဂျစ်တယ်၊ ငွေကြေးနှင့် နိုင်ငံတကာစွမ်းရည် မြှင့်ရန်'
    ),
    tr(
      'Encourage teamwork and innovation',
      '조직에 활력을 더하고 혁신에 도전',
      'အသင်းစိတ်နှင့် တီထွင်မှု အားပေးရန်'
    ),
  ],
]

export const timeline: readonly [heading: Localized, copy: Localized][] = [
  [
    tr('1961', '1961년', '၁၉၆၁'),
    tr(
      'The Industrial Bank of Korea (IBK) is founded in South Korea to finance small and medium-sized enterprises.',
      '중소기업에 필요한 자금을 공급하기 위해 대한민국에서 중소기업은행이 설립되었습니다.',
      'အသေးစားနှင့် အလတ်စား စီးပွားရေးလုပ်ငန်းများကို ငွေကြေးပံ့ပိုးရန် တောင်ကိုရီးယားတွင် IBK ဘဏ် တည်ထောင်ခဲ့သည်။'
    ),
  ],
  [
    tr('SME leadership', '중소기업 금융의 중심', 'လုပ်ငန်းငယ်များအတွက် ဦးဆောင်ဘဏ်'),
    tr(
      'Working with manufacturers, merchants and entrepreneurs, IBK grows into Korea’s flagship bank for SME finance.',
      '제조업체와 상인, 창업가와 함께 성장하며 한국을 대표하는 중소기업 전문은행으로 자리 잡았습니다.',
      'ထုတ်လုပ်သူ၊ ကုန်သည်၊ လုပ်ငန်းရှင်များနှင့်အတူ တိုးတက်လာပြီး ကိုရီးယား၏ အသေးစားနှင့် အလတ်စားလုပ်ငန်း ငွေကြေးကဏ္ဍတွင် ဦးဆောင်ဘဏ် ဖြစ်လာသည်။'
    ),
  ],
  [
    tr('Global network', '글로벌 네트워크', 'ကမ္ဘာလုံးဆိုင်ရာ ကွန်ရက်'),
    tr(
      'IBK extends its network across Asia, Europe and the Americas to support businesses working across borders.',
      '아시아와 유럽, 미주로 네트워크를 넓혀 기업의 해외 진출과 현지 사업을 지원합니다.',
      'နိုင်ငံတကာလုပ်ငန်းများကို ပံ့ပိုးရန် အာရှ၊ ဥရောပနှင့် အမေရိကတိုက်များအထိ ကွန်ရက် ချဲ့ထွင်ခဲ့သည်။'
    ),
  ],
]

export const message: readonly Localized[] = [
  tr(
    'Thank you for visiting IBK Capital Myanmar. As an overseas member of the IBK Financial Group, led by the Industrial Bank of Korea, we are committed to providing inclusive microfinance services to individuals across Myanmar.',
    'IBK캐피탈 미얀마를 찾아주신 여러분께 진심으로 감사드립니다. 저희는 IBK기업은행을 중심으로 한 IBK금융그룹의 해외 법인으로서 미얀마 현지 고객을 위한 포용적 소액금융 서비스를 제공하고 있습니다.',
    'IBK Capital Myanmar သို့ လာရောက်လည်ပတ်သည့်အတွက် လှိုက်လှဲစွာ ကျေးဇူးတင်ပါသည်။ ကိုရီးယားစက်မှုဘဏ် ဦးဆောင်သော IBK ဘဏ်လုပ်ငန်းစု၏ ပြည်ပအဖွဲ့ဝင်အဖြစ် မြန်မာနိုင်ငံတစ်ဝန်းရှိ လူတိုင်း လက်လှမ်းမီနိုင်သော အသေးစားငွေရေးကြေးရေး ဝန်ဆောင်မှုများ ပေးအပ်ရန် ကျွန်ုပ်တို့ ကတိပြုထားပါသည်။'
  ),
  tr(
    'IBK Financial Group strives to build a world where everyone’s dreams are supported by warm and responsible finance. Inheriting this vision, we at IBK Capital Myanmar are dedicated to growing together with the local community.',
    'IBK금융그룹은 따뜻하고 책임 있는 금융으로 모두가 꿈꾸는 세상을 만들기 위해 끊임없이 노력해 왔습니다. 저희 역시 그 뜻을 이어받아 미얀마 지역사회와 함께 성장하고자 최선을 다하고 있습니다.',
    'IBK ဘဏ်လုပ်ငန်းစုသည် နွေးထွေးပြီး တာဝန်ယူမှုရှိသော ငွေကြေးဝန်ဆောင်မှုဖြင့် လူတိုင်း၏ အိပ်မက်ကို ပံ့ပိုးနိုင်သည့် ကမ္ဘာတစ်ခု ဖြစ်လာရန် ကြိုးပမ်းလျက်ရှိပါသည်။ ထိုမျှော်မှန်းချက်ကို ဆက်ခံ၍ ဒေသခံလူထုနှင့်အတူ ဖွံ့ဖြိုးတိုးတက်ရန် အားထုတ်နေပါသည်။'
  ),
  tr(
    'Our mission goes beyond financial access. We offer practical help to customers in underserved areas so they can become self-reliant and plan for their future. We believe this is the path to a more sustainable and hopeful future.',
    'IBK캐피탈 미얀마는 금융 접근이 어려운 고객에게 실질적인 도움을 드리고 자립과 미래 설계를 지원하는 데 집중하고 있습니다. 이것이 고객의 삶에 희망을 더하고 지속 가능한 성장을 이끄는 길이라 믿습니다.',
    'ငွေကြေးဝန်ဆောင်မှု လက်လှမ်းမမီသေးသော ဒေသများမှ ဖောက်သည်များ မိမိအားကိုယ်ကိုးနိုင်ပြီး အနာဂတ်ကို စီစဉ်နိုင်ရန် လက်တွေ့ကျသော အကူအညီများ ပေးနေပါသည်။ ဤလမ်းစဉ်သည် မျှော်လင့်ချက်ပြည့်ဝပြီး ရေရှည်တည်တံ့သော အနာဂတ်ကို ဆောင်ကြဉ်းပေးမည်ဟု ယုံကြည်ပါသည်။'
  ),
  tr(
    'Going forward, IBK Capital Myanmar will continue to pursue responsible finance, mutual growth and caring service as a trusted financial partner for the people of Myanmar.',
    '앞으로도 IBK캐피탈 미얀마는 책임 있는 금융, 지역과의 상생, 따뜻한 실천을 통해 미얀마 현지에서 신뢰받는 금융 파트너로 자리매김하겠습니다.',
    'ရှေ့ဆက်၍ IBK Capital Myanmar သည် တာဝန်သိသော ငွေကြေးဝန်ဆောင်မှု၊ အပြန်အလှန် တိုးတက်မှုနှင့် စေတနာပါသော ဝန်ဆောင်မှုတို့ဖြင့် မြန်မာပြည်သူများ အားထားယုံကြည်ရသည့် ငွေကြေးမိတ်ဖက်အဖြစ် ဆက်လက်ရပ်တည်သွားပါမည်။'
  ),
  tr(
    'We sincerely appreciate your continued interest and support. Thank you.',
    '여러분의 변함없는 관심과 성원을 부탁드립니다. 감사합니다.',
    'အမြဲတစေ စိတ်ဝင်စားအားပေးမှုအတွက် လေးစားစွာ ကျေးဇူးတင်ရှိပါသည်။'
  ),
]
