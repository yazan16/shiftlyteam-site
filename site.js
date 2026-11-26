const copy = {
  navHow: 'كيف تشتغل', navDemo: 'جرّب العرض', market: 'طاقم مرن · الأردن',
  hero1: 'الشفت المناسب.', hero2: 'بمكانه.', lead: 'Shiftly بتربط الشركات اللي بتحتاج دعم إضافي بأشخاص بدوروا على شفتات مرنة وقريبة.',
  heroCta: 'شوف رحلة الشفت', sceneCity: 'عمّان، الأردن', sceneTag: 'شفت تجريبي', sceneRole: 'دعم صالة مقهى', sceneWhen: 'عمّان · ٤ ساعات',
  sceneChip: 'قريب منك', sceneCaption: 'رسم توضيحي · مش موقع حي', howK: 'كيف بتشتغل', howTitle: 'من نشر الشفت لتسجيل الحضور.',
  post: 'انشر الشفت', postBody: 'الشركة بتحدد الدور والوقت ومكان الشغل، والعامل بعرف التفاصيل قبل ما يقدّم.',
  match: 'لاقِ شغل قريب', matchBody: 'العامل بشوف المواقع والتفاصيل، بقدّم على الشفت المناسب، وبعرف إذا الشركة اختارته.',
  check: 'تحقّق من الحضور', checkBody: 'بموقع الشغل، تأكيد الموقع بدعم تسجيل الحضور والانصراف، والفريق براجع الحالات اللي بتحتاج متابعة.',
  demoK: 'جولة بدقيقة', demoTitle: 'ثلاث وجهات نظر. شفت واحد.', demoIntro: 'جرّب نفس شفت المقهى من كل جهة. البيانات توضيحية، وما بنطلب موقع جهازك.',
  business: 'الشركة', worker: 'العامل', operations: 'العمليات', sample: 'بيانات توضيحية',
  pilotK: 'نقطة البداية', pilotTitle: 'ابدأ بموقع واحد ودور واحد.', pilotBody: 'ابدأ بدور بتقدر الشركة تشرحه بتدريب قصير: دعم صالة مقهى، استقبال فعالية، أو ترتيب مخزون متجر. توسّع بعد ما تختبر الشغل على أرض الواقع.',
  again: 'شوف العرض التجريبي', foot: 'شغل مرن، للأردن.', back: 'أعلى الصفحة',
}
const examples = {
  en: {
    business: ['Post a shift for your team','Set the role, time, entrance and headcount in a single post.',[['Role','Café floor support'],['Time','16:00–20:00'],['Worksite','Amman · Entrance A']]],
    worker: ['Find a shift that fits','Review the hours and entrance, apply, then check your assignment before traveling.',[['Example distance','1.2 km'],['Time','16:00–20:00'],['Assignment','Confirmed (example)']]],
    operations: ['See how attendance is recorded','Review clock-in against the selected worksite zone. Follow up when there’s an exception.',[['Zone','150 m from Entrance A'],['Clock-in','15:57 (example)'],['Status','Inside zone (example)']]],
  },
  ar: {
    business: ['انشر شفت لفريقك','حدّد الدور والوقت والمدخل والعدد بإعلان واحد.',[['الدور','دعم صالة مقهى'],['الوقت','١٦:٠٠–٢٠:٠٠'],['الموقع','عمّان · المدخل أ']]],
    worker: ['لاقِ شفت بناسبك','راجع الوقت والمدخل، قدّم، وتأكد من تعيينك قبل ما تروح.',[['مسافة تجريبية','١٫٢ كم'],['الوقت','١٦:٠٠–٢٠:٠٠'],['التعيين','مؤكّد (مثال)']]],
    operations: ['شوف كيف تم تسجيل الحضور','راجع الحضور مقابل منطقة العمل المحددة وتابع الحالات الاستثنائية.',[['المنطقة','١٥٠ متر من المدخل أ'],['الحضور','١٥:٥٧ (مثال)'],['الحالة','داخل المنطقة (مثال)']]],
  },
}
const english = {}
const labels = [...document.querySelectorAll('[data-t]')]
for (const element of labels) english[element.dataset.t] = element.textContent
const language = document.getElementById('language')
const demoSwitch = document.getElementById('demo-switch')
let locale = 'en'
let view = 'business'

function renderDemo() {
  const [heading, body, fields] = examples[locale][view]
  document.getElementById('demo-heading').textContent = heading
  document.getElementById('demo-body').textContent = body
  document.getElementById('demo-fields').replaceChildren(...fields.map(([label, value]) => {
    const row = document.createElement('div')
    const term = document.createElement('dt')
    const detail = document.createElement('dd')
    term.textContent = label
    detail.textContent = value
    row.append(term, detail)
    return row
  }))
}
for (const button of demoSwitch.querySelectorAll('button')) button.addEventListener('click', () => {
  if (button.dataset.view === view) return
  view = button.dataset.view
  for (const control of demoSwitch.querySelectorAll('button')) control.setAttribute('aria-pressed', String(control === button))
  renderDemo()
})
language.addEventListener('click', () => {
  locale = locale === 'en' ? 'ar' : 'en'
  const arabic = locale === 'ar'
  document.documentElement.lang = locale
  document.documentElement.dir = arabic ? 'rtl' : 'ltr'
  document.title = arabic ? 'Shiftly — الشفت المناسب بمكانه' : 'Shiftly — Make the shift.'
  language.lang = arabic ? 'en' : 'ar'
  language.textContent = arabic ? 'English' : 'العربية'
  language.setAttribute('aria-label', arabic ? 'Show this site in English' : 'عرض الموقع بالعربية')
  demoSwitch.setAttribute('aria-label', arabic ? 'اختر طريقة العرض التجريبي' : 'Choose a demo perspective')
  document.querySelector('.skip').textContent = arabic ? 'انتقل للمحتوى' : 'Skip to content'
  for (const element of labels) element.textContent = (arabic ? copy : english)[element.dataset.t]
  renderDemo()
})
