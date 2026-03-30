import { NAME } from './personal';

export type ReferenceLink = {
  type: 'linkedin' | 'website' | 'email' | 'whatsapp' | 'facebook';
  url: string;
};

export type Reference = {
  id: number;
  name: { en: string; ar: string };
  title: { en: string; ar: string };
  text: { en: string; ar: string };
  image?: string;
  links?: ReferenceLink[];
};

export const REFERENCES: Reference[] = [
  {
    id: 1,
    name: { en: "Mohamed Monged", ar: "محمد منجد" },
    title: { en: "CEO at WE3ds - Tanta", ar: "المدير التنفيذي في WE3ds - طنطا" },
    text: {
      en: `${NAME} is one of the most dedicated developers I've had the pleasure of working with. His ability to architect scalable solutions while maintaining clean, readable code is exceptional.`,
      ar: `${NAME} هو واحد من أكثر المطورين تفانياً الذين سعدت بالعمل معهم. قدرته على تصميم حلول قابلة للتوسع مع الحفاظ على كود نظيف وقابل للقراءة استثنائية.`
    },
    image: "/clients/MohamedMonged.jpg",
    links: [
      { type: 'whatsapp', url: 'https://wa.me/201555210800' },
      { type: 'website', url: 'https://we3ds.com' },
      { type: 'linkedin', url: 'https://www.linkedin.com/in/mohamed-monged-3624b514a' },
    ]
  },
  {
    id: 2,
    name: { en: "Mohamed Soliman", ar: "محمد سليمان" },
    title: { en: "Backend Developer at WE3ds - Tanta", ar: "مطور واجهة خلفية في WE3ds - طنطا" },
    text: {
      en: "Working with Mostafa was a fantastic experience. He delivered every milestone on time and consistently brought creative solutions to challenging problems.",
      ar: "العمل مع مصطفى كان تجربة رائعة. لقد سلم كل معلم في الوقت المحدد وجلب باستمرار حلولاً إبداعية للمشاكل الصعبة."
    },
    image: "/clients/MohamedSoliman.jpg",
    links: [
      { type: 'whatsapp', url: 'https://wa.me/201004503896' },
      { type: 'email', url: 'mailto:mohamedsoliman@gmail.com' },
      { type: 'linkedin', url: 'https://www.linkedin.com/in/mohamed-soliman-b9343a180' },
    ]
  },
  {
    id: 3,
    name: { en: "Mohammed Nabih", ar: "محمد نبيه" },
    title: { en: "Mentor Backend at Erra soft - Cairo", ar: "موجه واجهة خلفية في إيرا سوفت - القاهرة" },
    text: {
      en: "Mostafa has a rare talent for bridging the gap between design and engineering. He translated requirements to perfect, robust components with zero back-and-forth.",
      ar: "مصطفى لديه موهبة نادرة في سد الفجوة بين التصميم والهندسة. لقد ترجم المتطلبات إلى مكونات مثالية وقوية دون أي تردد."
    },
    image: "/clients/MohammedNabih.png",
    links: [
      { type: 'whatsapp', url: 'https://wa.me/201027324348' },
      { type: 'email', url: 'mailto:eng.mohamedibrahimnabih@gmail.com' },
      { type: 'linkedin', url: 'https://www.linkedin.com/in/mohamedibrahimnabih' },
    ]
  },
  {
    id: 4,
    name: { en: "Ahmed Elbelkasy", ar: "أحمد البلقاسي" },
    title: { en: "Mentor Frontend at Erra soft - Cairo", ar: "موجه واجهة أمامية في إيرا سوفت - القاهرة" },
    text: {
      en: "Mostafa's code reviews are thorough and constructive. He pushed the whole team to write better, more maintainable code and always led by example.",
      ar: "مراجعات الكود الخاصة بمصطفى شاملة وبناءة. لقد دفع الفريق بأكمله لكتابة كود أفضل وأكثر قابلية للصيانة وقاد دائماً بالمثال."
    },
    image: "/clients/AhmedElbelkasy.jpg",
    links: [
      { type: 'whatsapp', url: 'https://wa.me/201032649322' },
      { type: 'email', url: 'mailto:nanom4356@gmail.com' },
      { type: 'linkedin', url: 'https://www.linkedin.com/in/ahmedelbelkasy25' },
    ]
  },
  {
    id: 5,
    name: { en: "Ashraqat Salim", ar: "أشرقت سالم" },
    title: { en: "Client Remote - SA", ar: "عميلة عن بعد - السعودية" },
    text: {
      en: "A highly professional and dedicated developer. Delivered the required features beautifully and efficiently, always communicating clearly throughout the process.",
      ar: "مطور محترف ومخلص للغاية. قدم الميزات المطلوبة بشكل جميل وفعال، ويتواصل بوضوح دائماً طوال العملية."
    },
    image: "/clients/AshraqatSalim.jpg",
    links: [
      { type: 'whatsapp', url: 'https://wa.me/966556264621' },
    ]
  },
  {
    id: 6,
    name: { en: "Mohamed Wageeh", ar: "محمد وجيه" },
    title: { en: "Mobile Developer", ar: "مطور تطبيقات هواتف" },
    text: {
      en: "Collaborating with Mostafa on integrating mobile APIs was a breeze. He understands complex data structures and architectures wonderfully.",
      ar: "التعاون مع مصطفى في دمج واجهات تطبيقات الهاتف المحمول كان سهلاً للغاية. هو يفهم هياكل البيانات المعقدة والبنيات بشكل رائع."
    },
    image: "/clients/MohamedWageeh.png",
    links: [
      { type: 'whatsapp', url: 'https://wa.me/201092834292' },
      { type: 'facebook', url: 'https://www.facebook.com/mohamed.wageeh.98' },
    ]
  },
  {
    id: 7,
    name: { en: "Mahmoud Imran", ar: "محمود عمران" },
    title: { en: "Testing Engineer", ar: "مهندس اختبارات" },
    text: {
      en: "The quality of code delivered by Mostafa is top-notch. It rarely has bugs and passes all strict QA scenarios with flying colors.",
      ar: "جودة الكود الذي يقدمه مصطفى من الدرجة الأولى. نادراً ما يحتوي على أخطاء ويمر بجميع سيناريوهات ضمان الجودة الصارمة بامتياز."
    },
    image: "/clients/MahmoudImran.jpg",
    links: [
      { type: 'whatsapp', url: 'https://wa.me/20105479859' },
      { type: 'facebook', url: 'https://www.facebook.com/mahmoud.omran.73744' },
    ]
  },
  {
    id: 8,
    name: { en: "Ahmed Elkholy", ar: "أحمد الخولي" },
    title: { en: "Full Stack Developer at Dark Pyramid", ar: "مطور متكامل في دارك بيراميد" },
    text: {
      en: "Working with Mostafa has been an incredible experience. His expertise in full-stack development and attention to detail is remarkable. He consistently delivers high-quality solutions and is always willing to share knowledge with the team.",
      ar: "العمل مع مصطفى كان تجربة رائعة. خبرته في التطوير المتكامل واهتمامه بالتفاصيل أمر ملحوظ. يقدم باستمرار حلولاً عالية الجودة ومستعد دائماً لمشاركة المعرفة مع الفريق."
    },
    image: "/clients/ahmed.elkholy.jpg",
    links: [
      { type: 'whatsapp', url: 'https://wa.me/201095570127' },
      { type: 'website', url: 'https://darkpyramid.net' },
      { type: 'facebook', url: 'https://www.facebook.com/kholyofficall' },
    ]
  },
];