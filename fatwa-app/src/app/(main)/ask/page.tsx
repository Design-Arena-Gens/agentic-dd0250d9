"use client";

import { FormEvent, useState } from "react";
import { Loader2, Paperclip, Send } from "lucide-react";
import { submitQuestion } from "@/lib/fatwaService";
import toast from "react-hot-toast";

export default function AskPage() {
  const [name, setName] = useState("");
  const [question, setQuestion] = useState("");
  const [file, setFile] = useState<File | undefined>(undefined);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!question.trim()) {
      toast.error("الرجاء كتابة سؤالك قبل الإرسال.");
      return;
    }
    setLoading(true);
    await submitQuestion({ name: name.trim() || "مستخدم مجهول", question, file });
    setName("");
    setQuestion("");
    setFile(undefined);
    (event.currentTarget as HTMLFormElement).reset();
    setLoading(false);
  };

  return (
    <div className="space-y-6 pb-10">
      <header className="space-y-2">
        <p className="text-sm text-muted">شاركنا استفسارك الشرعي</p>
        <h1 className="text-2xl font-semibold text-primary-dark">
          نموذج إرسال سؤال جديد
        </h1>
        <p className="text-sm text-muted">
          يقوم الفريق الشرعي بمراجعة جميع الأسئلة وإرسال الإجابة عبر التطبيق.
        </p>
      </header>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-3xl bg-white/80 p-8 shadow-soft"
      >
        <div className="grid gap-6 md:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label htmlFor="name" className="text-sm font-medium text-primary-dark">
              اسم المستخدم
            </label>
            <input
              id="name"
              name="name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="اكتب اسمك (اختياري)"
              className="rounded-2xl border border-transparent bg-white/85 px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="file" className="text-sm font-medium text-primary-dark">
              مرفقات (اختياري)
            </label>
            <label
              htmlFor="file"
              className="flex h-full cursor-pointer items-center justify-between gap-3 rounded-2xl border border-dashed border-primary/40 bg-primary/5 px-4 py-3 text-sm text-primary transition hover:border-primary hover:bg-primary/10"
            >
              <span>
                {file ? file.name : "ارفع صورة أو ملفًا يدعم سؤالك"}
              </span>
              <Paperclip size={18} />
            </label>
            <input
              id="file"
              name="file"
              type="file"
              accept=".jpg,.jpeg,.png,.pdf"
              className="hidden"
              onChange={(event) => {
                const selected = event.target.files?.[0];
                if (selected && selected.size > 5 * 1024 * 1024) {
                  toast.error("الملف يجب ألا يزيد عن 5 ميجابايت.");
                  event.target.value = "";
                  return;
                }
                setFile(selected ?? undefined);
              }}
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="question" className="text-sm font-medium text-primary-dark">
            سؤالك بالتفصيل
          </label>
          <textarea
            id="question"
            name="question"
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            className="h-64 rounded-2xl border border-transparent bg-white/85 px-4 py-3 text-sm leading-7 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30"
            placeholder="ضع سؤالك هنا مع ذكر التفاصيل اللازمة ليتمكن الفريق الشرعي من الإجابة بدقة..."
          />
          <p className="text-xs text-muted">
            يتم حفظ جميع الأسئلة في قاعدة بيانات آمنة ولا تظهر إلا للفريق الشرعي المعتمد.
          </p>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-primary py-4 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:bg-primary/60 md:w-auto md:px-10"
        >
          {loading ? (
            <>
              <Loader2 className="animate-spin" size={18} />
              جارٍ الإرسال...
            </>
          ) : (
            <>
              <Send size={18} />
              إرسال السؤال الآن
            </>
          )}
        </button>
      </form>
    </div>
  );
}
