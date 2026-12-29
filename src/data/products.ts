import type { SymbolId } from '../components/SvgSprite'
import type { LoanType } from '../lib/calculator'
import { tr, type Localized } from './labels'

function product(type: LoanType, id: string, icon: SymbolId, name: Localized, description: Localized, uses: Localized) {
  return { type, id, icon, name, description, uses }
}
export const products = [
  product('individual', 'agriculture', 'ico-agriculture',
    tr('Agriculture Loan-Individual', '개인 농업대출', 'တစ်ဦးချင်း စိုက်ပျိုးရေးချေးငွေ'),
    tr('Cover the cost of planting and tending crops while you wait for harvest income.', '수확 대금이 들어오기 전까지 파종과 재배에 필요한 비용을 지원합니다.', 'သီးနှံရောင်းရငွေ မရမီ စိုက်ပျိုးပြုစုစရိတ်အတွက် ရယူနိုင်ပါသည်။'),
    tr('Seeds · Fertiliser · Field labour', '종자 · 비료 · 인건비', 'မျိုးစေ့ · မြေဩဇာ · လုပ်အားခ')),
  product('individual', 'enterprise', 'ico-enterprise',
    tr('Enterprise Loan', '사업자대출', 'လုပ်ငန်းချေးငွေ'),
    tr('Keep a shop or workshop running while you replenish stock or replace equipment.', '상점이나 공방의 재고를 보충하고 노후 설비를 교체할 때 이용하세요.', 'ဆိုင်နှင့် အလုပ်ရုံများအတွက် ကုန်ဖြည့်ရန် သို့မဟုတ် စက်ပစ္စည်း အစားထိုးရန် သုံးနိုင်ပါသည်။'),
    tr('Inventory · Tools · Shop repairs', '재고 · 공구 · 점포 수리', 'ကုန်ပစ္စည်း · ကိရိယာ · ဆိုင်ပြင်ဆင်မှု')),
  product('individual', 'staff', 'ico-staff',
    tr('Staff Loan', '직장인대출', 'ဝန်ထမ်းချေးငွေ'),
    tr('Salaried employees can cover family expenses without operating a business in the branch area.', '영업점 관할 지역에서 사업을 하지 않는 급여소득자도 생활자금을 신청할 수 있습니다.', 'လစာရဝန်ထမ်းများသည် ရုံးခွဲနယ်မြေတွင် ကိုယ်ပိုင်လုပ်ငန်း မရှိလည်း မိသားစုစရိတ်အတွက် လျှောက်နိုင်ပါသည်။'),
    tr('Living costs · Family events · Medical bills', '생활비 · 경조사비 · 의료비', 'နေထိုင်စရိတ် · မိသားစုပွဲ · ဆေးဖိုး')),
  product('individual', 'grocery', 'ico-grocery',
    tr('Green Grocery Wholesale Loan', '청과 도매업 대출', 'ဟင်းသီးဟင်းရွက် လက်ကားချေးငွေ'),
    tr('Pay growers for fresh produce before retailers settle their invoices.', '소매점에서 대금을 받기 전에 농가에 지급할 매입 자금을 마련하세요.', 'လက်လီဆိုင်များမှ ငွေမရမီ စိုက်ပျိုးသူများထံမှ သီးနှံဝယ်ယူနိုင်ပါသည်။'),
    tr('Bulk purchases · Transport · Storage crates', '대량 매입 · 운송 · 보관 상자', 'အစုလိုက်ဝယ်ယူမှု · သယ်ယူခ · သိုလှောင်ပုံး')),
  product('individual', 'fishery', 'ico-fishery',
    tr('Fishery Products Loan', '수산업 대출', 'ရေထွက်ပစ္စည်းချေးငွေ'),
    tr('Finance fishing, pond farming and the handling of fresh catch on its way to market.', '어획과 양식부터 시장 출하 전 신선도 유지까지 필요한 비용을 지원합니다.', 'ငါးဖမ်းခြင်း၊ မွေးမြူခြင်းနှင့် ဈေးသို့ လတ်ဆတ်စွာ ပို့ဆောင်ခြင်းအတွက် ဖြစ်ပါသည်။'),
    tr('Nets · Feed · Ice and cold storage', '그물 · 사료 · 냉장 보관', 'ပိုက်ကွန် · ငါးစာ · ရေခဲနှင့် အအေးခန်း')),
  product('individual', 'foreign', 'ico-foreign',
    tr('Foreign Job Loan', '해외취업 대출', 'ပြည်ပအလုပ်အကိုင်ချေးငွေ'),
    tr('Prepare for a confirmed overseas job before receiving your first pay.', '해외 취업이 확정된 분의 첫 급여 전 출국 준비 비용을 지원합니다.', 'ပြည်ပအလုပ်ရရှိပြီး ပထမလစာ မရမီ ထွက်ခွာရန် ပြင်ဆင်စရိတ်အတွက် ဖြစ်ပါသည်။'),
    tr('Travel · Visa · Training', '교통비 · 비자 · 교육비', 'ခရီးစရိတ် · ဗီဇာ · သင်တန်း')),
  product('individual', 'housing', 'ico-housing',
    tr('Housing Loan', '주택대출', 'အိမ်ရာချေးငွေ'),
    tr('Improve your family home, from replacing a leaking roof to adding a room.', '지붕 누수 보수부터 방 증축까지 거주 중인 집을 개선하는 데 이용하세요.', 'နေအိမ်အမိုး ယိုစိမ့်မှု ပြုပြင်ခြင်းမှ အခန်းထပ်တိုးခြင်းအထိ သုံးနိုင်ပါသည်။'),
    tr('Roofing · Plumbing · Electrical work', '지붕 · 배관 · 전기 공사', 'အမိုး · ရေပိုက် · လျှပ်စစ်သွယ်တန်းမှု')),
  product('individual', 'university', 'ico-university',
    tr('University Education Loan', '대학 학자금대출', 'တက္ကသိုလ်ပညာရေးချေးငွေ'),
    tr('Students and parents can plan for the start of a university or college term.', '대학생과 학부모가 새 학기 등록금과 생활비를 준비할 수 있습니다.', 'ကျောင်းသားနှင့် မိဘများ တက္ကသိုလ် စာသင်နှစ်အစ ကုန်ကျစရိတ်ကို ပြင်ဆင်နိုင်ပါသည်။'),
    tr('Tuition · Books · Accommodation', '등록금 · 교재비 · 기숙사비', 'ကျောင်းလခ · စာအုပ် · အဆောင်ခ')),
  product('group', 'regular', 'ico-group',
    tr('Regular Loan', '일반대출', 'ပုံမှန်ချေးငွေ'),
    tr('Members guarantee one another to cover the everyday costs of small businesses.', '그룹 구성원이 서로 보증해 소규모 사업에 필요한 운영자금을 마련합니다.', 'အဖွဲ့ဝင်အချင်းချင်း အာမခံ၍ အသေးစားလုပ်ငန်း နေ့စဉ်ကုန်ကျငွေအတွက် ရယူနိုင်ပါသည်။'),
    tr('Stock · Stall rent · Supplies', '재고 · 가판대 임차료 · 소모품', 'ကုန်ဖြည့်ငွေ · ဆိုင်ခန်းခ · အသုံးအဆောင်')),
  product('group', 'agriculture-all', 'ico-agriculture',
    tr('Agriculture Loan (All Region)', '농업대출 (전 지역)', 'စိုက်ပျိုးရေးချေးငွေ (ဒေသအားလုံး)'),
    tr('Farming groups across our service regions can prepare for the growing season together.', '서비스 지역 전역의 농가가 함께 농번기 자금을 준비할 수 있습니다.', 'ဝန်ဆောင်မှုပေးရာ ဒေသအားလုံးရှိ တောင်သူအဖွဲ့များ ရာသီအလိုက် စိုက်ပျိုးစရိတ် ပြင်ဆင်နိုင်ပါသည်။'),
    tr('Seedlings · Irrigation · Equipment hire', '모종 · 관개 · 농기계 임차', 'ပျိုးပင် · ရေသွင်းခ · စက်ငှားခ')),
  product('group', 'extra', 'ico-enterprise',
    tr('Extra Loan', '추가대출', 'အပိုချေးငွေ'),
    tr('Meet a short-term increase in business costs when orders rise or equipment needs repair.', '주문 증가나 장비 수리로 일시적으로 늘어난 비용을 지원합니다.', 'အမှာစာများလာချိန်နှင့် စက်ပြင်ရန် လိုချိန်တွင် ခေတ္တတိုးလာသော စရိတ်ကို ဖြည့်ဆည်းပေးပါသည်။'),
    tr('Seasonal stock · Repairs · Delivery', '계절 상품 · 수리비 · 배송비', 'ရာသီကုန် · ပြင်ဆင်ခ · ပို့ဆောင်ခ')),
  product('group', 'health', 'ico-health',
    tr('Health Care Loan', '의료비대출', 'ကျန်းမာရေးစောင့်ရှောက်မှုချေးငွေ'),
    tr('Group members can spread the cost of treatment for themselves or their families.', '그룹 구성원 본인과 가족의 치료비 부담을 나누어 낼 수 있습니다.', 'အဖွဲ့ဝင်နှင့် မိသားစု၏ ဆေးကုသစရိတ်ကို အချိန်ခွဲ ပေးနိုင်ရန် ဖြစ်ပါသည်။'),
    tr('Clinic visits · Tests · Medication', '진료비 · 검사비 · 약제비', 'ဆေးခန်းပြခ · စစ်ဆေးခ · ဆေးဖိုး')),
  product('group', 'education', 'ico-university',
    tr('Basic Education Loan', '초·중등 교육비대출', 'အခြေခံပညာရေးချေးငွေ'),
    tr('Help children start primary or secondary school with the supplies they need.', '초·중등 자녀에게 필요한 새 학기 학용품을 준비하세요.', 'ကလေးများ အခြေခံပညာကျောင်းတက်ရန် လိုအပ်သော ပစ္စည်းများ ပြင်ဆင်နိုင်ပါသည်။'),
    tr('Uniforms · Textbooks · Transport', '교복 · 교과서 · 통학비', 'ကျောင်းဝတ်စုံ · ပြဋ္ဌာန်းစာအုပ် · ကြိုပို့ခ')),
]

export const documents = [
  tr('NRC or Driving License', '주민등록증(NRC) 또는 운전면허증', 'နိုင်ငံသားစိစစ်ရေးကတ် သို့မဟုတ် ယာဉ်မောင်းလိုင်စင်'),
  tr('Household Certificate', '세대등록증', 'အိမ်ထောင်စုစာရင်း'),
  tr('Farming Land & Garden Yard Ownership Document', '농지 및 과수원 소유 증명서', 'လယ်ယာမြေနှင့် ဥယျာဉ်ခြံမြေ ပိုင်ဆိုင်မှုစာရွက်စာတမ်း'),
  tr('Document of School & University', '학교 및 대학 관련 증명서', 'ကျောင်းနှင့် တက္ကသိုလ်ဆိုင်ရာ စာရွက်စာတမ်း'),
  tr('Document of Medical Treatment', '진료 증명서', 'ဆေးကုသမှုဆိုင်ရာ စာရွက်စာတမ်း'),
]

export function criteria(type: LoanType) {
  const single = type === 'individual'
  return [
    tr('18–65 years old', '만 18~65세', 'အသက် ၁၈ နှစ်မှ ၆၅ နှစ်အထိ'),
    tr('Agree to IBKCM rules and regulations.', 'IBKCM 규정에 동의해야 합니다.', 'IBKCM စည်းမျဉ်းများကို လိုက်နာရန် သဘောတူရမည်။'),
    tr('Live permanently in an approved village or ward.', '승인된 마을이나 구역에 상시 거주해야 합니다.', 'သတ်မှတ်ထားသော ကျေးရွာ သို့မဟုတ် ရပ်ကွက်တွင် အမြဲနေထိုင်ရမည်။'),
    tr('Operate an active business in the specified village or ward.', '해당 마을이나 구역에서 사업을 운영하고 있어야 합니다.', 'သတ်မှတ်ကျေးရွာ သို့မဟုတ် ရပ်ကွက်တွင် လက်ရှိလုပ်ငန်း လုပ်ကိုင်နေရမည်။'),
    tr('Only one applicant per household.', '한 가구당 한 명만 신청할 수 있습니다.', 'အိမ်ထောင်စုတစ်စုလျှင် တစ်ဦးသာ လျှောက်နိုင်သည်။'),
    single ? tr('Provide two guarantors from the centre.', '센터에서 보증인 두 명을 확보해야 합니다.', 'စင်တာမှ အာမခံသူ နှစ်ဦး ရှာဖွေပေးနိုင်ရမည်။')
      : tr('Find guarantors from the centre for the group guarantee.', '그룹 보증을 위해 센터에서 보증인을 확보해야 합니다.', 'အုပ်စုလိုက် အာမခံရန် စင်တာမှ အာမခံသူများ ရှာဖွေပေးနိုင်ရမည်။'),
    tr('Be able to repay on the schedule set by IBKCM.', 'IBKCM이 정한 일정에 따라 상환할 능력이 있어야 합니다.', 'IBKCM သတ်မှတ်သည့်အတိုင်း ပြန်ဆပ်နိုင်ရမည်။'),
  ]
}
export const exemption = tr('Staff Loan exempt', '직장인대출 제외', 'ဝန်ထမ်းချေးငွေ မပါ')

export const terms = {
  amount: [tr('Up to MMK 10,000,000', '최대 1,000만 짯', 'ကျပ် သိန်း ၁၀၀ အထိ'), tr('Up to MMK 15,000,000', '최대 1,500만 짯', 'ကျပ် သိန်း ၁၅၀ အထိ')],
  term: [tr('4–24 months by product', '상품별 4~24개월', 'အမျိုးအစားအလိုက် ၄–၂၄ လ'), tr('4–12 months by product', '상품별 4~12개월', 'အမျိုးအစားအလိုက် ၄–၁၂ လ')],
  repay: [tr('Monthly installments or bullet at maturity, depending on product', '상품별 매월 분할상환 또는 만기 일시상환', 'အမျိုးအစားအလိုက် လစဉ် သို့မဟုတ် သက်တမ်းပြည့် တစ်ကြိမ်တည်း')],
  rate: [tr('Up to 28% p.a.', '최고 연 28%', 'တစ်နှစ် ၂၈% အထိ')],
  fee: [tr('Up to 2% p.a.', '최대 연 2%', 'တစ်နှစ် ၂% အထိ')],
  saving: [tr('Up to 3% of disbursement', '대출 실행액의 최대 3%', 'ထုတ်ချေးငွေ၏ ၃% အထိ'), tr('5% of disbursement', '대출 실행액의 5%', 'ထုတ်ချေးငွေ၏ ၅%')],
  guarantee: [tr('2 guarantors', '보증인 2명', 'အာမခံသူ ၂ ဦး'), tr('Group-Wise Guarantee mandatory', '그룹 상호보증 필수', 'အုပ်စုလိုက် အာမခံရမည်')],
}
