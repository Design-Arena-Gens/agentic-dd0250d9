"use client";

import { CheckCircle2, ShieldCheck, Users } from "lucide-react";

const highlights = [
  {
    icon: ShieldCheck,
    title: "محتوى موثوق",
    description:
      "الفتاوى منشورة من قبل لجنة شرعية متخصصة ويتم تحديثها بشكل دوري بعد المراجعة.",
  },
  {
    icon: Users,
    title: "تجربة عربية بالكامل",
    description:
      "صُمم التطبيق بواجهة عربية سهلة تدعم القراءة من اليمين إلى اليسار وتناسب جميع الأعمار.",
  },
  {
    icon: CheckCircle2,
    title: "تكامل مع Firebase",
    description:
      "يتم تخزين الأسئلة والفتاوى في Firebase Firestore مع دعم رفع الملفات عبر Firebase Storage.",
  },
];

export default function AboutPage() {
  return (
    <div className="space-y-6 pb-10">
      <header className="space-y-2">
        <p className="text-sm text-muted">تعرف على رؤيتنا</p>
        <h1 className="text-2xl font-semibold text-primary-dark">
          عن تطبيق منبر الفتاوى
        </h1>
        <p className="text-sm text-muted">
          نسعى إلى تقديم منصة موحدة للفتاوى الإسلامية الموثوقة مع تجربة استخدام
          معاصرة تلائم احتياجات المستخدم العربي.
        </p>
      </header>
      <section className="grid gap-4 lg:grid-cols-3">
        {highlights.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="space-y-3 rounded-3xl bg-white/80 p-6 text-sm shadow-soft"
            >
              <Icon className="text-primary" />
              <h2 className="text-lg font-semibold text-primary-dark">
                {item.title}
              </h2>
              <p className="leading-7 text-muted">{item.description}</p>
            </div>
          );
        })}
      </section>
      <section className="rounded-3xl bg-primary/10 p-6 text-sm text-primary-dark">
        <h2 className="text-lg font-semibold">خطتنا المستقبلية</h2>
        <ul className="mt-3 space-y-2 list-disc pr-6 text-muted">
          <li>إطلاق تطبيق أندرويد متكامل باستخدام React Native.</li>
          <li>إضافة بث مباشر لدروس العلماء والبرامج الأسبوعية.</li>
          <li>دمج نظام تنبيهات عبر Firebase Cloud Messaging.</li>
        </ul>
      </section>
    </div>
  );
}
