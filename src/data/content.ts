// داده نمونه آموزشگاه زبان — بعداً با محتوای واقعی و PDFهای آموزشی گسترش پیدا می‌کند.

export type Level = "A1" | "A2" | "B1" | "B2" | "C1";
export const LEVELS: Level[] = ["A1", "A2", "B1", "B2", "C1"];

export interface Language {
  id: string;
  nameFa: string;
  nameNative: string;
  flag: string;
  dir: "ltr" | "rtl";
  tagline: string;
  color: string;
}

export const LANGUAGES: Language[] = [
  { id: "he", nameFa: "عبری", nameNative: "עברית", flag: "🇮🇱", dir: "rtl", tagline: "زبان اول آموزشگاه — از الفبا تا مکالمه", color: "#38bdf8" },
  { id: "en", nameFa: "انگلیسی", nameNative: "English", flag: "🇬🇧", dir: "ltr", tagline: "زبان جهانی کار، سفر و اینترنت", color: "#38bdf8" },
  { id: "de", nameFa: "آلمانی", nameNative: "Deutsch", flag: "🇩🇪", dir: "ltr", tagline: "برای مهاجرت، تحصیل و کار در اروپا", color: "#facc15" },
  { id: "fr", nameFa: "فرانسوی", nameNative: "Français", flag: "🇫🇷", dir: "ltr", tagline: "زبان فرهنگ، هنر و دیپلماسی", color: "#818cf8" },
  { id: "es", nameFa: "اسپانیایی", nameNative: "Español", flag: "🇪🇸", dir: "ltr", tagline: "دومین زبان پرگویشور جهان", color: "#fb923c" },
  { id: "tr", nameFa: "ترکی استانبولی", nameNative: "Türkçe", flag: "🇹🇷", dir: "ltr", tagline: "نزدیک‌ترین همسایه، پرکاربرد برای سفر و تجارت", color: "#f87171" },
  { id: "ar", nameFa: "عربی", nameNative: "العربية", flag: "🇸🇦", dir: "rtl", tagline: "زبان منطقه و تجارت خاورمیانه", color: "#34d399" },
  { id: "it", nameFa: "ایتالیایی", nameNative: "Italiano", flag: "🇮🇹", dir: "ltr", tagline: "زبان موسیقی، غذا و طراحی", color: "#4ade80" },
  { id: "ja", nameFa: "ژاپنی", nameNative: "日本語", flag: "🇯🇵", dir: "ltr", tagline: "دروازه انیمه، تکنولوژی و فرهنگ ژاپن", color: "#f472b6" },
];

export interface Word { word: string; meaning: string; example: string; exampleFa: string; }

export const VOCAB: Record<string, Word[]> = {
  he: [
    { word: "שלום", meaning: "سلام (شالوم)", example: "שלום, מה שלומך?", exampleFa: "سلام، چطوری؟" },
    { word: "תודה", meaning: "ممنون (تودا)", example: "תודה רבה.", exampleFa: "خیلی ممنون." },
    { word: "מים", meaning: "آب (مایم)", example: "אני צריך מים.", exampleFa: "آب لازم دارم." },
    { word: "ספר", meaning: "کتاب (سِفِر)", example: "הספר הזה מעניין.", exampleFa: "این کتاب جالب است." },
    { word: "חבר", meaning: "دوست (خاوِر)", example: "הוא חבר שלי.", exampleFa: "او دوست من است." },
    { word: "בית", meaning: "خانه (باییت)", example: "הבית שלנו קטן.", exampleFa: "خانه ما کوچک است." },
    { word: "בוקר טוב", meaning: "صبح بخیر (بوکِر توو)", example: "בוקר טוב!", exampleFa: "صبح بخیر!" },
    { word: "ללמוד", meaning: "یاد گرفتن (لیل‌مود)", example: "אני לומד עברית.", exampleFa: "عبری یاد می‌گیرم." },
    { word: "אחד", meaning: "یک (اِخاد)", example: "אחד, שתיים, שלוש.", exampleFa: "یک، دو، سه." },
    { word: "שתיים", meaning: "دو (شتاییم)", example: "שני ספרים.", exampleFa: "دو کتاب." },
    { word: "שלוש", meaning: "سه (شالوش)", example: "שלוש שנים.", exampleFa: "سه سال." },
    { word: "אני", meaning: "من (انی)", example: "אני לומד כל יום.", exampleFa: "من هر روز یاد می‌گیرم." },
    { word: "אתה", meaning: "تو (مذکر، آتا)", example: "אתה חבר שלי.", exampleFa: "تو دوست منی." },
    { word: "הוא", meaning: "او (مذکر، هو)", example: "הוא בבית.", exampleFa: "او در خانه است." },
    { word: "היא", meaning: "او (مؤنث، هی)", example: "היא לומדת עברית.", exampleFa: "او عبری یاد می‌گیرد." },
    { word: "טוב", meaning: "خوب (توو)", example: "הכול טוב.", exampleFa: "همه‌چیز خوب است." },
  ],
  en: [
    { word: "hello", meaning: "سلام", example: "Hello, how are you?", exampleFa: "سلام، چطوری؟" },
    { word: "thank you", meaning: "ممنون", example: "Thank you very much.", exampleFa: "خیلی ممنون." },
    { word: "water", meaning: "آب", example: "I need some water.", exampleFa: "کمی آب لازم دارم." },
    { word: "book", meaning: "کتاب", example: "This book is interesting.", exampleFa: "این کتاب جالب است." },
    { word: "friend", meaning: "دوست", example: "She is my friend.", exampleFa: "او دوست من است." },
    { word: "house", meaning: "خانه", example: "Our house is small.", exampleFa: "خانه ما کوچک است." },
    { word: "learn", meaning: "یاد گرفتن", example: "I learn English every day.", exampleFa: "هر روز انگلیسی یاد می‌گیرم." },
    { word: "morning", meaning: "صبح", example: "Good morning!", exampleFa: "صبح بخیر!" },
    { word: "travel", meaning: "سفر کردن", example: "We travel in summer.", exampleFa: "تابستان سفر می‌کنیم." },
    { word: "happy", meaning: "خوشحال", example: "I am happy today.", exampleFa: "امروز خوشحالم." },
    { word: "work", meaning: "کار", example: "He works in a shop.", exampleFa: "او در یک مغازه کار می‌کند." },
    { word: "language", meaning: "زبان", example: "Language opens doors.", exampleFa: "زبان درها را باز می‌کند." },
  ],
  de: [
    { word: "Hallo", meaning: "سلام", example: "Hallo, wie geht es dir?", exampleFa: "سلام، چطوری؟" },
    { word: "danke", meaning: "ممنون", example: "Vielen Dank!", exampleFa: "خیلی ممنون!" },
    { word: "Wasser", meaning: "آب", example: "Ich brauche Wasser.", exampleFa: "آب لازم دارم." },
    { word: "Buch", meaning: "کتاب", example: "Das Buch ist interessant.", exampleFa: "کتاب جالب است." },
    { word: "Freund", meaning: "دوست", example: "Er ist mein Freund.", exampleFa: "او دوست من است." },
    { word: "Haus", meaning: "خانه", example: "Unser Haus ist klein.", exampleFa: "خانه ما کوچک است." },
    { word: "lernen", meaning: "یاد گرفتن", example: "Ich lerne Deutsch.", exampleFa: "آلمانی یاد می‌گیرم." },
    { word: "Morgen", meaning: "صبح", example: "Guten Morgen!", exampleFa: "صبح بخیر!" },
    { word: "reisen", meaning: "سفر کردن", example: "Wir reisen im Sommer.", exampleFa: "تابستان سفر می‌کنیم." },
    { word: "glücklich", meaning: "خوشحال", example: "Ich bin heute glücklich.", exampleFa: "امروز خوشحالم." },
    { word: "Arbeit", meaning: "کار", example: "Die Arbeit beginnt um neun.", exampleFa: "کار ساعت نه شروع می‌شود." },
    { word: "Sprache", meaning: "زبان", example: "Sprache öffnet Türen.", exampleFa: "زبان درها را باز می‌کند." },
  ],
  fr: [
    { word: "bonjour", meaning: "سلام / صبح بخیر", example: "Bonjour, comment allez-vous ?", exampleFa: "سلام، چطورید؟" },
    { word: "merci", meaning: "ممنون", example: "Merci beaucoup.", exampleFa: "خیلی ممنون." },
    { word: "eau", meaning: "آب", example: "Je veux de l'eau.", exampleFa: "آب می‌خواهم." },
    { word: "livre", meaning: "کتاب", example: "Ce livre est intéressant.", exampleFa: "این کتاب جالب است." },
    { word: "ami", meaning: "دوست", example: "Il est mon ami.", exampleFa: "او دوست من است." },
    { word: "maison", meaning: "خانه", example: "Notre maison est petite.", exampleFa: "خانه ما کوچک است." },
  ],
  es: [
    { word: "hola", meaning: "سلام", example: "Hola, ¿cómo estás?", exampleFa: "سلام، چطوری؟" },
    { word: "gracias", meaning: "ممنون", example: "Muchas gracias.", exampleFa: "خیلی ممنون." },
    { word: "agua", meaning: "آب", example: "Necesito agua.", exampleFa: "آب لازم دارم." },
    { word: "libro", meaning: "کتاب", example: "Este libro es interesante.", exampleFa: "این کتاب جالب است." },
    { word: "amigo", meaning: "دوست", example: "Él es mi amigo.", exampleFa: "او دوست من است." },
    { word: "casa", meaning: "خانه", example: "Nuestra casa es pequeña.", exampleFa: "خانه ما کوچک است." },
  ],
  tr: [
    { word: "merhaba", meaning: "سلام", example: "Merhaba, nasılsın?", exampleFa: "سلام، چطوری؟" },
    { word: "teşekkürler", meaning: "ممنون", example: "Çok teşekkürler.", exampleFa: "خیلی ممنون." },
    { word: "su", meaning: "آب", example: "Su istiyorum.", exampleFa: "آب می‌خواهم." },
    { word: "kitap", meaning: "کتاب", example: "Bu kitap ilginç.", exampleFa: "این کتاب جالب است." },
    { word: "arkadaş", meaning: "دوست", example: "O benim arkadaşım.", exampleFa: "او دوست من است." },
    { word: "ev", meaning: "خانه", example: "Evimiz küçük.", exampleFa: "خانه ما کوچک است." },
  ],
  ar: [
    { word: "مرحبا", meaning: "سلام", example: "مرحبا، كيف حالك؟", exampleFa: "سلام، چطوری؟" },
    { word: "شكرا", meaning: "ممنون", example: "شكرا جزيلا.", exampleFa: "خیلی ممنون." },
    { word: "ماء", meaning: "آب", example: "أحتاج إلى ماء.", exampleFa: "آب لازم دارم." },
    { word: "كتاب", meaning: "کتاب", example: "هذا الكتاب ممتع.", exampleFa: "این کتاب جالب است." },
    { word: "صديق", meaning: "دوست", example: "هو صديقي.", exampleFa: "او دوست من است." },
    { word: "بيت", meaning: "خانه", example: "بيتنا صغير.", exampleFa: "خانه ما کوچک است." },
  ],
  it: [
    { word: "ciao", meaning: "سلام", example: "Ciao, come stai?", exampleFa: "سلام، چطوری؟" },
    { word: "grazie", meaning: "ممنون", example: "Grazie mille.", exampleFa: "خیلی ممنون." },
    { word: "acqua", meaning: "آب", example: "Ho bisogno di acqua.", exampleFa: "آب لازم دارم." },
    { word: "libro", meaning: "کتاب", example: "Questo libro è interessante.", exampleFa: "این کتاب جالب است." },
    { word: "amico", meaning: "دوست", example: "Lui è mio amico.", exampleFa: "او دوست من است." },
    { word: "casa", meaning: "خانه", example: "La nostra casa è piccola.", exampleFa: "خانه ما کوچک است." },
  ],
  ja: [
    { word: "こんにちは", meaning: "سلام", example: "こんにちは、元気ですか？", exampleFa: "سلام، چطوری؟" },
    { word: "ありがとう", meaning: "ممنون", example: "ありがとうございます。", exampleFa: "خیلی ممنون." },
    { word: "水", meaning: "آب", example: "水がほしいです。", exampleFa: "آب می‌خواهم." },
    { word: "本", meaning: "کتاب", example: "この本は面白いです。", exampleFa: "این کتاب جالب است." },
    { word: "友達", meaning: "دوست", example: "彼は私の友達です。", exampleFa: "او دوست من است." },
    { word: "家", meaning: "خانه", example: "私の家は小さいです。", exampleFa: "خانه ما کوچک است." },
  ],
};

export type LessonKind = "vocab" | "grammar" | "listening" | "speaking";
export interface Exercise {
  type: "choice" | "fill" | "match";
  prompt: string;
  options?: string[];
  answer: string;
  hint?: string;
}
export interface Lesson {
  id: string;
  lang: string;
  unit: number;
  title: string;
  kind: LessonKind;
  xp: number;
  intro: string;
  exercises: Exercise[];
}

export const KIND_LABEL: Record<LessonKind, string> = {
  vocab: "واژگان",
  grammar: "گرامر",
  listening: "شنیداری",
  speaking: "گفتاری",
};
export const KIND_ICON: Record<LessonKind, string> = {
  vocab: "📚",
  grammar: "🧩",
  listening: "🎧",
  speaking: "🎙️",
};

export const LESSONS: Lesson[] = [
  {
    id: "he-u1-l1", lang: "he", unit: 1, title: "الفبای عبری ۱", kind: "vocab", xp: 25,
    intro: "عبری ۲۲ حرف دارد و راست‌به‌چپ نوشته می‌شود. امروز پنج حرف اول: א (آلف، بی‌صدا/ا)، ב (بِت، ب)، ג (گیمل، گ)، ד (دالت، د)، ה (هِی، ه). صدای هر حرف را با تلفظ فارسی به خاطر بسپار.",
    exercises: [
      { type: "choice", prompt: "حرف «ב» چه صدایی دارد؟", options: ["ب", "گ", "د", "ه"], answer: "ب" },
      { type: "choice", prompt: "«گ» در عبری کدام حرف است؟", options: ["א", "ב", "ג", "ה"], answer: "ג" },
      { type: "choice", prompt: "حرف «ד» خوانده می‌شود:", options: ["دالت (د)", "گیمل (گ)", "بِت (ب)", "هِی (ه)"], answer: "دالت (د)" },
      { type: "fill", prompt: "حرف «ه» در عبری را بنویس:", answer: "ה", hint: "هِی" },
    ],
  },
  {
    id: "he-u1-l2", lang: "he", unit: 1, title: "الفبای عبری ۲", kind: "vocab", xp: 25,
    intro: "پنج حرف بعدی: ו (واو، و/او)، ז (زاین، ز)، ח (خِت، خ)، ט (طِت، ط)، י (یود، ی). حرف ח مثل «خ» فارسی تلفظ می‌شود و برای فارسی‌زبان‌ها آشناست.",
    exercises: [
      { type: "choice", prompt: "حرف «ח» چه صدایی دارد؟", options: ["خ", "ز", "ی", "ط"], answer: "خ" },
      { type: "choice", prompt: "«ی» در عبری کدام حرف است؟", options: ["ו", "ז", "ט", "י"], answer: "י" },
      { type: "fill", prompt: "حرف «ز» در عبری را بنویس:", answer: "ז", hint: "زاین" },
      { type: "choice", prompt: "«واو» کدام حرف است؟", options: ["ו", "ח", "ט", "י"], answer: "ו" },
    ],
  },
  {
    id: "he-u1-l3", lang: "he", unit: 1, title: "سلام و احوال‌پرسی", kind: "vocab", xp: 20,
    intro: "שלום (شالوم) یعنی سلام و هم‌ریشه «سلام» عربی است. בוקר טוב (بوکِر توو) صبح بخیر و תודה (تودا) ممنون است.",
    exercises: [
      { type: "choice", prompt: "«שלום» یعنی چه؟", options: ["سلام", "آب", "کتاب", "خانه"], answer: "سلام" },
      { type: "choice", prompt: "«ممنون» به عبری؟", options: ["מים", "תודה", "ספר", "בית"], answer: "תודה" },
      { type: "fill", prompt: "«صبح بخیر» به عبری: בוקר ___", answer: "טוב", hint: "توو یعنی خوب" },
      { type: "choice", prompt: "تلفظ «שלום» چیست؟", options: ["شالوم", "تودا", "مایم", "باییت"], answer: "شالوم" },
    ],
  },
  {
    id: "he-u2-l1", lang: "he", unit: 2, title: "اعداد ۱ تا ۵", kind: "vocab", xp: 20,
    intro: "اعداد عبری: אחד اِخاد (۱)، שתיים شتاییم (۲)، שלוש شالوش (۳)، ארבע آربا (۴)، חמש خامِش (۵).",
    exercises: [
      { type: "choice", prompt: "«אחד» یعنی چه؟", options: ["یک", "دو", "سه", "پنج"], answer: "یک" },
      { type: "choice", prompt: "عدد «سه» به عبری؟", options: ["אחד", "שתיים", "שלוש", "חמש"], answer: "שלוש" },
      { type: "fill", prompt: "تلفظ فارسی «שתיים» را بنویس:", answer: "شتاییم" },
      { type: "choice", prompt: "«חמש» چه عددی است؟", options: ["۲", "۳", "۴", "۵"], answer: "۵" },
    ],
  },
  {
    id: "he-u2-l2", lang: "he", unit: 2, title: "ضمیرها و جمله ساده", kind: "grammar", xp: 25,
    intro: "در عبریِ زمان حال فعل «بودن» گفته نمی‌شود: אני לומד (انی لومِد) یعنی «من یاد می‌گیرم». ضمیرها: אני من، אתה تو (مذکر)، את تو (مؤنث)، הוא او (مذکر)، היא او (مؤنث).",
    exercises: [
      { type: "choice", prompt: "«אני» یعنی چه؟", options: ["من", "تو", "او", "ما"], answer: "من" },
      { type: "choice", prompt: "«היא לומדת עברית» یعنی:", options: ["او عبری یاد می‌گیرد", "من آب می‌خواهم", "تو دوست منی", "خانه ما کوچک است"], answer: "او عبری یاد می‌گیرد" },
      { type: "fill", prompt: "«او (مذکر) در خانه است»: הוא ___", answer: "בבית", hint: "بِ‌باییت" },
      { type: "choice", prompt: "ضمیر «تو» برای مذکر کدام است؟", options: ["אתה", "את", "הוא", "אני"], answer: "אתה" },
    ],
  },
  {
    id: "he-u2-l3", lang: "he", unit: 2, title: "واژه‌های روزمره", kind: "vocab", xp: 20,
    intro: "מים مایم (آب)، ספר سِفِر (کتاب)، בית باییت (خانه)، חבר خاوِر (دوست). این چهار واژه ستون مکالمه روزانه‌اند.",
    exercises: [
      { type: "choice", prompt: "معنی «מים» چیست؟", options: ["آب", "کتاب", "دوست", "صبح"], answer: "آب" },
      { type: "choice", prompt: "«خانه» به عبری؟", options: ["ספר", "בית", "חבר", "מים"], answer: "בית" },
      { type: "match", prompt: "«חבר» با کدام معنی جفت می‌شود؟", options: ["دوست", "آب", "خوب", "یک"], answer: "دوست" },
      { type: "fill", prompt: "تلفظ فارسی «ספר» را بنویس:", answer: "سفر", hint: "سِفِر" },
    ],
  },
  {
    id: "en-u1-l1", lang: "en", unit: 1, title: "سلام و احوال‌پرسی", kind: "vocab", xp: 20,
    intro: "اولین قدم هر زبان: سلام کردن و معرفی خودت. این درس واژه‌های پایه احوال‌پرسی را یاد می‌دهد.",
    exercises: [
      { type: "choice", prompt: "«سلام» به انگلیسی چه می‌شود؟", options: ["hello", "water", "book", "house"], answer: "hello" },
      { type: "choice", prompt: "معنی «thank you» چیست؟", options: ["صبح", "ممنون", "دوست", "سفر"], answer: "ممنون" },
      { type: "fill", prompt: "جای خالی را پر کن: Good ___! (صبح بخیر)", answer: "morning", hint: "با m شروع می‌شود" },
      { type: "choice", prompt: "کدام جمله یعنی «امروز خوشحالم»؟", options: ["I am happy today.", "I need water.", "She is my friend.", "We travel in summer."], answer: "I am happy today." },
    ],
  },
  {
    id: "en-u1-l2", lang: "en", unit: 1, title: "فعل to be", kind: "grammar", xp: 25,
    intro: "فعل «بودن» ستون جمله‌های انگلیسی است: I am, You are, He/She is. با تمرین جا می‌افتد.",
    exercises: [
      { type: "choice", prompt: "I ___ a student.", options: ["am", "is", "are", "be"], answer: "am" },
      { type: "choice", prompt: "She ___ my friend.", options: ["am", "is", "are", "were"], answer: "is" },
      { type: "fill", prompt: "They ___ happy. (آن‌ها خوشحال‌اند)", answer: "are" },
      { type: "choice", prompt: "کدام درست است؟", options: ["You is happy.", "You are happy.", "You am happy.", "You be happy."], answer: "You are happy." },
    ],
  },
  {
    id: "en-u1-l3", lang: "en", unit: 1, title: "شنیدن: در کافه", kind: "listening", xp: 20,
    intro: "به‌زودی فایل صوتی این درس اضافه می‌شود. فعلاً متن مکالمه را بخوان و به سؤال‌ها جواب بده: — Hello! — Hello, I need some water, please. — Sure. — Thank you!",
    exercises: [
      { type: "choice", prompt: "مشتری چه خواست؟", options: ["کتاب", "آب", "خانه", "دوست"], answer: "آب" },
      { type: "choice", prompt: "«please» یعنی چه؟", options: ["ممنون", "لطفاً", "صبح", "خداحافظ"], answer: "لطفاً" },
    ],
  },
  {
    id: "en-u2-l1", lang: "en", unit: 2, title: "خانه و زندگی روزمره", kind: "vocab", xp: 20,
    intro: "واژه‌های خانه، کار و سفر؛ همان‌هایی که هر روز استفاده می‌کنی.",
    exercises: [
      { type: "choice", prompt: "معنی «house» چیست؟", options: ["کار", "خانه", "زبان", "صبح"], answer: "خانه" },
      { type: "fill", prompt: "I ___ English every day. (یاد می‌گیرم)", answer: "learn" },
      { type: "choice", prompt: "«سفر کردن» به انگلیسی؟", options: ["work", "travel", "learn", "happy"], answer: "travel" },
      { type: "match", prompt: "«language» با کدام معنی جفت می‌شود؟", options: ["زبان", "کتاب", "آب", "دوست"], answer: "زبان" },
    ],
  },
  {
    id: "en-u2-l2", lang: "en", unit: 2, title: "گفتار: معرفی خودت", kind: "speaking", xp: 30,
    intro: "به‌زودی تمرین گفتاری با تشخیص صدا اضافه می‌شود. فعلاً جمله معرفی را با صدای بلند تکرار کن: Hello, I am learning English. I am happy today.",
    exercises: [
      { type: "choice", prompt: "برای معرفی خودت کدام شروع درست است؟", options: ["Hello, I am…", "Water, please…", "Good book…", "House happy…"], answer: "Hello, I am…" },
      { type: "fill", prompt: "I am ___ English. (در حال یادگیری)", answer: "learning" },
    ],
  },
  {
    id: "de-u1-l1", lang: "de", unit: 1, title: "سلام و احوال‌پرسی", kind: "vocab", xp: 20,
    intro: "شروع آلمانی با سلام، تشکر و احوال‌پرسی؛ پایه همه مکالمه‌ها.",
    exercises: [
      { type: "choice", prompt: "«سلام» به آلمانی چه می‌شود؟", options: ["Hallo", "Wasser", "Buch", "Haus"], answer: "Hallo" },
      { type: "choice", prompt: "معنی «danke» چیست؟", options: ["صبح", "ممنون", "دوست", "کار"], answer: "ممنون" },
      { type: "fill", prompt: "Guten ___! (صبح بخیر)", answer: "Morgen", hint: "با M بزرگ نوشته می‌شود" },
      { type: "choice", prompt: "کدام یعنی «امروز خوشحالم»؟", options: ["Ich bin heute glücklich.", "Ich brauche Wasser.", "Er ist mein Freund.", "Wir reisen im Sommer."], answer: "Ich bin heute glücklich." },
    ],
  },
  {
    id: "de-u1-l2", lang: "de", unit: 1, title: "فعل sein (بودن)", kind: "grammar", xp: 25,
    intro: "در آلمانی هم «بودن» همه‌جا هست: ich bin, du bist, er/sie ist, wir sind.",
    exercises: [
      { type: "choice", prompt: "Ich ___ glücklich.", options: ["bin", "ist", "sind", "bist"], answer: "bin" },
      { type: "choice", prompt: "Er ___ mein Freund.", options: ["bin", "ist", "sind", "bist"], answer: "ist" },
      { type: "fill", prompt: "Wir ___ hier. (ما اینجاییم)", answer: "sind" },
      { type: "choice", prompt: "کدام درست است؟", options: ["Du ist glücklich.", "Du bist glücklich.", "Du bin glücklich.", "Du sind glücklich."], answer: "Du bist glücklich." },
    ],
  },
  {
    id: "de-u2-l1", lang: "de", unit: 2, title: "خانه و کار", kind: "vocab", xp: 20,
    intro: "واژه‌های خانه، کار و سفر در آلمانی؛ با حرف تعریف‌ها کم‌کم آشنا می‌شوی.",
    exercises: [
      { type: "choice", prompt: "معنی «Haus» چیست؟", options: ["کار", "خانه", "زبان", "کتاب"], answer: "خانه" },
      { type: "fill", prompt: "Ich ___ Deutsch. (یاد می‌گیرم)", answer: "lerne" },
      { type: "choice", prompt: "«کار» به آلمانی؟", options: ["Arbeit", "Sprache", "Morgen", "Wasser"], answer: "Arbeit" },
      { type: "match", prompt: "«Sprache» یعنی چه؟", options: ["زبان", "سفر", "دوست", "صبح"], answer: "زبان" },
    ],
  },
];

// درس‌های ساختاری برای زبان‌های دیگر (محتوای کامل به‌زودی)
for (const lang of ["fr", "es", "tr", "ar", "it", "ja"]) {
  const words = VOCAB[lang];
  LESSONS.push({
    id: `${lang}-u1-l1`, lang, unit: 1, title: "سلام و واژه‌های پایه", kind: "vocab", xp: 20,
    intro: "شروع مسیر با سلام، تشکر و واژه‌های پرکاربرد روزمره. محتوای کامل این زبان به‌زودی اضافه می‌شود.",
    exercises: [
      { type: "choice", prompt: `«${words[0].word}» یعنی چه؟`, options: [words[0].meaning, words[2].meaning, words[3].meaning, words[5].meaning], answer: words[0].meaning },
      { type: "choice", prompt: `«${words[1].meaning}» به این زبان چه می‌شود؟`, options: [words[1].word, words[2].word, words[4].word, words[5].word], answer: words[1].word },
      { type: "choice", prompt: `معنی «${words[3].word}» چیست؟`, options: [words[3].meaning, words[0].meaning, words[1].meaning, words[4].meaning], answer: words[3].meaning },
    ],
  });
}

export interface SeedBook {
  id: string;
  title: string;
  lang: string;
  level: Level;
  pages: number;
  description: string;
  file?: string; // مسیر در public/books — وقتی PDF واقعی اضافه شد
}

export const SEED_BOOKS: SeedBook[] = [
  { id: "book-he-a1", title: "Hebrew Starter A1 — עברית", lang: "he", level: "A1", pages: 150, description: "کتاب اصلی آموزش عبری؛ PDF را وارد کن تا OS از روی آن درس بسازد." },
  { id: "book-en-a1", title: "English Starter A1", lang: "en", level: "A1", pages: 120, description: "کتاب شروع انگلیسی؛ PDF آموزشی را اینجا اضافه کن تا مثل کتاب درسی جلو بروی." },
  { id: "book-en-a2", title: "English Elementary A2", lang: "en", level: "A2", pages: 140, description: "ادامه مسیر انگلیسی در سطح مقدماتی." },
  { id: "book-de-a1", title: "Deutsch Starter A1", lang: "de", level: "A1", pages: 130, description: "کتاب شروع آلمانی برای سطح A1." },
  { id: "book-de-b1", title: "Deutsch B1 Prüfung", lang: "de", level: "B1", pages: 180, description: "آمادگی آزمون B1 آلمانی؛ مناسب مسیر مهاجرت." },
  { id: "book-fr-a1", title: "Français Débutant A1", lang: "fr", level: "A1", pages: 110, description: "شروع فرانسوی از صفر." },
  { id: "book-tr-a1", title: "Türkçe Başlangıç A1", lang: "tr", level: "A1", pages: 100, description: "شروع ترکی استانبولی." },
];

export function langById(id: string): Language {
  return LANGUAGES.find((l) => l.id === id) ?? LANGUAGES[0];
}
export function lessonsOf(lang: string): Lesson[] {
  return LESSONS.filter((l) => l.lang === lang).sort((a, b) => a.unit - b.unit);
}
