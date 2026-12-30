import { common } from './common'
import { tr } from './types'

export const loans = {
  subLead: tr(
    'Borrow up to MMK 10 million over 4 to 24 months for farming, business, housing or study.',
    '농사와 사업, 주택과 학업을 위해 최대 1,000만 짯을 4~24개월 동안 이용하세요.',
    'စိုက်ပျိုးရေး၊ လုပ်ငန်း၊ အိမ်ရာနှင့် ပညာရေးအတွက် ကျပ် သိန်း ၁၀၀ အထိ ၄ လမှ ၂၄ လအတွင်း ချေးယူနိုင်ပါသည်။'
  ),
  subChoose: tr('Choose a loan', '대출 선택', 'ချေးငွေ ရွေးချယ်ရန်'),
  subTerms: tr('Terms and conditions', '대출 조건', 'စည်းကမ်းချက်များ'),
  subCriteria: tr('Who can apply', '신청 자격', 'လျှောက်ထားနိုင်သူများ'),
  subDocuments: tr('Required documents', '필요 서류', 'လိုအပ်သောစာရွက်စာတမ်းများ'),
  subApply: common.commonFinder,
  type: tr('Loan type', '대출 구분', 'ချေးငွေအမျိုးအစား'),
  amount: tr('Loan amount', '대출금액', 'ချေးငွေပမာဏ'),
  term: tr('Loan term', '대출기간', 'ချေးငွေသက်တမ်း'),
  rate: tr('Interest rate', '대출금리', 'အတိုးနှုန်း'),
  fee: tr('Service fee', '수수료', 'ဝန်ဆောင်ခ'),
  saving: tr('Compulsory saving', '의무저축', 'မဖြစ်မနေစုငွေ'),
  guarantee: tr('Guarantee', '보증', 'အာမခံ'),
  repay: tr('Repayment', '상환방식', 'ပြန်ဆပ်နည်း'),
  monthly: tr('Monthly installments', '매월 원리금균등상환', 'လစဉ် အရစ်ကျ'),
  bullet: tr('Bullet at maturity', '만기 일시상환', 'သက်တမ်းပြည့် တစ်ကြိမ်တည်း'),
  months: tr('months', '개월', 'လ'),
  annual: tr('% p.a.', '연 %', 'နှစ်စဉ် %'),
  calculate: tr('Calculate repayments', '상환금 계산하기', 'ပြန်ဆပ်ငွေ တွက်ရန်'),
  calcLead: tr(
    'Estimate your repayments and see how much cash you would receive.',
    '예상 상환액과 실제 수령액을 미리 계산해 보세요.',
    'ပြန်ဆပ်ရမည့်ငွေနှင့် လက်ခံရရှိမည့်ငွေကို ကြိုတင်တွက်ကြည့်ပါ။'
  ),
  installment: tr('Monthly payment', '월 상환액', 'လစဉ်ပေးသွင်းငွေ'),
  maturity: tr('Bullet maturity payment', '만기 상환액', 'သက်တမ်းပြည့် ပေးသွင်းငွေ'),
  totalInterest: tr('Total interest', '총 이자', 'စုစုပေါင်းအတိုး'),
  net: tr('Net payout', '실수령액', 'အသားတင်ရငွေ'),
  total: tr('Total repayment', '총 상환액', 'စုစုပေါင်းပြန်ဆပ်ငွေ'),
  estimate: tr(
    'Estimate only. Fees are prorated by term. The fee and compulsory saving are deducted upfront. Monthly interest is calculated on the outstanding balance.',
    '예상 금액입니다. 대출기간에 비례한 수수료와 의무저축액은 대출 실행 시 공제됩니다. 월 이자는 남은 원금에 대해 계산합니다.',
    'ခန့်မှန်းတွက်ချက်မှု ဖြစ်ပါသည်။ သက်တမ်းအလိုက် ဝန်ဆောင်ခနှင့် မဖြစ်မနေစုငွေကို ကြိုတင်နုတ်ယူပါသည်။ လစဉ်အတိုးကို လက်ကျန်အရင်းပေါ်တွင် တွက်ပါသည်။'
  ),
  schedule: tr('Repayment schedule', '상환 일정', 'ပြန်ဆပ်ရမည့် အချိန်ဇယား'),
  month: tr('Month', '회차', 'လ'),
  payment: tr('Payment', '상환액', 'ပေးသွင်းငွေ'),
  principal: tr('Principal', '원금', 'အရင်း'),
  interest: tr('Interest', '이자', 'အတိုး'),
  balance: tr('Balance', '대출잔액', 'လက်ကျန်'),
  eligibility: tr('Terms & Eligibility', '대출 조건 및 자격', 'စည်းကမ်းနှင့် အရည်အချင်း'),
  comparison: tr(
    'Individual vs. Group Loan',
    '개인대출과 그룹대출 비교',
    'တစ်ဦးချင်းနှင့် အုပ်စုချေးငွေ နှိုင်းယှဉ်ချက်'
  ),
  groupLead: tr(
    'Choose from five group loans of up to MMK 15 million over 4 to 12 months.',
    '상호보증으로 최대 1,500만 짯까지 4~12개월간 이용할 수 있는 다섯 가지 상품입니다.',
    '၄ လမှ ၁၂ လအထိ ကျပ်သိန်း ၁၅၀ အထိ ရယူနိုင်သော အုပ်စုချေးငွေ ၅ မျိုးမှ ရွေးပါ။'
  ),
  applicable: tr(
    'Land, education and medical records apply only where relevant to your loan.',
    '토지, 교육, 의료 관련 서류는 해당하는 경우에만 제출합니다.',
    'မြေယာ၊ ပညာရေးနှင့် ဆေးကုသမှုစာရွက်စာတမ်းများကို သက်ဆိုင်ရာချေးငွေအတွက်သာ တင်ပြပါ။'
  ),
}
