import { labels, tr, type Localized } from '../i18n'

export const boards = {
  activities: labels.cardActivities,
  news: labels.cardNews,
  notices: labels.cardNotices,
}

export type BoardKey = keyof typeof boards
export type Article = {
  id: string
  category: BoardKey
  date: string
  title: Localized
  body: Localized
}

function article(
  id: string,
  category: BoardKey,
  date: string,
  title: Localized,
  body: Localized
): Article {
  return { id, category, date, title, body }
}

export const articles = [
  article(
    'lending',
    'activities',
    '2026-12-22',
    tr(
      'Loan officers complete responsible lending refresher at Yangon Head Office',
      '양곤 본사에서 대출 담당자 책임금융 교육 실시',
      'ရန်ကုန်ရုံးချုပ်တွင် တာဝန်ယူမှုရှိသော ချေးငွေထုတ်ပေးရေး မွမ်းမံသင်တန်း ပြီးစီး'
    ),
    tr(
      'In Yangon, loan officers worked through the accounts of a fictional family shop. They separated cash needed to replace stock from the income available for household spending. A second exercise tested what would happen if sales slowed for a month.\n\nBefore leaving, each officer practised explaining a repayment schedule in everyday language. Colleagues played the borrower and described the first due date, the final payment and the cash they would receive.',
      '양곤 본사에서 대출 담당자들이 가상의 가족 상점 장부를 분석했습니다. 재고를 다시 사는 데 필요한 돈과 가계에 쓸 수 있는 소득을 구분하고 한 달간 매출이 줄었을 때의 변화를 살폈습니다.\n\n마지막에는 상환 일정을 쉬운 말로 안내했습니다. 고객 역할을 맡은 동료가 첫 납입일과 마지막 상환액, 실제 수령액을 직접 설명하며 이해도를 확인했습니다.',
      'ရန်ကုန်တွင် ချေးငွေအရာရှိများသည် နမူနာမိသားစုဆိုင် စာရင်းကို လေ့လာခဲ့ကြသည်။ ကုန်ပြန်ဖြည့်ရန်ငွေနှင့် အိမ်သုံးရငွေ ခွဲပြီး တစ်လရောင်းအားကျပါက မည်သို့ဖြစ်မည်ကို တွက်ချက်ခဲ့ကြသည်။\n\nနောက်ဆုံးတွင် ပြန်ဆပ်ဇယားကို ရိုးရိုးစကားဖြင့် ရှင်းပြလေ့ကျင့်ခဲ့သည်။ ချေးယူသူအဖြစ် ပါဝင်သူက ပထမပေးရက်၊ နောက်ဆုံးပေးငွေနှင့် လက်ခံရမည့်ငွေကို ပြန်ပြောပြခဲ့သည်။'
    )
  ),
  article(
    'holiday',
    'news',
    '2026-12-18',
    tr(
      'Branch hours during the New Year public holiday',
      '새해 공휴일 영업점 운영 안내',
      'နှစ်သစ်ကူး ရုံးပိတ်ရက် ရုံးချိန်အသိပေးချက်'
    ),
    tr(
      'In the demo holiday calendar, the Yangon office and branches close on Friday, 1 January 2027. The next scheduled opening is Monday, 4 January at 09:00 Myanmar time.\n\nCustomers planning a visit around the holiday can check their office in the branch directory. For a payment date that falls during the closure, ask the branch to confirm the collection arrangement before the holiday.',
      '시연용 영업 일정에 따라 2027년 1월 1일 금요일에는 양곤 본사와 영업점이 쉽니다. 1월 4일 월요일 미얀마 시간 오전 9시에 업무를 재개합니다.\n\n연휴 전후 방문할 지점은 영업점 안내에서 확인하세요. 납입일이 휴무일과 겹친다면 연휴 전에 담당 지점에 수납 일정을 문의해 주세요.',
      'နမူနာရုံးပိတ်ရက်အရ ၂၀၂၇ ဇန်နဝါရီ ၁ ရက် သောကြာနေ့တွင် ရန်ကုန်ရုံးချုပ်နှင့် ရုံးခွဲများ ပိတ်မည်။ ဇန်နဝါရီ ၄ ရက် တနင်္လာနေ့ မြန်မာစံတော်ချိန် နံနက် ၉ နာရီ၌ ပြန်ဖွင့်မည်။\n\nလာရောက်ရန် ရုံးခွဲစာရင်းတွင် ကြည့်နိုင်သည်။ ငွေပေးရက်နှင့် ရုံးပိတ်ရက် တိုက်ဆိုင်ပါက ကြိုတင်မေးမြန်းပါ။'
    )
  ),
  article(
    'documents',
    'notices',
    '2026-12-15',
    tr(
      'Updated list of required documents for individual loan applicants',
      '개인대출 신청 서류 목록 안내',
      'တစ်ဦးချင်းချေးငွေအတွက် လိုအပ်သော စာရွက်စာတမ်းစာရင်း'
    ),
    tr(
      'The individual loan page now separates the documents used to confirm identity and household membership from records relating to a particular loan. The common items are an NRC or driving license and a household certificate.\n\nDepending on the purpose, the branch may also need a land or garden ownership record, a school or university document, or a medical treatment record. Check which items apply before visiting.',
      '개인대출 페이지에서 신분과 세대 확인 서류를 대출 목적별 서류와 구분했습니다. 공통 서류는 주민등록증 또는 운전면허증과 세대등록증입니다.\n\n대출 목적에 따라 농지·과수원 소유 증명서, 학교·대학 증명서 또는 진료 증명서가 필요할 수 있습니다. 방문 전에 해당 서류를 확인해 주세요.',
      'တစ်ဦးချင်းချေးငွေ စာမျက်နှာတွင် ကိုယ်ရေးနှင့် အိမ်ထောင်စု အထောက်အထားများကို သီးခြားခွဲပြထားသည်။ မှတ်ပုံတင် သို့မဟုတ် ယာဉ်မောင်းလိုင်စင်နှင့် အိမ်ထောင်စုစာရင်း လိုပါသည်။\n\nရည်ရွယ်ချက်အလိုက် လယ်ယာနှင့်ခြံမြေ၊ ကျောင်းနှင့်တက္ကသိုလ် သို့မဟုတ် ဆေးကုသမှုစာရွက်စာတမ်းများ လိုနိုင်သည်။ မလာမီ စစ်ဆေးပါ။'
    )
  ),
  article(
    'orientation',
    'activities',
    '2026-12-11',
    tr(
      'New borrower groups in Myitkyina attend group loan orientation',
      '미치나 신규 고객 대상 그룹대출 설명회',
      'မြစ်ကြီးနားတွင် အုပ်စုချေးငွေ မိတ်ဆက်ပွဲ ကျင်းပ'
    ),
    tr(
      'New groups in Myitkyina met branch staff to discuss what it means to guarantee one another. Each group used a paper calendar to mark expected income, household expenses and repayment dates.\n\nParticipants compared a monthly plan with a single payment at maturity. The session ended with questions about who can join from one household and how to contact the branch if a member’s income changes.',
      '미치나 지역 신규 그룹이 영업점 직원과 함께 상호보증의 의미를 알아봤습니다. 각 그룹은 달력에 예상 수입과 가계 지출, 상환 날짜를 표시했습니다.\n\n참석자들은 매월 분할상환과 만기 일시상환을 비교했습니다. 가구당 신청 인원과 소득이 달라졌을 때 영업점에 연락하는 방법에 대한 질의응답도 진행했습니다.',
      'မြစ်ကြီးနားမှ အဖွဲ့သစ်များက အချင်းချင်း အာမခံခြင်းအကြောင်း ရုံးခွဲဝန်ထမ်းများနှင့် ဆွေးနွေးခဲ့သည်။ အဖွဲ့တိုင်း ပြက္ခဒိန်ပေါ်တွင် ဝင်ငွေ၊ အိမ်စရိတ်နှင့် ပြန်ဆပ်ရက်များ မှတ်သားခဲ့သည်။\n\nလစဉ်နှင့် တစ်ကြိမ်တည်းပြန်ဆပ်ပုံကို နှိုင်းယှဉ်ပြီး အိမ်ထောင်စုအလိုက် ပါဝင်နိုင်သူနှင့် ဝင်ငွေပြောင်းလဲပါက ဆက်သွယ်နည်း မေးမြန်းခဲ့ကြသည်။'
    )
  ),
  article(
    'schedule',
    'news',
    '2026-12-04',
    tr(
      'Loan calculator now shows the full repayment schedule',
      '대출 계산기에서 회차별 상환 내역 확인 가능',
      'ချေးငွေတွက်စက်တွင် ပြန်ဆပ်ဇယားအပြည့် ကြည့်နိုင်ပြီ'
    ),
    tr(
      'Open the schedule below the calculator to see how each installment is divided between principal and interest. The last column shows the amount still owed after that payment. A bullet loan shows a single row for the maturity month.\n\nChanging the amount, term or rate refreshes the table immediately. Figures are rounded to whole kyat, so the final installment may differ slightly from the first.',
      '계산기 아래 상환 일정을 펼치면 회차별 원금과 이자, 납입 후 잔액을 볼 수 있습니다. 만기 일시상환은 만기 회차 한 줄로 표시됩니다.\n\n금액, 기간 또는 금리를 바꾸면 표가 바로 갱신됩니다. 짯 단위로 반올림해 마지막 상환액은 첫 회차와 조금 다를 수 있습니다.',
      'တွက်စက်အောက်ရှိ ဇယားကိုဖွင့်၍ အရင်း၊ အတိုးနှင့် ပေးပြီးလက်ကျန်ကို ကြည့်နိုင်သည်။ သက်တမ်းပြည့်မှ ပြန်ဆပ်ပါက တစ်ကြောင်းသာ ပြမည်။\n\nငွေပမာဏ၊ သက်တမ်း သို့မဟုတ် အတိုးနှုန်း ပြောင်းလျှင် ချက်ချင်း ပြန်တွက်သည်။ ကျပ်ပြည့်ယူသဖြင့် နောက်ဆုံးအရစ်နှင့် ပထမအရစ် အနည်းငယ် ကွာနိုင်သည်။'
    )
  ),
  article(
    'identity',
    'notices',
    '2026-12-01',
    tr(
      'Customer identity checks when you apply',
      '대출 신청 시 본인 확인 절차 안내',
      'လျှောက်ထားစဉ် ဖောက်သည် မည်သူမည်ဝါ စိစစ်ခြင်း'
    ),
    tr(
      'At the branch, an officer compares the name and address on the application with the identity and household documents. Customers who have moved or changed their name can explain the difference during this check.\n\nPlease bring your NRC or driving license and household certificate. The contact form on this demonstration site does not accept identity documents.',
      '영업점 직원은 신청서의 이름과 주소를 신분증 및 세대등록증과 대조합니다. 이사나 개명으로 정보가 달라진 경우 확인 과정에서 알려 주세요.\n\n주민등록증 또는 운전면허증과 세대등록증을 지참하세요. 이 시연 사이트의 문의 양식에서는 신분증을 접수하지 않습니다.',
      'ရုံးခွဲ၌ လျှောက်လွှာပါ အမည်နှင့် လိပ်စာကို သက်သေခံကတ်၊ အိမ်ထောင်စုစာရင်းတို့နှင့် တိုက်စစ်သည်။ ပြောင်းရွှေ့ထားခြင်း သို့မဟုတ် အမည်ပြောင်းထားခြင်းရှိပါက ရှင်းပြနိုင်သည်။\n\nမှတ်ပုံတင် သို့မဟုတ် ယာဉ်မောင်းလိုင်စင်နှင့် အိမ်ထောင်စုစာရင်း ယူလာပါ။ သရုပ်ပြဆက်သွယ်ရေးပုံစံမှ သက်သေခံကတ် လက်မခံပါ။'
    )
  ),
  article(
    'budget',
    'activities',
    '2026-11-27',
    tr(
      'Market vendors in Mandalay and Bago practise household budgeting',
      '만달레이·바고 시장 상인을 위한 가계부 실습',
      'မန္တလေးနှင့် ပဲခူးမှ ဈေးသည်များ အိမ်သုံးစာရင်း လေ့ကျင့်'
    ),
    tr(
      'Market vendors brought examples of daily expenses to workshops in Mandalay and Bago. On one sheet they recorded purchases and sales. On a second they listed rent, meals and school transport.\n\nThe groups then marked costs that came only once a term. Several participants added a separate line for school supplies after seeing how a single large purchase changed an otherwise ordinary week.',
      '만달레이와 바고의 시장 상인들은 일상 지출 사례를 가져와 한 장에는 매입·매출을, 다른 한 장에는 임대료와 식비, 통학비를 기록했습니다.\n\n학기마다 한 번씩 드는 비용도 표시했습니다. 큰 지출 한 건이 한 주의 살림에 미치는 영향을 확인한 참가자들은 학용품비 항목을 따로 추가했습니다.',
      'မန္တလေးနှင့် ပဲခူးတွင် ဈေးသည်များက တစ်နေ့တာ အသုံးစရိတ်များ ယူလာကြသည်။ တစ်ရွက်တွင် အရောင်းအဝယ်၊ နောက်တစ်ရွက်တွင် အိမ်လခ၊ စားစရိတ်နှင့် ကျောင်းကြိုပို့ခ မှတ်တမ်းတင်သည်။\n\nကျောင်းဖွင့်ချိန် တစ်ကြိမ်သာကုန်သည့် စရိတ်ကိုပါ မှတ်ကြသည်။ တစ်ပတ်စာအပေါ် သက်ရောက်မှု မြင်ပြီးနောက် အချို့က ကျောင်းသုံးပစ္စည်းအတွက် သီးခြားစာရင်း ထည့်ခဲ့သည်။'
    )
  ),
  article(
    'fishery',
    'news',
    '2026-11-20',
    tr(
      'Ayeyarwaddy branches introduce the Fishery Products Loan',
      '에야와디 영업점 수산업 대출 소개',
      'ဧရာဝတီရုံးခွဲများတွင် ရေထွက်ပစ္စည်းချေးငွေ မိတ်ဆက်'
    ),
    tr(
      'Teams in the delta have introduced a product guide for fish farmers, fishing households and traders. It follows a catch from pond to market and identifies expenses such as feed, nets and ice along the way.\n\nThe guide is listed under Individual Loan. Visitors can select Fishery Products Loan to review the shared eligibility criteria and open an estimate for their planned purchase.',
      '삼각주 지역 직원들이 양식업자와 어가, 상인을 위한 상품 안내를 마련했습니다. 양식장에서 시장에 이르기까지 사료와 그물, 얼음 등에 드는 비용을 살펴봅니다.\n\n개인대출에서 수산업 대출을 선택하면 공통 신청 자격을 확인하고 필요한 비용에 맞춰 예상 상환액을 계산할 수 있습니다.',
      'မြစ်ဝကျွန်းပေါ်ဒေသမှ ဝန်ထမ်းများက ငါးမွေးသူ၊ ဖမ်းသူနှင့် ကုန်သည်များအတွက် လမ်းညွှန် မိတ်ဆက်ခဲ့သည်။ ကန်မှ ဈေးအထိ ငါးစာ၊ ပိုက်ကွန်နှင့် ရေခဲစရိတ်များကို ရှင်းပြထားသည်။\n\nတစ်ဦးချင်းချေးငွေအောက်ရှိ ရေထွက်ပစ္စည်းချေးငွေကို ရွေး၍ အရည်အချင်းများ ကြည့်ပြီး လိုအပ်ငွေအတွက် ပြန်ဆပ်ငွေ တွက်နိုင်သည်။'
    )
  ),
  article(
    'fees',
    'notices',
    '2026-11-10',
    tr(
      'Notice on interest rates, service fees and compulsory savings',
      '금리·수수료 및 의무저축 안내',
      'အတိုးနှုန်း၊ ဝန်ဆောင်ခနှင့် မဖြစ်မနေစုငွေဆိုင်ရာ အသိပေးချက်'
    ),
    tr(
      'The demo calculator starts at the annual ceilings of 28% interest and 2% fees. The fee is proportional to the loan term. The savings reserve is modelled at 3% for individual loans and 5% for group loans.\n\nThe net payout shows the amount left after both deductions. Total repayment combines loan principal with interest. Expand the schedule to see the timing of these payments.',
      '시연용 계산기의 초기값은 상한인 연 이자율 28%, 연 수수료율 2%입니다. 수수료는 기간에 비례하며 의무저축은 개인 3%, 그룹 5%로 계산합니다.\n\n실수령액은 두 항목을 공제한 금액입니다. 총 상환액은 원금과 이자를 합한 금액입니다. 상환 일정을 펼쳐 납입 시점을 확인하세요.',
      'နမူနာတွက်စက်တွင် နှစ်စဉ်အတိုး အများဆုံး ၂၈% နှင့် ဝန်ဆောင်ခ ၂% မှ စတင်ထားသည်။ ဝန်ဆောင်ခကို သက်တမ်းအလိုက်တွက်ပြီး စုငွေကို တစ်ဦးချင်း ၃%၊ အုပ်စု ၅% သတ်မှတ်ထားသည်။\n\nနှစ်မျိုးလုံးနုတ်ပြီး ကျန်ငွေမှာ အသားတင်ရငွေဖြစ်သည်။ စုစုပေါင်းပြန်ဆပ်ငွေမှာ အရင်းနှင့်အတိုး ပေါင်းထားခြင်းဖြစ်သည်။ ပေးရက်ကို ဇယားတွင် ကြည့်ပါ။'
    )
  ),
]
