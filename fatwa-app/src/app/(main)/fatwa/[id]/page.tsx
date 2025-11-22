"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowRight,
  Bookmark,
  CalendarDays,
  Loader2,
  Share2,
} from "lucide-react";
import { useFavorites } from "@/hooks/useFavorites";
import {
  fetchFatwaById,
  fetchFatwas,
  incrementFatwaViews,
} from "@/lib/fatwaService";
import type { Fatwa } from "@/lib/types";
import { cn, formatDate } from "@/lib/utils";
import toast from "react-hot-toast";
import { FatwaCard } from "@/components/fatwa/FatwaCard";

export default function FatwaPage() {
  const params = useParams<{ id: string }>();
  const [fatwa, setFatwa] = useState<Fatwa | null>(null);
  const [related, setRelated] = useState<Fatwa[]>([]);
  const [loading, setLoading] = useState(true);
  const [sharing, setSharing] = useState(false);
  const { toggleFavorite, isFavorite } = useFavorites(
    fatwa ? [fatwa, ...related] : related,
  );

  useEffect(() => {
    let isMounted = true;
    const load = async () => {
      setLoading(true);
      const [fatwaItem, allFatwas] = await Promise.all([
        fetchFatwaById(params.id),
        fetchFatwas(),
      ]);
      if (!isMounted) return;
      if (!fatwaItem) {
        toast.error("عذراً، هذه الفتوى غير متاحة.");
        setLoading(false);
        return;
      }
      setFatwa(fatwaItem);
      const relatedItems = allFatwas
        .filter(
          (item) =>
            item.id !== fatwaItem.id && item.category === fatwaItem.category,
        )
        .slice(0, 3);
      setRelated(relatedItems);
      setLoading(false);
      incrementFatwaViews(fatwaItem.id);
    };
    load();
    return () => {
      isMounted = false;
    };
  }, [params.id]);

  const shareFatwa = async () => {
    if (!fatwa) return;
    setSharing(true);
    const shareData = {
      title: fatwa.title,
      text: fatwa.content.slice(0, 120),
      url: typeof window !== "undefined" ? window.location.href : "",
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareData.url);
        toast.success("تم نسخ رابط الفتوى.");
      }
    } catch {
      toast.error("تعذّر مشاركة الفتوى، حاول مرة أخرى.");
    } finally {
      setSharing(false);
    }
  };

  const tags = useMemo(() => fatwa?.tags ?? [], [fatwa]);

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center rounded-2xl bg-white/70 text-primary">
        <Loader2 className="ml-2 animate-spin" />
        جارٍ تحميل الفتوى...
      </div>
    );
  }

  if (!fatwa) {
    return (
      <div className="space-y-4 rounded-2xl bg-white/75 p-10 text-center">
        <p className="text-lg font-semibold text-primary-dark">
          لم يتم العثور على الفتوى المطلوبة.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-primary px-6 py-3 text-sm text-primary hover:bg-primary hover:text-white"
        >
          العودة إلى الرئيسية
          <ArrowRight size={16} />
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-10 pb-10">
      <article className="space-y-6 rounded-3xl bg-white/80 p-8 shadow-soft">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1 text-sm font-medium text-primary-dark">
              {fatwa.category}
            </span>
            <h1 className="text-2xl font-bold leading-10 text-primary-dark">
              {fatwa.title}
            </h1>
            <div className="flex flex-wrap gap-4 text-xs text-muted">
              <span className="flex items-center gap-1">
                <CalendarDays size={16} />
                {formatDate(fatwa.createdAt)}
              </span>
              {fatwa.author && (
                <span>أعدها: {fatwa.author}</span>
              )}
              <span>عدد المشاهدات: {fatwa.views.toLocaleString("ar")}</span>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => toggleFavorite(fatwa.id)}
              className={cn(
                "flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition",
                isFavorite(fatwa.id)
                  ? "border-primary bg-primary text-white hover:bg-primary-dark"
                  : "border-primary/40 text-primary hover:bg-primary hover:text-white",
              )}
            >
              <Bookmark
                size={18}
                className={isFavorite(fatwa.id) ? "text-white" : ""}
                fill={isFavorite(fatwa.id) ? "currentColor" : "none"}
              />
              {isFavorite(fatwa.id) ? "إزالة من المفضلة" : "حفظ في المفضلة"}
            </button>
            <button
              onClick={shareFatwa}
              disabled={sharing}
              className="flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-white transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:bg-primary/60"
            >
              <Share2 size={18} />
              مشاركة
            </button>
          </div>
        </div>
        <div className="space-y-4 leading-8 text-[15px] text-slate-600">
          {fatwa.content.split("\n").map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
        {fatwa.sources && fatwa.sources.length > 0 && (
          <div className="rounded-2xl bg-primary/10 p-4 text-sm">
            <p className="font-semibold text-primary-dark">المراجع</p>
            <ul className="mt-2 list-disc pr-5 text-muted">
              {fatwa.sources.map((source) => (
                <li key={source}>{source}</li>
              ))}
            </ul>
          </div>
        )}
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-accent px-3 py-1 text-xs text-primary-dark"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </article>

      {related.length > 0 && (
        <section className="space-y-4">
          <div>
            <p className="text-sm text-muted">مواضيع مقترحة</p>
            <h2 className="text-xl font-semibold text-primary-dark">
              فتاوى مرتبطة بنفس الموضوع
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {related.map((item) => (
              <FatwaCard
                key={item.id}
                fatwa={item}
                onToggleFavorite={toggleFavorite}
                isFavorite={isFavorite(item.id)}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
