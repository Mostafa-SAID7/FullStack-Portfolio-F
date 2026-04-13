import { NAME } from './personal';

export type ReferenceLink = {
  type: 'linkedin' | 'website' | 'email' | 'whatsapp' | 'facebook' | 'twitter';
  url: string;
};

export type Reference = {
  id: number;
  name: { en: string; ar: string };
  title: { en: string; ar: string };
  company?: { en: string; ar: string };
  companyUrl?: string;
  location?: { en: string; ar: string };
  text: { en: string; ar: string };
  image?: string;
  links?: ReferenceLink[];
};

export const REFERENCES: Reference[] = [
  {
    id: 1,
    name: { en: "Mohamed Monged", ar: "محمد منجد" },
    title: { en: "CEO", ar: "المدير التنفيذي" },
    company: { en: "WE3ds", ar: "WE3ds" },
    companyUrl: "https://we3ds.com",
    text: {
      en: `${NAME} is one of the most dedicated developers I've had the pleasure of working with. His ability to architect scalable solutions while maintaining clean, readable code is exceptional.`,
      ar: `${NAME} هو واحد من أكثر المطورين تفانياً الذين سعدت بالعمل معهم. قدرته على تصميم حلول قابلة للتوسع مع الحفاظ على كود نظيف وقابل للقراءة استثنائية.`
    },
    image: "/clients/MohamedMonged.webp",
    links: [
      { type: 'whatsapp', url: 'https://wa.me/201555210800' },
      { type: 'linkedin', url: 'https://www.linkedin.com/in/mohamed-monged-3624b514a' },
    ]
  },
  {
    id: 2,
    name: { en: "Mohamed Soliman", ar: "محمد سليمان" },
    title: { en: "Backend Developer", ar: "مطور واجهة خلفية" },
    company: { en: "WE3ds", ar: "WE3ds" },
    companyUrl: "https://we3ds.com",
    text: {
      en: "Working with Mostafa was a fantastic experience. He delivered every milestone on time and consistently brought creative solutions to challenging problems.",
      ar: "العمل مع مصطفى كان تجربة رائعة. لقد سلم كل معلم في الوقت المحدد وجلب باستمرار حلولاً إبداعية للمشاكل الصعبة."
    },
    image: "/clients/MohamedSoliman.webp",
    links: [
      { type: 'whatsapp', url: 'https://wa.me/201004503896' },
      { type: 'email', url: 'mailto:mohamedsoliman@gmail.com' },
      { type: 'linkedin', url: 'https://www.linkedin.com/in/mohamed-soliman-b9343a180' },
    ]
  },
  {
    id: 3,
    name: { en: "Mohammed Nabih", ar: "محمد نبيه" },
    title: { en: "Mentor Backend", ar: "موجه واجهة خلفية" },
    company: { en: "Erra soft", ar: "إيرا سوفت" },
    companyUrl: "https://www.eraasoft.com",
    text: {
      en: "Mostafa has a rare talent for bridging the gap between design and engineering. He translated requirements to perfect, robust components with zero back-and-forth.",
      ar: "مصطفى لديه موهبة نادرة في سد الفجوة بين التصميم والهندسة. لقد ترجم المتطلبات إلى مكونات مثالية وقوية دون أي تردد."
    },
    image: "/clients/MohammedNabih.webp",
    links: [
      { type: 'whatsapp', url: 'https://wa.me/201027324348' },
      { type: 'email', url: 'mailto:eng.mohamedibrahimnabih@gmail.com' },
      { type: 'linkedin', url: 'https://www.linkedin.com/in/mohamedibrahimnabih' },
    ]
  },
  {
    id: 4,
    name: { en: "Ahmed Elbelkasy", ar: "أحمد البلقاسي" },
    title: { en: "Mentor Frontend", ar: "موجه واجهة أمامية" },
    company: { en: "Erra soft", ar: "إيرا سوفت" },
    companyUrl: "https://www.eraasoft.com",
    text: {
      en: "Mostafa's code reviews are thorough and constructive. He pushed the whole team to write better, more maintainable code and always led by example.",
      ar: "مراجعات الكود الخاصة بمصطفى شاملة وبناءة. لقد دفع الفريق بأكمله لكتابة كود أفضل وأكثر قابلية للصيانة وقاد دائماً بالمثال."
    },
    image: "/clients/AhmedElbelkasy.webp",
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
    image: "/clients/AshraqatSalim.webp",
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
    image: "/clients/MohamedWageeh.webp",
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
    image: "/clients/MahmoudImran.webp",
    links: [
      { type: 'whatsapp', url: 'https://wa.me/20105479859' },
      { type: 'facebook', url: 'https://www.facebook.com/mahmoud.omran.73744' },
    ]
  },
  {
    id: 8,
    name: { en: "Ahmed Elkholy", ar: "أحمد الخولي" },
    title: { en: "Full Stack Developer", ar: "مطور متكامل" },
    company: { en: "Dark Pyramid", ar: "دارك بيراميد" },
    companyUrl: "https://darkpyramid.net",
    text: {
      en: "Working with Mostafa has been an incredible experience. His expertise in full-stack development and attention to detail is remarkable. He consistently delivers high-quality solutions and is always willing to share knowledge with the team.",
      ar: "العمل مع مصطفى كان تجربة رائعة. خبرته في التطوير المتكامل واهتمامه بالتفاصيل أمر ملحوظ. يقدم باستمرار حلولاً عالية الجودة ومستعد دائماً لمشاركة المعرفة مع الفريق."
    },
    image: "/clients/ahmed.elkholy.webp",
    links: [
      { type: 'whatsapp', url: 'https://wa.me/201095570127' },
      { type: 'facebook', url: 'https://www.facebook.com/kholyofficall' },
    ]
  },
  {
    id: 9,
    name: { en: "Ahmed Ashraf", ar: "أحمد أشرف" },
    title: { en: "UI/UX Developer", ar: "مطور واجهات المستخدم" },
    text: {
      en: "Mostafa's ability to transform complex design concepts into seamless user experiences is outstanding. His technical skills combined with design sensibility make him an invaluable collaborator on any project.",
      ar: "قدرة مصطفى على تحويل مفاهيم التصميم المعقدة إلى تجارب مستخدم سلسة أمر رائع. مهاراته التقنية مع الحس التصميمي تجعله متعاوناً لا يقدر بثمن في أي مشروع."
    },
    image: "/clients/Ahmed Ashraf.webp",
    links: [
      { type: 'facebook', url: 'https://www.facebook.com/groups/90762136225/user/61580057705866' },
    ]
  },
  {
    id: 10,
    name: { en: "Nada Mohamed", ar: "ندى محمد" },
    title: { en: "HR Specialist", ar: "أخصائية موارد بشرية" },
    text: {
      en: "Working with Mostafa has been exceptional. His professionalism, dedication, and ability to deliver high-quality work consistently make him a valuable team member. He communicates effectively and always meets deadlines.",
      ar: "العمل مع مصطفى كان استثنائياً. احترافيته وتفانيه وقدرته على تقديم عمل عالي الجودة باستمرار يجعله عضو فريق قيم. يتواصل بفعالية ويلتزم دائماً بالمواعيد النهائية."
    },
    image: "/clients/NadaMohamed.webp",
    links: [
      { type: 'whatsapp', url: 'https://wa.me/201067408363' },
      { type: 'email', url: 'mailto:n.mohamed23596@gmail.com' },
    ]
  },
  {
    id: 11,
    name: { en: "Apptunix", ar: "Apptunix" },
    title: { en: "Development Agency", ar: "وكالة تطوير" },
    company: { en: "Apptunix", ar: "Apptunix" },
    companyUrl: "https://www.apptunix.com",
    text: {
      en: "Working with Apptunix has been a highly productive experience. Their technical expertise and professional approach to software development make them an ideal partner for high-scale digital solutions.",
      ar: "كان العمل مع Apptunix تجربة مثمرة للغاية. خبرتهم التقنية ونهجهم المهني في تطوير البرمجيات يجعلهم شريكاً مثالياً للحلول الرقمية واسعة النطاق."
    },
    image: "/clients/Apptunix.webp",
    links: [
      { type: 'whatsapp', url: 'https://wa.me/919056111653' },
      { type: 'website', url: 'https://www.apptunix.com' },
    ]
  },
  {
    id: 12,
    name: { en: "Ahmed Elfakharany", ar: "أحمد الفخراني" },
    title: { en: "DevOps Engineer", ar: "مهندس عمليات تطوير (DevOps)" },
    text: {
      en: "Mostafa is highly dedicated and possesses a deep understanding of software architecture. His ability to deliver clean and scalable solutions makes him an invaluable asset to any team.",
      ar: "مصطفى يتمتع بتفانٍ كبير وفهم عميق لهندسة البرمجيات. قدرته على تقديم حلول نظيفة وقابلة للتوسع تجعله إضافة لا تقدر بثمن لأي فريق."
    },
    image: "/clients/AhmedElfakharany.jpg",
    links: [
      { type: 'linkedin', url: 'https://www.linkedin.com/in/aelfakharany/' },
      { type: 'website', url: 'https://ahmedelfakharany.com/' },
      { type: 'facebook', url: 'https://www.facebook.com/amsselfakharany' },
      { type: 'twitter', url: 'https://x.com/elfakharany14' },
    ]
  },
  {
    id: 13,
    name: { en: "Jawad Zahwe", ar: "جواد زهوة" },
    title: { en: "Full Stack Developer", ar: "مطور متكامل" },
    text: {
      en: "Working alongside Mostafa was a great experience. He is a talented developer who consistently brings innovative ideas and robust implementations to the table.",
      ar: "العمل مع مصطفى كان تجربة رائعة. إنه مطور موهوب يقدم دائماً أفكاراً مبتكرة وتطبيقات قوية."
    },
    image: "/clients/JawadZahwe.jpg",
    links: [
      { type: 'facebook', url: 'https://www.facebook.com/jawad.zah.9' },
    ]
  },
];