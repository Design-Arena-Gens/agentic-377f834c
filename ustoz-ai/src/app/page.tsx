import Image from "next/image";
import Link from "next/link";

const navigation = [
  { label: "Imkoniyatlar", href: "#features" },
  { label: "Qo‘llanma", href: "#guide" },
  { label: "Narxlar", href: "#pricing" },
  { label: "Jamoa", href: "#team" },
];

const features = [
  {
    title: "📝 Avto-Konspekt",
    description:
      "Mavzuni kiriting, tizim MMTP (Milliy o‘quv dasturi) asosida dars ishlanmasini PDF shaklida chiqarib beradi.",
  },
  {
    title: "🧠 Aqlli Testlar",
    description:
      "Darslikdan rasmga oling yoki matnni nusxalang – AI 4 xil qiyinchilik darajasidagi testlarni javoblari bilan tuzadi.",
  },
  {
    title: "🎤 Nutqdan — Matnga",
    description:
      "Darsdagi tushuntirishingizni yozib oling, AI uni avtomatik ravishda dars bayonnomasi (konspekt) qilib beradi.",
  },
];

const sellingPoints = [
  {
    title: "Lokalizatsiya",
    description:
      "Bizning AI ChatGPT’dan farqli o‘laroq, O‘zbekiston maktab darsliklarini \"suv qilib ichgan\".",
  },
  {
    title: "Metodik aniqlik",
    description: "TDPU ekspertlari tomonidan tasdiqlangan pedagogik metodlar.",
  },
  {
    title: "Vaqtni tejash",
    description:
      "Yakshanba oqshomini oilangiz bilan o‘tkazing, darsga tayyorlanishni bizga qo‘yib bering.",
  },
];

const steps = [
  {
    title: "Ro‘yxatdan o‘ting",
    description: "Telefon raqamingiz orqali 30 soniyada.",
  },
  {
    title: "Mavzuni tanlang",
    description: "Fan, sinf va dars mavzusini kiriting.",
  },
  {
    title: "Natijani yuklang",
    description: "Tayyor konspekt, test yoki slaydni yuklab oling.",
  },
];

const pricing = [
  {
    name: "Boshlang‘ich",
    price: "Bepul",
    description: "Kuniga 2 ta dars ishlanmasi, oddiy testlar.",
  },
  {
    name: "Pro Ustoz",
    price: "50 000 so‘m/oy",
    description:
      "Cheksiz konspektlar, Slaydlar generatsiyasi, Nutqni matnga o‘girish.",
    highlighted: true,
  },
  {
    name: "Maktab uchun",
    price: "Bog‘laning",
    description: "Butun maktab jamoasi uchun maxsus paket.",
  },
];

const team = [
  {
    name: "Dilshod Rahmonov",
    role: "CEO & Hamkorliklar",
    bio: "Ta’lim loyihalari bo‘yicha 10 yillik tajriba, xalq ta’limi vazirligi bilan hamkorlik loyihalari muallifi.",
  },
  {
    name: "Munisa Karimova",
    role: "Pedagogika yetakchisi",
    bio: "TDPU katta o‘qituvchisi, metodik qo‘llanmalar muallifi va O‘zbekiston bo‘ylab ustozlar yo‘lboshchisi.",
  },
  {
    name: "Jahongir Sattorov",
    role: "AI Arxitektori",
    bio: "Sun’iy intellekt bo‘yicha mutaxassis, lokalizatsiyalangan LLM modellarini ishlab chiquvchi.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <Link
            href="#hero"
            className="text-2xl font-semibold tracking-tight text-sky-200"
          >
            Ustoz.AI
          </Link>
          <nav className="hidden gap-8 text-sm font-medium md:flex">
            {navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="transition hover:text-sky-200"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Link
            href="#cta"
            className="rounded-full bg-sky-400 px-5 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-400/30 transition hover:bg-sky-300"
          >
            Shaxsiy kabinet
          </Link>
        </div>
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-24 px-6 py-16 md:py-20">
        <section
          id="hero"
          className="grid items-center gap-12 md:grid-cols-[1.1fr_0.9fr]"
        >
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.2em] text-sky-200">
              Sun’iy intellekt yordamchisi
            </div>
            <h1 className="text-4xl font-semibold leading-tight md:text-5xl lg:text-6xl">
              O‘qituvchi ishini 10 barobar tezlashtiring!
            </h1>
            <p className="max-w-xl text-lg text-slate-200">
              O‘zbekiston milliy darsliklari asosida ishlaydigan birinchi
              Sun’iy Intellekt yordamchisi. Dars ishlanmalari va testlar endi 1
              minutda tayyor!
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                id="cta"
                href="#pricing"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-sky-400 px-6 py-3 text-base font-semibold text-slate-950 shadow-xl shadow-sky-400/40 transition hover:bg-sky-300"
              >
                Bepul sinab ko‘rish
              </Link>
              <Link
                href="#features"
                className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-base font-semibold text-white transition hover:border-sky-300 hover:text-sky-200"
              >
                Imkoniyatlarni ko‘rish
              </Link>
            </div>
          </div>
          <div className="relative flex justify-center">
            <div className="absolute inset-0 -skew-y-3 rounded-3xl bg-gradient-to-br from-sky-400/60 via-sky-300/40 to-white/20 blur-3xl" />
            <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm">
              <Image
                src="/hero-illustration.svg"
                alt="O‘qituvchi planshetda Ustoz.AI interfeysini ko‘rsatmoqda"
                width={640}
                height={640}
                priority
                className="h-full w-full object-cover"
              />
              <div className="border-t border-white/10 bg-slate-900/80 px-6 py-4">
                <p className="text-sm text-slate-200">
                  AI yordamida dars ishlanmasi 60 soniyada tayyor bo‘ladi.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-sky-400/20 bg-sky-400/10 p-8 text-center shadow-lg shadow-sky-400/10 md:p-12">
          <p className="text-xl font-semibold leading-relaxed text-sky-100 md:text-2xl">
            O‘rtacha statistika: O‘qituvchi haftasiga 15 soatni faqat
            qog‘ozbozlikka sarflaydi. Ustoz.AI bilan bu vaqtni 1 soatga
            tushiring.
          </p>
        </section>

        <section id="features" className="space-y-10">
          <header className="space-y-4 text-center md:text-left">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-200">
              Asosiy funksiyalar
            </p>
            <h2 className="text-3xl font-semibold md:text-4xl">
              Dars tayyorlashni avtomatlashtiradigan uch asosiy modul
            </h2>
          </header>
          <div className="grid gap-6 md:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-lg shadow-black/20 transition hover:-translate-y-1 hover:border-sky-300/60 hover:shadow-sky-500/20"
              >
                <h3 className="text-xl font-semibold text-sky-100">
                  {feature.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-slate-200">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-white/5 px-6 py-10 md:px-10">
          <div className="grid gap-10 md:grid-cols-3">
            {sellingPoints.map((point) => (
              <div key={point.title} className="space-y-4">
                <h3 className="text-lg font-semibold text-sky-100">
                  {point.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-200">
                  {point.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="guide" className="space-y-12">
          <header className="space-y-4 text-center md:text-left">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-200">
              Qanday ishlaydi?
            </p>
            <h2 className="text-3xl font-semibold md:text-4xl">
              Uchta oddiy qadamda darsga tayyorlaning
            </h2>
          </header>
          <div className="grid gap-8 md:grid-cols-3">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className="relative rounded-3xl border border-white/10 bg-slate-900/60 p-6"
              >
                <span className="absolute -top-4 left-6 flex h-10 w-10 items-center justify-center rounded-full bg-sky-400 text-base font-semibold text-slate-950 shadow-lg shadow-sky-400/40">
                  {index + 1}
                </span>
                <div className="mt-6 space-y-3">
                  <h3 className="text-xl font-semibold text-sky-100">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-200">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-8 rounded-3xl border border-white/10 bg-slate-900/60 p-8 md:grid-cols-[1.2fr_0.8fr] md:p-12">
          <blockquote className="space-y-4">
            <p className="text-2xl font-semibold leading-relaxed text-slate-100">
              “Avval dars ishlanmasi yozishga 2 soat vaqtim ketardi, hozir 2
              minut! Bu mo‘’jiza!”
            </p>
            <footer className="text-sm text-slate-300">
              — Gulnora opa, Ona tili fani o‘qituvchisi.
            </footer>
          </blockquote>
          <div className="rounded-2xl border border-sky-300/30 bg-sky-400/10 p-6 text-sm leading-relaxed text-sky-100 shadow-inner shadow-sky-400/10">
            “Ustoz.AI darsliklarni o‘zi topib, aynan standartlarga mos ishlanma
            tayyorlaydi. O‘quvchilarni individual qamrab olish osonlashdi.”
          </div>
        </section>

        <section id="pricing" className="space-y-12">
          <header className="space-y-4 text-center md:text-left">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-200">
              Narxlar
            </p>
            <h2 className="text-3xl font-semibold md:text-4xl">
              Maktab va ustozlar uchun moslashuvchan tariflar
            </h2>
          </header>
          <div className="grid gap-8 md:grid-cols-3">
            {pricing.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-3xl border p-6 text-center shadow-lg transition ${
                  plan.highlighted
                    ? "border-sky-300 bg-sky-400/15 shadow-sky-500/20"
                    : "border-white/10 bg-slate-900/80 shadow-black/10"
                }`}
              >
                <h3 className="text-lg font-semibold text-sky-100">
                  {plan.name}
                </h3>
                <p className="mt-4 text-2xl font-bold text-white">
                  {plan.price}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-200">
                  {plan.description}
                </p>
                <Link
                  href="#cta"
                  className={`mt-6 inline-flex items-center justify-center rounded-full px-5 py-2 text-sm font-semibold transition ${
                    plan.highlighted
                      ? "bg-white text-slate-950 hover:bg-slate-200"
                      : "border border-white/20 text-white hover:border-sky-300 hover:text-sky-200"
                  }`}
                >
                  Boshlash
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section id="team" className="space-y-10">
          <header className="space-y-4 text-center md:text-left">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-200">
              Jamoa
            </p>
            <h2 className="text-3xl font-semibold md:text-4xl">
              Ta’lim va texnologiyani birlashtirgan mutaxassislar
            </h2>
          </header>
          <div className="grid gap-6 md:grid-cols-3">
            {team.map((member) => (
              <div
                key={member.name}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-lg shadow-black/20"
              >
                <h3 className="text-lg font-semibold text-sky-100">
                  {member.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-sky-300">
                  {member.role}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-200">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-slate-950/70">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 text-sm text-slate-300 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-base font-semibold text-sky-200">Aloqa</p>
            <p className="mt-2">+998 (XX) XXX-XX-XX</p>
            <p className="mt-1">
              Telegram bot:{" "}
              <Link
                href="https://t.me/UstozAI_bot"
                className="text-sky-300 underline-offset-4 hover:underline"
              >
                @UstozAI_bot
              </Link>
            </p>
          </div>
          <div>
            <p className="text-base font-semibold text-sky-200">Manzil</p>
            <p className="mt-2">Toshkent sh., TDPU texnoparki.</p>
          </div>
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} Ustoz.AI. Barcha huquqlar himoyalangan.
          </p>
        </div>
      </footer>
    </div>
  );
}
