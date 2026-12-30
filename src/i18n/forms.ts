import { tr } from './types'

export const forms = {
  inquiry: tr('Contact Inquiry', '고객 문의', 'မေးမြန်းရန်'),
  name: tr('Name', '성명', 'အမည်'),
  email: tr('Email', '이메일', 'အီးမေးလ်'),
  subject: tr('Subject', '제목', 'အကြောင်းအရာ'),
  message: tr('Message', '문의 내용', 'မေးမြန်းလိုသည့်အချက်'),
  motivation: tr(
    'Relevant experience and motivation',
    '관련 경력 및 지원 동기',
    'သက်ဆိုင်ရာအတွေ့အကြုံနှင့် လျှောက်ထားရသည့်အကြောင်း'
  ),
  send: tr('Send inquiry', '문의하기', 'မေးမြန်းချက်ပေးပို့ရန်'),
  formNote: tr(
    'Demo only. Use sample details. Nothing is saved or sent.',
    '시연용입니다. 예시 정보를 입력하세요. 입력 내용은 저장하거나 전송하지 않습니다.',
    'သရုပ်ပြရန်သာ။ နမူနာအချက်အလက် ဖြည့်ပါ။ သိမ်းဆည်းခြင်း၊ ပေးပို့ခြင်း မရှိပါ။'
  ),
  invalid: tr(
    'Check all fields, including your phone number and email address.',
    '전화번호와 이메일을 포함해 모든 입력란을 확인해 주세요.',
    'ဖုန်းနှင့် အီးမေးလ်အပါအဝင် အကွက်အားလုံးကို စစ်ဆေးပါ။'
  ),
  sent: tr(
    'Thank you. Your demo inquiry is complete.',
    '감사합니다. 모의 문의를 완료했습니다.',
    'ကျေးဇူးတင်ပါသည်။ နမူနာမေးမြန်းမှု ပြီးပါပြီ။'
  ),
  again: tr('Start again', '다시 작성', 'ပြန်ဖြည့်ရန်'),
  apply: tr('Demo application', '모의 입사 지원', 'နမူနာအလုပ်လျှောက်လွှာ'),
  submit: tr('Submit application', '지원서 제출', 'လျှောက်လွှာတင်ရန်'),
  applied: tr(
    'Thank you. Your demo application is complete.',
    '감사합니다. 모의 입사 지원을 완료했습니다.',
    'ကျေးဇူးတင်ပါသည်။ နမူနာအလုပ်လျှောက်ထားမှု ပြီးပါပြီ။'
  ),
  errRequired: tr('Fill in this field.', '필수 입력 항목입니다.', 'ဤအကွက်ကို ဖြည့်ပါ။'),
  errEmail: tr(
    'Enter a valid email address.',
    '올바른 이메일 주소를 입력해 주세요.',
    'မှန်ကန်သော အီးမေးလ်လိပ်စာ ထည့်ပါ။'
  ),
  errPhone: tr(
    'Enter a phone number with 7 to 15 digits.',
    '전화번호는 숫자 7~15자리로 입력해 주세요.',
    'ဖုန်းနံပါတ်ကို ဂဏန်း ၇ လုံးမှ ၁၅ လုံးအထိ ထည့်ပါ။'
  ),
  submitFailed: tr(
    'Unable to submit. Please try again.',
    '접수되지 않았습니다. 다시 시도해 주세요.',
    'ပေးပို့၍ မရပါ။ ထပ်မံကြိုးစားပါ။'
  ),
}
