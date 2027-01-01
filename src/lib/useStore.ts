"use client";
import { useState, useEffect, useCallback } from "react";
import { AppData, getDefaults, STORAGE_KEY } from "./data";

export function useStore() {
  const [data, setData] = useState<AppData | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as AppData;
        // Merge with defaults for any missing fields
        const defaults = getDefaults();
        const merged: AppData = {
          profile: { ...defaults.profile, ...parsed.profile },
          teachers: parsed.teachers?.length ? parsed.teachers : defaults.teachers,
          subjects: parsed.subjects?.length ? parsed.subjects : defaults.subjects,
          jeeChecklist: parsed.jeeChecklist?.length ? parsed.jeeChecklist : defaults.jeeChecklist,
          goals: parsed.goals?.length ? parsed.goals : defaults.goals,
          internship: { ...defaults.internship, ...parsed.internship },
          chinese: { ...defaults.chinese, ...parsed.chinese },
          chapters: parsed.chapters?.length ? parsed.chapters : defaults.chapters,
          extraNotes: parsed.extraNotes || "",
        };
        setData(merged);
      } else {
        setData(getDefaults());
      }
    } catch {
      setData(getDefaults());
    }
  }, []);

  const save = useCallback((newData: AppData) => {
    setData(newData);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(newData)); } catch {}
  }, []);

  const update = useCallback((fn: (d: AppData) => AppData) => {
    setData(prev => {
      if (!prev) return prev;
      const next = fn(prev);
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch {}
      return next;
    });
  }, []);

  return { data, save, update };
}
