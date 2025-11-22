"use client";

import { Shield } from "lucide-react";

export default function PrivacyPage() {
  return (
    <div className="space-y-6 pb-10">
      <header className="space-y-2">
        <p className="text-sm text-muted">خصوصيتك محل اهتمامنا</p>
        <h1 className="text-2xl font-semibold text-primary-dark">
          سياسة الخصوصية
        </h1>
        <p className="text-sm text-muted">
          نلتزم بحماية بياناتك الشخصية واستخدامها في نطاق خدمة الفتاوى فقط.
        </p>
      </header>
      <section className="space-y-6 rounded-3xl bg-white/80 p-8 text-sm leading-7 text-muted shadow-soft">
        <div className="flex items-center gap-3 text-primary-dark">
          <Shield size={22} />
          <h2 className="text-lg font-semibold">البيانات التي نجمعها</h2>
        </div>
        <ul className="list-disc space-y-2 pr-6">
          <li>اسم المستخدم (اختياري) عند إرسال السؤال.</li>
          <li>نص السؤال والمرفقات المتعلقة به.</li>
          <li>بيانات الاستخدام المجمّعة لتحسين الأداء وتجربة المستخدم.</li>
        </ul>
        <div className="flex items-center gap-3 text-primary-dark">
          <Shield size={22} />
          <h2 className="text-lg font-semibold">كيفية استخدام البيانات</h2>
        </div>
        <ul className="list-disc space-y-2 pr-6">
          <li>إرسال الفتاوى المخصصة والردود على الأسئلة.</li>
          <li>تحليل التفاعل لتطوير المحتوى والخدمات.</li>
          <li>تفعيل التنبيهات الفورية عند اختيار المستخدم.</li>
        </ul>
        <p>
          يتم تخزين جميع المعلومات على Firebase Firestore وStorage مع اتباع
          معايير الأمان والتشفير التي تقدمها جوجل. لا يتم مشاركة بياناتك مع أي
          جهة خارجية دون موافقتك الصريحة.
        </p>
      </section>
    </div>
  );
}
