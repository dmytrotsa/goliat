import type { Locale } from '../src/i18n/locales'
import type { Topic } from '../src/lib/site-shared'

export const tr = (pl: string, uk: string, en: string) => ({ pl, uk, en })
type Translation = ReturnType<typeof tr>

export function localized(value: Translation, locale: Locale): string
export function localized<T>(value: T, locale: Locale): T
export function localized(value: unknown, locale: Locale): unknown {
  if (Array.isArray(value)) return value.map(item => localized(item, locale))
  if (value && typeof value === 'object') {
    if ('pl' in value && 'uk' in value && 'en' in value) return (value as Translation)[locale]
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, localized(item, locale)]))
  }
  return value
}

const btn = (label: Translation, href: string, topic?: Topic, mode = 'link') => ({ label, href, topic, mode })
const popup = btn(tr('Skontaktuj się z nami', 'Зв’яжіться з нами', 'Contact us'), '#contact', 'other', 'popup')
const heading = (eyebrow: Translation, title: Translation, description?: Translation) => ({ eyebrow, title, description })
const quote = tr('Transport i wycena', 'Перевезення та розрахунок вартості', 'Transport and quote')
const partnership = tr('Współpraca', 'Співпраця', 'Partnership')
const careers = tr('Kariera', 'Кар’єра', 'Careers')
const other = tr('Inne pytanie', 'Інше питання', 'Other enquiry')
const contact = tr('Kontakt', 'Контакти', 'Contact')
const nav = [
  ['home', tr('Strona Głowna', 'Головна', 'Home')],
  ['services', tr('Usługi', 'Послуги', 'Services')],
  ['about', tr('O nas', 'Про нас', 'About')],
  ['fleet', tr('Flota', 'Автопарк', 'Fleet')],
  ['careers', careers],
  ['reviews', tr('Opinie', 'Відгуки', 'Reviews')],
  ['contact', contact],
] as const
const menu = nav.map(([section, label]) => ({ section, label }))
const tagline = tr('Transport i logistyka w Polsce i Europie.', 'Перевезення й логістика в Польщі та Європі.', 'Transport and logistics in Poland and Europe.')

export const companyBody = tr(
  'Goliat Advice to transport i logistyka z myślą o Twoim biznesie. Łączymy organizację przewozów, spedycję i magazynowanie, aby towary sprawnie docierały do celu — w Polsce i Europie. Stawiamy na jasną komunikację i indywidualne podejście. Od pierwszego zapytania po rozładunek pomagamy zaplanować kolejne kroki i dobrać rozwiązanie do potrzeb Twojego ładunku.',
  'Goliat Advice організовує перевезення й логістику з урахуванням потреб вашого бізнесу. Ми поєднуємо перевезення, експедирування та зберігання, щоб вантажі вчасно діставалися місця призначення в Польщі та Європі. Ми цінуємо чітке спілкування й індивідуальний підхід. Від першого запиту до розвантаження допомагаємо спланувати кожен крок і знайти рішення для вашого вантажу.',
  'Goliat Advice provides transport and logistics with your business in mind. We combine haulage, freight forwarding and warehousing to move goods efficiently across Poland and Europe. We value clear communication and an individual approach. From the first enquiry to unloading, we help plan each step and find the right solution for your cargo.',
)

export const homepage = {
  hero: { title: tr('Transport i logistyka — prezentacja', 'Перевезення й логістика', 'Transport and logistics showcase') },
  partners: { eyebrow: tr('ZAUFALI NAM', 'НАМ ДОВІРЯЮТЬ', 'TRUSTED BY'), title: tr('Wybrani klienci Goliat Advice', 'Клієнти Goliat Advice', 'Selected Goliat Advice clients') },
  services: heading(tr('NASZE USŁUGI', 'НАШІ ПОСЛУГИ', 'OUR SERVICES'), tr('Kompleksowe rozwiązania\ntransportowe', 'Комплексні транспортні\nрішення', 'Comprehensive\ntransport solutions'), tr('Oferujemy nowoczesne i elastyczne rozwiązania logistyczne dopasowane do potrzeb Twojego biznesu.', 'Пропонуємо сучасні й гнучкі логістичні рішення для вашого бізнесу.', 'We offer modern, flexible logistics tailored to your business.')),
  advantages: heading(tr('Dlaczego my', 'Чому ми', 'Why us'), tr('Więcej niż transport', 'Більше, ніж перевезення', 'More than transport'), tr('Łączymy doświadczenie, nowoczesne technologie i indywidualne podejście, aby dostarczać realną wartość naszym klientom.', 'Поєднуємо досвід, сучасні технології й індивідуальний підхід, щоб приносити клієнтам відчутну користь.', 'We combine experience, modern technology and an individual approach to deliver real value for our clients.')),
  about: heading(tr('O NAS', 'ПРО НАС', 'ABOUT US'), tr('Za każdym transportem\nstoją ludzie.', 'За кожним перевезенням\nстоять люди.', 'People are behind\nevery shipment.')),
  team: { title: tr('Poznaj nasz zespół', 'Познайомтеся з нашою командою', 'Meet our team') },
  cta: { ...heading(tr('TWÓJ ŁADUNEK. NASZ WSPÓLNY CEL.', 'ВАШ ВАНТАЖ. НАША СПІЛЬНА МЕТА.', 'YOUR CARGO. OUR SHARED GOAL.'), tr('Ty wyznaczasz cel.\nMy pomagamy tam dotrzeć.', 'Ви визначаєте мету.\nМи допомагаємо її досягти.', 'You set the destination.\nWe help you get there.'), tr('Opowiedz nam, co i dokąd chcesz przewieźć.', 'Розкажіть, що й куди потрібно перевезти.', 'Tell us what you need to move and where it needs to go.')), action: popup, image: 'cta-hero-bg.png' },
  fleet: heading(tr('FLOTA', 'АВТОПАРК', 'FLEET'), tr('Gotowi na kolejną trasę', 'Готові до наступного рейсу', 'Ready for the next route'), tr('Dobry transport zaczyna się od właściwego pojazdu. Porozmawiajmy o rozwiązaniu dla Twojego ładunku.', 'Вдале перевезення починається з правильного автомобіля. Обговорімо рішення для вашого вантажу.', 'A good shipment starts with the right vehicle. Let’s find a solution for your cargo.')),
  careers: { ...heading(tr('KARIERA', 'КАР’ЄРА', 'CAREERS'), tr('Twoja następna trasa\nzaczyna się tutaj.', 'Ваш наступний маршрут\nпочинається тут.', 'Your next route\nstarts here.'), tr('Interesuje Cię transport i logistyka? Chcesz pracować blisko ludzi i być częścią codziennych wyzwań? Poznaj obszary, w których możesz się rozwijać.', 'Цікавитеся перевезеннями й логістикою? Хочете працювати з людьми й вирішувати щоденні завдання? Дізнайтеся, у яких напрямах можна розвиватися.', 'Interested in transport and logistics? Want to work with people and take on everyday challenges? Explore areas where you could grow.')), areas: tr('OBSZARY WSPÓŁPRACY', 'НАПРЯМИ СПІВПРАЦІ', 'AREAS OF WORK'), action: btn(tr('Porozmawiajmy o pracy', 'Поговорімо про роботу', 'Let’s talk about work'), '#contact', 'careers'), note: tr('Lista obszarów nie stanowi ogłoszenia o aktualnych wakatach.', 'Перелік напрямів не є оголошенням про відкриті вакансії.', 'These areas do not represent current vacancies.') },
  reviews: heading(tr('OPINIE', 'ВІДГУКИ', 'TESTIMONIALS'), tr('Współpraca, która buduje zaufanie', 'Співпраця, що будує довіру', 'Working together builds trust')),
  contact: heading(tr('KONTAKT', 'КОНТАКТИ', 'CONTACT'), tr('Porozmawiajmy\no Twoim transporcie.', 'Поговорімо\nпро ваше перевезення.', 'Let’s talk about\nyour shipment.'), tr('Podaj trasę, rodzaj ładunku i planowany termin. To dobry początek do przygotowania rozwiązania.', 'Вкажіть маршрут, тип вантажу та бажану дату. Це допоможе нам підібрати рішення.', 'Share your route, cargo type and target date. That gives us a good starting point.')),
}

export const globals = {
  header: { logo: 'logo.png', menu, action: popup },
  footer: {
    description: tagline, menuTitle: tr('Menu', 'Меню', 'Menu'), menu: menu.slice(1),
    contactTitle: contact, ctaTitle: tr('Porozmawiajmy', 'Поговорімо', 'Let’s talk'),
    ctaDescription: tr('Opowiedz nam o trasie i ładunku. Pomożemy dobrać rozwiązanie.', 'Розкажіть про маршрут і вантаж. Допоможемо підібрати рішення.', 'Tell us about your route and cargo. We’ll help find a solution.'),
    action: popup, copyright: tr('© 2026 Goliat Advice. Wszelkie prawa zastrzeżone.', '© 2026 Goliat Advice. Усі права захищені.', '© 2026 Goliat Advice. All rights reserved.'),
    backToTop: tr('Wróć na górę ↑', 'На початок ↑', 'Back to top ↑'),
    credit: btn(tr('Created by MD', 'Створено MD', 'Created by MD'), 'https://mykola-dmytrotsa.vercel.app/'),
  },
  company: {
    name: 'Goliat Advice', phone: '+48 539 333 198', nip: '9492222394', regon: '52384476000000',
    reviewNote: 'Telefon, NIP i REGON pochodzą z aktywnej strony. Uzupełnij i zweryfikuj adres e-mail, adres firmy oraz profile społecznościowe przed publikacją.',
  },
  'contact-settings': {
    quick: {
      eyebrow: tr('SZYBKI KONTAKT', 'ШВИДКИЙ ЗВ’ЯЗОК', 'QUICK CONTACT'),
      title: tr('Masz pytanie lub chcesz\nszybko się z nami skontaktować?', 'Маєте запитання або хочете\nшвидко з нами зв’язатися?', 'Have a question or need\nto reach us quickly?'),
      description: tr('Zostaw swój adres e-mail lub numer telefonu, a postaramy się skontaktować z Tobą tak szybko, jak to możliwe.', 'Залиште електронну адресу або номер телефону, і ми спробуємо зв’язатися з вами якнайшвидше.', 'Leave your email address or phone number and we’ll try to get back to you as soon as possible.'),
      note: tr('Wystarczy jedna forma kontaktu.', 'Достатньо одного способу зв’язку.', 'One way to contact you is enough.'),
      submit: tr('Chcę otrzymać informacje', 'Хочу отримати інформацію', 'Request information'),
    },
    form: {
      name: tr('Imię i nazwisko', 'Ім’я та прізвище', 'Full name'),
      namePlaceholder: tr('Jak się nazywasz?', 'Як вас звати?', 'What’s your name?'),
      email: tr('Adres e-mail', 'Електронна адреса', 'Email address'),
      emailPlaceholder: tr('twoj@email.pl', 'name@example.com', 'name@example.com'),
      phone: tr('Telefon', 'Телефон', 'Phone'),
      phonePlaceholder: tr('+48', '+48', '+48'),
      quickPhonePlaceholder: tr('+48 000 000 000', '+48 000 000 000', '+48 000 000 000'),
      topic: tr('Temat', 'Тема', 'Topic'),
      topics: { quote, partnership, careers, other },
      message: tr('Wiadomość', 'Повідомлення', 'Message'),
      messagePlaceholder: tr('Napisz, w czym możemy pomóc…', 'Напишіть, чим ми можемо допомогти…', 'Tell us how we can help…'),
      submit: tr('Wyślij wiadomość', 'Надіслати повідомлення', 'Send message'),
    },
    privacyTitle: tr('Polityka prywatności', 'Політика конфіденційності', 'Privacy policy'),
    consentLabel: tr('Wyrażam zgodę na przetwarzanie danych w celu odpowiedzi na moje zgłoszenie.', 'Я погоджуюся на обробку моїх даних для відповіді на це звернення.', 'I consent to my data being processed to respond to this enquiry.'),
  },
  'seo-settings': {
    meta: {
      title: tr('Goliat Advice — Transport i logistyka', 'Goliat Advice — Перевезення й логістика', 'Goliat Advice — Transport and logistics'),
      description: tagline,
      image: 'hero.png',
    },
  },
}

const altWarehouse = tr('Centrum logistyczne o zachodzie słońca', 'Логістичний центр на заході сонця', 'Logistics centre at sunset')
export const alts: Record<string, Translation> = {
  'logo.png': tr('Goliat Advice', 'Goliat Advice', 'Goliat Advice'),
  'hero.png': tr('Ciężarówka Goliat Advice na autostradzie o zachodzie słońca', 'Вантажівка Goliat Advice на автомагістралі на заході сонця', 'Goliat Advice truck on a motorway at sunset'),
  'hero-slide-03.png': tr('Ciężarówki Goliat Advice na moście podczas zachodu słońca', 'Вантажівки Goliat Advice на мосту на заході сонця', 'Goliat Advice trucks on a bridge at sunset'),
  'cta-hero-bg.png': tr('Tło banera kontaktowego', 'Фон контактного банера', 'Contact banner background'),
  'warehouse.png': altWarehouse,
  'bridge.png': tr('Most na europejskiej trasie transportowej', 'Міст на європейському маршруті', 'Bridge on a European haulage route'),
  'fleet.png': tr('Ciężarówka Goliat Advice na trasie', 'Вантажівка Goliat Advice в дорозі', 'Goliat Advice truck on the road'),
  'partnership.png': tr('Uścisk dłoni partnerów biznesowych', 'Рукостискання партнерів', 'Business partners shaking hands'),
  'road.png': tr('Ikona transportu drogowego', 'Іконка автомобільних перевезень', 'Road transport icon'),
  'logistics.png': tr('Ikona logistyki', 'Іконка логістики', 'Logistics icon'),
  'international.png': tr('Ikona transportu międzynarodowego', 'Іконка міжнародних перевезень', 'International transport icon'),
  'storage.png': tr('Ikona magazynowania', 'Іконка складування', 'Warehousing icon'),
  'serhiy-holiyat.png': tr('Serhiy Holiyat — Dyrektor Goliat Advice', 'Serhiy Holiyat — директор Goliat Advice', 'Serhiy Holiyat, Director of Goliat Advice'),
  'halyna-holiiat.jpg': tr('Halyna Holiiat — Dyrektor Goliat Advice', 'Halyna Holiiat — директорка Goliat Advice', 'Halyna Holiiat, Director of Goliat Advice'),
}

const fleetTitle = tr('Nowoczesna flota', 'Сучасний автопарк', 'Modern fleet')
const fleetCopy = tr('Pojazdy spełniające najwyższe normy bezpieczeństwa i ekologii.', 'Автомобілі відповідають найвищим стандартам безпеки й екологічності.', 'Vehicles meet the highest safety and environmental standards.')
const warehouseCopy = tr('Elastyczne rozwiązania magazynowe i obsługa przepływu towarów.', 'Гнучкі складські рішення й керування товарними потоками.', 'Flexible warehousing and management of goods flows.')
const director = tr('DYREKTOR', 'ДИРЕКТОР', 'DIRECTOR')
const placeholderLogo = tr('Makieta logo klienta', 'Зразок логотипа клієнта', 'Sample client logo')
export const collectionData = {
  'hero-slides': [
    {
      ...heading(tr('TRANSPORT I LOGISTYKA BEZ GRANIC', 'ПЕРЕВЕЗЕННЯ Й ЛОГІСТИКА БЕЗ КОРДОНІВ', 'TRANSPORT AND LOGISTICS WITHOUT BORDERS'), tr('Transport i logistyka\nw Polsce i Europie', 'Перевезення й логістика\nв Польщі та Європі', 'Transport and logistics\nin Poland and Europe'), tr('Bezpiecznie, terminowo i bez zbędnych przestojów.\nKompleksowa obsługa transportu krajowego i międzynarodowego.', 'Безпечно, вчасно й без зайвих затримок.\nКомплексні внутрішні та міжнародні перевезення.', 'Safe, on time and without unnecessary delays.\nComplete domestic and international transport services.')),
      image: 'hero.png', primary: btn(tr('Zapytaj o wycenę', 'Запитайте про вартість', 'Request a quote'), '#contact', 'quote'), secondary: btn(tr('Nasze usługi', 'Наші послуги', 'Our services'), '#services'),
    },
    {
      ...heading(tr('LOGISTYKA DOPASOWANA DO CIEBIE', 'ЛОГІСТИКА ДЛЯ ВАШИХ ПОТРЕБ', 'LOGISTICS BUILT AROUND YOU'), tr('Twój biznes w ruchu.\nLogistyka pod kontrolą.', 'Ваш бізнес у русі.\nЛогістика під контролем.', 'Your business in motion.\nLogistics under control.'), tr('Od magazynu po miejsce dostawy.\nŁączymy spedycję i magazynowanie w jeden sprawny proces.', 'Від складу до місця доставки.\nПоєднуємо експедирування й зберігання в один процес.', 'From the warehouse to the delivery point.\nWe bring freight forwarding and warehousing into one efficient process.')),
      image: 'warehouse.png', primary: btn(tr('Porozmawiajmy', 'Поговорімо', 'Let’s talk'), '#contact', 'partnership'), secondary: btn(tr('Poznaj nasze usługi', 'Перегляньте наші послуги', 'Explore our services'), '#services'),
    },
    {
      ...heading(tr('ŁĄCZYMY MIEJSCA I MOŻLIWOŚCI', 'ПОЄДНУЄМО МІСЦЯ Й МОЖЛИВОСТІ', 'CONNECTING PLACES AND OPPORTUNITIES'), tr('Jeden partner.\nCała Europa.', 'Один партнер.\nУся Європа.', 'One partner.\nAll of Europe.'), tr('Blisko Twojego biznesu, niezależnie od odległości.\nPlanuj z nami transport krajowy i międzynarodowy.', 'Поруч із вашим бізнесом, незалежно від відстані.\nПлануйте з нами внутрішні й міжнародні перевезення.', 'Close to your business, whatever the distance.\nPlan domestic and international transport with us.')),
      image: 'hero-slide-03.png', primary: btn(tr('Zaplanuj transport', 'Заплануйте перевезення', 'Plan a shipment'), '#contact', 'quote'), secondary: btn(tr('Poznaj flotę', 'Перегляньте автопарк', 'Explore our fleet'), '#fleet'),
    },
  ],
  services: [
    { title: tr('Transport drogowy', 'Автомобільні перевезення', 'Road transport'), description: warehouseCopy, image: 'road.png', reviewNote: 'Zachowano oryginalny opis, taki sam jak przy magazynowaniu. Sprawdź treść przed publikacją.' },
    { title: tr('Logistyka i spedycja', 'Логістика й експедирування', 'Logistics and forwarding'), description: tr('Optymalizacja łańcucha dostaw i kompleksowa obsługa logistyczna.', 'Оптимізація ланцюга постачання й комплексна логістична підтримка.', 'Supply chain optimisation and full logistics support.'), image: 'logistics.png' },
    { title: tr('Transport międzynarodowy', 'Міжнародні перевезення', 'International transport'), description: tr('Dostarczamy ładunki do wszystkich krajów Europę.', 'Доставляємо вантажі до всіх країн Європи.', 'We deliver cargo to every country in Europe.'), image: 'international.png' },
    { title: tr('Magazynowanie', 'Складування', 'Warehousing'), description: warehouseCopy, image: 'storage.png' },
  ],
  advantages: ['fleet.png', 'warehouse.png', 'bridge.png', 'partnership.png'].map(image => ({
    title: fleetTitle, description: fleetCopy, image, reviewNote: 'W źródle wszystkie karty miały ten sam tytuł i opis.',
  })),
  team: [
    { title: 'Serhiy Holiyat', position: director, description: tr('Odpowiada za rozwój firmy, relacje z kluczowymi klientami oraz sprawną organizację transportu.', 'Відповідає за розвиток компанії, відносини з ключовими клієнтами та організацію перевезень.', 'Oversees company growth, key client relationships and transport operations.'), image: 'serhiy-holiyat.png' },
    { title: 'Halyna Holiiat', position: director, description: tr('Koordynuje codzienną pracę firmy, dba o kontakt z klientami i jakość realizowanych zleceń.', 'Координує щоденну роботу компанії, спілкування з клієнтами та якість виконання замовлень.', 'Coordinates daily operations, client communication and the quality of completed jobs.'), image: 'halyna-holiiat.jpg' },
    { title: 'Do uzupełnienia', position: tr('ZESPÓŁ', 'КОМАНДА', 'TEAM'), description: tr('Wspiera realizację zleceń transportowych, kontakt z partnerami oraz bieżącą obsługę klientów.', 'Підтримує виконання транспортних замовлень, зв’язок із партнерами й щоденне обслуговування клієнтів.', 'Supports transport operations, partner communication and day-to-day customer service.'), enabled: false, reviewNote: 'Brakuje nazwiska i zdjęcia. Nie publikować jako osoby do czasu weryfikacji.' },
  ],
  fleet: [{
    ...heading(tr('TRANSPORT DROGOWY', 'АВТОМОБІЛЬНІ ПЕРЕВЕЗЕННЯ', 'ROAD TRANSPORT'), tr('Przestrzeń dla\nTwojego biznesu.', 'Простір для\nвашого бізнесу.', 'Room for\nyour business.'), tr('Rodzaj towaru, termin i miejsce dostawy wyznaczają sposób przewozu. Pomagamy połączyć te potrzeby w jeden plan.', 'Тип вантажу, термін і місце доставки визначають спосіб перевезення. Ми допоможемо поєднати ці вимоги в одному плані.', 'Cargo type, timing and destination determine how it should travel. We bring those requirements into one plan.')),
    image: 'fleet.png', action: btn(tr('Dobierz transport', 'Підберіть перевезення', 'Find the right transport'), '#contact', 'quote'),
    specs: [
      { label: tr('Zasięg', 'Покриття', 'Coverage'), value: tr('Polska i Europa', 'Польща та Європа', 'Poland and Europe') },
      { label: tr('Organizacja', 'Організація', 'Operations'), value: tr('Przewozy krajowe i międzynarodowe', 'Внутрішні та міжнародні перевезення', 'Domestic and international haulage') },
      { label: tr('Dobór pojazdu', 'Підбір автомобіля', 'Vehicle selection'), value: tr('Według wymiarów i rodzaju ładunku', 'За розмірами й типом вантажу', 'Based on cargo dimensions and type') },
    ],
  }],
  careers: [
    { title: tr('Kierowcy', 'Водії', 'Drivers'), description: tr('Praca na trasach krajowych i międzynarodowych. Napisz o swoim doświadczeniu i uprawnieniach, aby zapytać o możliwości współpracy.', 'Робота на внутрішніх та міжнародних маршрутах. Розкажіть про досвід і документи водія, щоб дізнатися про можливості співпраці.', 'Work on domestic and international routes. Share your experience and licences to ask about opportunities.') },
    { title: tr('Spedycja i logistyka', 'Експедирування й логістика', 'Forwarding and logistics'), description: tr('Planowanie transportu i kontakt z partnerami. Opowiedz o znajomości branży, języków i organizacji przewozów.', 'Планування перевезень і спілкування з партнерами. Розкажіть про досвід у галузі, знання мов та організацію перевезень.', 'Plan shipments and work with partners. Tell us about your industry experience, languages and transport planning skills.') },
    { title: tr('Administracja i obsługa klienta', 'Адміністрування й обслуговування клієнтів', 'Administration and customer service'), description: tr('Wsparcie codziennej pracy zespołu i komunikacja z klientami. Daj nam znać, w jakim obszarze chcesz się rozwijać.', 'Допомога команді в щоденній роботі та спілкування з клієнтами. Розкажіть, у якому напрямі хочете розвиватися.', 'Support the team’s day-to-day work and talk with customers. Let us know where you’d like to grow.') },
  ],
  testimonials: [
    '„Sprawna organizacja transportu i jasna komunikacja na każdym etapie zlecenia.”',
    '„Doceniamy elastyczne podejście i pomoc w dopasowaniu przewozu do naszych potrzeb.”',
    '„Dobry kontakt z zespołem sprawia, że planowanie kolejnych dostaw jest po prostu łatwiejsze.”',
  ].map(quote => ({
    title: 'Imię i nazwisko klienta', company: tr('Nazwa firmy · branża', 'Назва компанії · галузь', 'Company name · industry'),
    quote, enabled: false, verified: false, reviewNote: 'Przykładowa treść z poprzedniej strony. Nie publikować bez autentycznej opinii i zgody autora.',
  })),
  partners: Array.from({ length: 6 }, (_, index) => {
    const number = String(index + 1).padStart(2, '0')
    return {
      title: tr(`${placeholderLogo.pl} ${number}`, `${placeholderLogo.uk} ${number}`, `${placeholderLogo.en} ${number}`),
      image: `client-logo-${number}.svg`, enabled: false,
      reviewNote: 'Grafika zastępcza z poprzedniej strony. Zastąp prawdziwym logo i potwierdź zgodę na publikację.',
    }
  }),
}
