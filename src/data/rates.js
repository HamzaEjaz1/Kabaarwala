export const RATE_ITEMS = [
  { id: 'newspaper', name: 'Newspaper (raddi)', nameUr: 'اخبار', rate: 60, category: 'paper', unit: 'kg' },
  { id: 'cardboard', name: 'Cardboard', nameUr: 'کارٹن', rate: 45, category: 'paper', unit: 'kg' },
  { id: 'books', name: 'Books and copies', nameUr: 'کتابیں', rate: 40, category: 'paper', unit: 'kg' },
  { id: 'plastic', name: 'Plastic (mixed)', nameUr: 'پلاسٹک', rate: 60, category: 'plastic', unit: 'kg' },
  { id: 'iron', name: 'Iron (loha)', nameUr: 'لوہا', rate: 120, category: 'metal', unit: 'kg' },
  { id: 'steel', name: 'Steel', nameUr: 'سٹیل', rate: 140, category: 'metal', unit: 'kg' },
  { id: 'aluminium', name: 'Aluminium', nameUr: 'ایلومینیم', rate: 350, category: 'metal', unit: 'kg' },
  { id: 'brass', name: 'Brass (peetal)', nameUr: 'پیتل', rate: 1200, category: 'metal', unit: 'kg' },
  { id: 'copper', name: 'Copper (tanba)', nameUr: 'تانبا', rate: 2000, category: 'metal', unit: 'kg' },
  { id: 'ewaste', name: 'E-waste', nameUr: 'ای وaste', rate: null, category: 'other', unit: 'inspection', label: 'On inspection' },
  { id: 'appliances', name: 'Appliances (AC, fridge)', nameUr: 'سامان', rate: null, category: 'other', unit: 'inspection', label: 'On inspection' },
]

export const BUY_CATEGORIES = [
  { id: 'raddi', title: 'Raddi', desc: 'Newspaper, magazines', icon: '📰', color: 'from-amber-100 to-amber-200' },
  { id: 'cardboard', title: 'Cardboard', desc: 'Boxes, cartons', icon: '📦', color: 'from-orange-100 to-orange-200' },
  { id: 'plastic', title: 'Plastic', desc: 'Bottles, containers', icon: '🥤', color: 'from-cyan-100 to-cyan-200' },
  { id: 'iron', title: 'Iron and steel', desc: 'Rods, sheets, utensils', icon: '🔩', color: 'from-slate-200 to-slate-300' },
  { id: 'copper', title: 'Copper and brass', desc: 'Wires, fittings', icon: '🔌', color: 'from-amber-200 to-yellow-300' },
  { id: 'aluminium', title: 'Aluminium', desc: 'Cans, frames, pots', icon: '🥫', color: 'from-gray-200 to-gray-300' },
  { id: 'ewaste', title: 'E-waste', desc: 'Phones, laptops, wires', icon: '📱', color: 'from-violet-100 to-violet-200' },
  { id: 'appliances', title: 'Appliances', desc: 'AC, fridge, washing machine', icon: '❄️', color: 'from-blue-100 to-blue-200' },
  { id: 'batteries', title: 'Batteries', desc: 'UPS and car batteries', icon: '🔋', color: 'from-lime-100 to-lime-200' },
  { id: 'glass', title: 'Glass', desc: 'Bottles, jars', icon: '🫙', color: 'from-sky-100 to-sky-200' },
]

export const FAQ_ITEMS = [
  {
    q: 'Is pickup really free?',
    a: 'Yes. There are no pickup or visit charges. You only receive money, you never pay.',
  },
  {
    q: 'How do I know the weight is correct?',
    a: 'Every pickup uses a calibrated digital scale. The reading is shown to you on the spot. You can ask for a re-weigh any time before payment.',
  },
  {
    q: 'How and when do I get paid?',
    a: 'You get paid instantly after weighing — cash, JazzCash, Easypaisa or bank transfer. We send a receipt on WhatsApp with the breakdown.',
  },
  {
    q: 'Is there a minimum quantity?',
    a: 'No strict minimum for homes. Even a small bundle of raddi is welcome. For very small amounts, booking via WhatsApp helps us route efficiently.',
  },
  {
    q: 'Why do rates change?',
    a: 'Scrap prices follow global commodity markets. We publish fixed daily rates on this site so everyone gets the same fair price that day.',
  },
  {
    q: 'Who comes to my home?',
    a: 'A verified Kabaar Wala rider in uniform with an ID card. They carry the digital scale and payment options you chose when booking.',
  },
  {
    q: 'Which cities do you cover?',
    a: 'We currently serve Islamabad. Pickups are available Monday to Saturday, 9 am to 7 pm.',
  },
  {
    q: 'Do you work with businesses?',
    a: 'Yes. Shops, offices and factories get scheduled pickups, bulk rates, monthly statements and recycling certificates for CSR reporting.',
  },
  {
    q: 'Can corporates book weekend waste pickup (B2B)?',
    a: 'Yes. We are open for B2B collaboration. Corporate offices can schedule fixed Saturday or Sunday pickups for paper, cardboard and scrap accumulated during the week — with volume rates, weighing on site and monthly records for your team.',
  },
]

export const WHATSAPP = '923118203633'
export const WHATSAPP_DISPLAY = '+92 311 8203633'