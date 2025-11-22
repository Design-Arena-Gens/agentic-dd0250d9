"use client";

import { useEffect, useState } from "react";
import { Frown, Loader2 } from "lucide-react";
import { useFavorites } from "@/hooks/useFavorites";
import { fetchFatwas } from "@/lib/fatwaService";
import type { Fatwa } from "@/lib/types";
import { FatwaCard } from "@/components/fatwa/FatwaCard";

export default function FavoritesPage() {
  const [fatwas, setFatwas] = useState<Fatwa[]>([]);
  const [loading, setLoading] = useState(true);
  const { favoriteItems, toggleFavorite, isFavorite } = useFavorites(fatwas);

  useEffect(() => {
    fetchFatwas().then((data) => {
      setFatwas(data);
      setLoading(false);
    });
  }, []);

  return (
    <div className="space-y-6 pb-10">
      <header className="space-y-2">
        <p className="text-sm text-muted">قائمتك الشخصية</p>
        <h1 className="text-2xl font-semibold text-primary-dark">
          الفتاوى المفضلة
        </h1>
        <p className="text-sm text-muted">
          احفظ الفتاوى التي تحتاج الرجوع إليها لاحقاً وعُد إليها بسرعة.
        </p>
      </header>

      {loading ? (
        <div className="flex h-52 items-center justify-center rounded-3xl bg-white/80">
          <Loader2 className="ml-2 animate-spin text-primary" />
          جارٍ تحميل قائمتك...
        </div>
      ) : favoriteItems.length ? (
        <div className="grid gap-4 md:grid-cols-2">
          {favoriteItems.map((fatwa) => (
            <FatwaCard
              key={fatwa.id}
              fatwa={fatwa}
              onToggleFavorite={toggleFavorite}
              isFavorite={isFavorite(fatwa.id)}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-primary/30 bg-white/70 p-12 text-center text-sm text-muted">
          <Frown size={32} className="text-primary" />
          لم تقم بحفظ أي فتوى حتى الآن. تصفّح الأقسام وأضف الفتاوى بالضغط على
          أيقونة <span className="font-semibold text-primary">الإشارة</span>.
        </div>
      )}
    </div>
  );
}
