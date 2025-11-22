"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Loader2 } from "lucide-react";
import { SearchBar } from "@/components/home/SearchBar";
import { CategoryCard } from "@/components/home/CategoryCard";
import { FatwaCard } from "@/components/fatwa/FatwaCard";
import { FatwaSection } from "@/components/fatwa/FatwaSection";
import { useFavorites } from "@/hooks/useFavorites";
import {
  fetchFatwas,
  filterFatwas,
  groupFatwas,
} from "@/lib/fatwaService";
import type { Fatwa, FatwaCategory } from "@/lib/types";

const categories: FatwaCategory[] = [
  "العبادات",
  "المعاملات",
  "الأسرة",
  "العقيدة",
  "الأخلاق",
  "فتاوى عامة",
];

export default function HomePage() {
  const [fatwas, setFatwas] = useState<Fatwa[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<FatwaCategory | null>(null);

  const { favoriteItems, toggleFavorite, isFavorite } = useFavorites(fatwas);

  useEffect(() => {
    let isMounted = true;
    fetchFatwas()
      .then((data) => {
        if (isMounted) {
          setFatwas(data);
        }
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  const { mostRead, latest } = useMemo(() => groupFatwas(fatwas), [fatwas]);

  const filtered = useMemo(
    () =>
      filterFatwas(
        fatwas,
        searchTerm,
        selectedCategory ? selectedCategory : undefined,
      ),
    [fatwas, searchTerm, selectedCategory],
  );

  return (
    <div className="space-y-8 pb-12">
      <motion.section
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl bg-white/80 p-6 shadow-soft backdrop-blur"
      >
        <div className="flex flex-col gap-6 md:flex-row md:items-center">
          <div className="flex-1 space-y-2">
            <p className="text-sm text-muted">مرحباً بك في</p>
            <h2 className="text-2xl font-semibold text-primary-dark">
              موسوعة الفتاوى الإسلامية الموثوقة
            </h2>
            <p className="text-sm leading-7 text-muted md:w-4/5">
              تصفّح آلاف الفتاوى في مختلف مجالات الشريعة، واطرح سؤالك ليجيب
              عنه أهل العلم في أسرع وقت ممكن.
            </p>
          </div>
          <div className="flex flex-col gap-3 md:w-72">
            <Link
              href="/ask"
              className="flex items-center justify-center gap-2 rounded-2xl bg-primary px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition hover:bg-primary-dark"
            >
              اطرح سؤالك الآن
              <ArrowLeft size={18} />
            </Link>
            <p className="text-center text-xs text-muted">
              الخدمة مجانية وتصل أسئلتك مباشرة للهيئة الشرعية.
            </p>
          </div>
        </div>
        <div className="mt-6 flex flex-col gap-3 md:flex-row">
          <SearchBar value={searchTerm} onChange={setSearchTerm} />
        </div>
      </motion.section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-primary-dark">
            أقسام الفتاوى
          </h3>
          {selectedCategory && (
            <button
              className="text-sm text-primary hover:text-primary-dark"
              onClick={() => setSelectedCategory(null)}
            >
              عرض جميع الأقسام
            </button>
          )}
        </div>
        <div className="grid gap-3 md:grid-cols-3 xl:grid-cols-6">
          {categories.map((category) => (
            <CategoryCard
              key={category}
              category={category}
              active={selectedCategory === category}
              onSelect={(value) => setSelectedCategory(value)}
            />
          ))}
        </div>
      </section>

      {favoriteItems.length > 0 && (
        <FatwaSection
          title="الفتاوى المفضلة لديك"
          items={favoriteItems}
          actionHref="/favorites"
          actionLabel="عرض الكل"
          onToggleFavorite={toggleFavorite}
          isFavorite={isFavorite}
        />
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <FatwaSection
          title="الفتاوى الأكثر قراءة"
          items={mostRead}
          onToggleFavorite={toggleFavorite}
          isFavorite={isFavorite}
        />
        <FatwaSection
          title="الفتاوى الجديدة"
          items={latest}
          onToggleFavorite={toggleFavorite}
          isFavorite={isFavorite}
        />
      </div>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-sm text-muted">نتائج البحث</p>
            <h3 className="text-lg font-semibold text-primary-dark">
              {selectedCategory
                ? `فتاوى في قسم ${selectedCategory}`
                : "جميع الفتاوى"}
            </h3>
          </div>
          <p className="text-xs text-muted">
            عدد النتائج: {filtered.length.toLocaleString("ar")}
          </p>
        </div>
        {loading ? (
          <div className="flex items-center justify-center rounded-2xl border border-dashed border-primary/30 p-10 text-primary">
            <Loader2 className="ml-2 animate-spin" />
            جارٍ تحميل الفتاوى...
          </div>
        ) : filtered.length ? (
          <div className="grid gap-4 md:grid-cols-2">
            {filtered.map((fatwa) => (
              <FatwaCard
                key={fatwa.id}
                fatwa={fatwa}
                onToggleFavorite={toggleFavorite}
                isFavorite={isFavorite(fatwa.id)}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-primary/30 bg-white/70 p-10 text-center text-sm text-muted">
            لم يتم العثور على نتائج مطابقة لبحثك، حاول استخدام كلمات أخرى.
          </div>
        )}
      </section>
    </div>
  );
}
