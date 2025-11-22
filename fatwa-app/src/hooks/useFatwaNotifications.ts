"use client";

import { useCallback, useEffect, useState } from "react";
import { subscribeToNewFatwas } from "@/lib/fatwaService";
import type { Fatwa } from "@/lib/types";
import toast from "react-hot-toast";

const STORAGE_KEY = "fatwa-notifications-enabled";

const loadSetting = () => {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(STORAGE_KEY) === "true";
};

const persistSetting = (value: boolean) => {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, value ? "true" : "false");
};

const showNativeNotification = (fatwa: Fatwa) => {
  if (typeof window === "undefined") return;
  if (!("Notification" in window)) return;
  if (Notification.permission !== "granted") return;
  try {
    new Notification("فتوى جديدة", {
      body: fatwa.title,
      lang: "ar",
      dir: "rtl",
    });
  } catch (error) {
    console.warn("Notification failed", error);
  }
};

export const useFatwaNotifications = () => {
  const [enabled, setEnabled] = useState(() => loadSetting());

  useEffect(() => {
    if (!enabled) return;
    const unsubscribe = subscribeToNewFatwas((fatwa) => {
      toast.success(`تمت إضافة فتوى جديدة: ${fatwa.title}`, {
        duration: 5000,
      });
      showNativeNotification(fatwa);
    });
    return () => unsubscribe?.();
  }, [enabled]);

  const toggle = useCallback(async () => {
    if (typeof window === "undefined") return;
    if (!enabled) {
      if ("Notification" in window) {
        const result = await Notification.requestPermission();
        if (result !== "granted") {
          toast.error("الرجاء السماح بالإشعارات من إعدادات المتصفح.");
          persistSetting(false);
          setEnabled(false);
          return;
        }
      }
    }
    setEnabled((prev) => {
      persistSetting(!prev);
      return !prev;
    });
  }, [enabled]);

  return { enabled, toggle };
};
